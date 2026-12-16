<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus, RefreshRight } from '@element-plus/icons-vue'
import { useUsersStore } from '../stores/users'

const store = useUsersStore()

// 搜索与筛选
const keyword = ref('')
const roleFilter = ref('')
const statusFilter = ref('')
const page = ref(1)
const pageSize = ref(5)

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return store.list.filter((u) => {
    const okKw = !kw || [u.name, u.email, u.phone].some((v) => String(v).toLowerCase().includes(kw))
    const okRole = !roleFilter.value || u.role === roleFilter.value
    const okStatus = !statusFilter.value || u.status === statusFilter.value
    return okKw && okRole && okStatus
  })
})

const paged = computed(() => filtered.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value))

function resetFilter() {
  keyword.value = ''
  roleFilter.value = ''
  statusFilter.value = ''
  page.value = 1
}

// 新增 / 编辑弹窗
const dialogVisible = ref(false)
const editingId = ref(null)
const formRef = ref()
const form = reactive({ name: '', email: '', phone: '', role: '编辑', status: '启用' })

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [{ required: true, type: 'email', message: '邮箱格式不正确', trigger: 'blur' }],
  phone: [{ pattern: /^1\d{10}$/, message: '手机号应为 11 位数字', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

const roleTagType = { '超级管理员': 'danger', '管理员': 'warning', '编辑': 'primary', '访客': 'info' }

function openAdd() {
  editingId.value = null
  Object.assign(form, { name: '', email: '', phone: '', role: '编辑', status: '启用' })
  dialogVisible.value = true
  nextTick(() => formRef.value?.clearValidate())
}

function openEdit(row) {
  editingId.value = row.id
  // 逐字段复制值，绝不把 row 的引用交给表单
  Object.assign(form, { name: row.name, email: row.email, phone: row.phone, role: row.role, status: row.status })
  dialogVisible.value = true
  nextTick(() => formRef.value?.clearValidate())
}

async function submit() {
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  if (editingId.value) {
    store.update(editingId.value, { ...form })
    ElMessage.success('修改成功')
  } else {
    store.add({ ...form })
    ElMessage.success('添加成功')
    page.value = 1
  }
  dialogVisible.value = false
}

async function removeUser(row) {
  try {
    await ElMessageBox.confirm(`确定删除用户「${row.name}」吗？此操作不可撤销。`, '删除确认', {
      type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消'
    })
  } catch {
    return
  }
  store.remove(row.id)
  ElMessage.success('已删除')
}

function resetData() {
  ElMessageBox.confirm('恢复为初始 12 条演示数据？你新增或修改的数据会丢失。', '提示', { type: 'warning' })
    .then(() => { store.reset(); resetFilter(); ElMessage.success('已恢复初始数据') })
    .catch(() => {})
}
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <span>用户管理</span>
        <div class="header-actions">
          <el-button size="small" :icon="RefreshRight" @click="resetData">恢复演示数据</el-button>
          <el-button type="primary" size="small" :icon="Plus" @click="openAdd">新增用户</el-button>
        </div>
      </div>
    </template>

    <!-- 搜索区 -->
    <el-form inline class="filter-bar" @submit.prevent>
      <el-form-item>
        <el-input v-model="keyword" placeholder="搜索姓名 / 邮箱 / 手机号" clearable :prefix-icon="Search" style="width: 240px" @keyup.enter="page = 1" />
      </el-form-item>
      <el-form-item>
        <el-select v-model="roleFilter" placeholder="全部角色" clearable style="width: 140px">
          <el-option v-for="r in ['超级管理员', '管理员', '编辑', '访客']" :key="r" :label="r" :value="r" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-select v-model="statusFilter" placeholder="全部状态" clearable style="width: 130px">
          <el-option label="启用" value="启用" />
          <el-option label="禁用" value="禁用" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="resetFilter">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格 -->
    <el-table :data="paged" stripe border v-loading="false">
      <el-table-column prop="id" label="ID" width="70" align="center" />
      <el-table-column prop="name" label="姓名" width="110" />
      <el-table-column prop="email" label="邮箱" min-width="200" />
      <el-table-column prop="phone" label="手机号" width="140" />
      <el-table-column prop="role" label="角色" width="130">
        <template #default="{ row }"><el-tag :type="roleTagType[row.role] || 'info'" size="small">{{ row.role }}</el-tag></template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }"><el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag></template>
      </el-table-column>
      <el-table-column prop="date" label="注册日期" width="130" />
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
          <el-button link type="danger" size="small" @click="removeUser(row)">删除</el-button>
        </template>
      </el-table-column>
      <template #empty><el-empty description="没有符合条件的用户" /></template>
    </el-table>

    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="page"
        v-model:page-size="pageSize"
        :page-sizes="[5, 10, 20]"
        :total="filtered.length"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>
  </el-card>

  <!-- 新增 / 编辑弹窗 -->
  <el-dialog v-model="dialogVisible" :title="editingId ? '编辑用户' : '新增用户'" width="480px" destroy-on-close>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="姓名" prop="name">
        <el-input v-model="form.name" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" placeholder="name@example.com" />
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="form.phone" placeholder="11 位手机号" maxlength="11" />
      </el-form-item>
      <el-form-item label="角色" prop="role">
        <el-select v-model="form.role" style="width: 100%">
          <el-option v-for="r in ['超级管理员', '管理员', '编辑', '访客']" :key="r" :label="r" :value="r" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio value="启用">启用</el-radio>
          <el-radio value="禁用">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">确定</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; font-weight: 600; }
.header-actions { display: flex; gap: 8px; }
.filter-bar { margin-bottom: 4px; }
.pagination { display: flex; justify-content: flex-end; margin-top: 16px; }
</style>
