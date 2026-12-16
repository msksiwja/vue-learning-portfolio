<script setup>
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useBillStore } from '../stores/bill'
import { formatMoney } from '../utils/format'
import BillFormDialog from '../components/BillFormDialog.vue'

const store = useBillStore()
const { bills } = storeToRefs(store)

const keyword = ref('')
const typeFilter = ref('all')
const categoryFilter = ref('all')
const page = ref(1)
const pageSize = ref(8)

const dialogVisible = ref(false)
const editingBill = ref(null)

const categoryOptions = computed(() => [...new Set(bills.value.map((b) => b.category))])

const filtered = computed(() => {
  let list = bills.value

  if (typeFilter.value !== 'all') {
    list = list.filter((b) => b.type === typeFilter.value)
  }
  if (categoryFilter.value !== 'all') {
    list = list.filter((b) => b.category === categoryFilter.value)
  }

  const kw = keyword.value.trim()
  if (kw) {
    list = list.filter((b) => (b.note || '').includes(kw) || b.category.includes(kw))
  }

  return [...list].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
})

const paged = computed(() =>
  filtered.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value)
)

watch([keyword, typeFilter, categoryFilter], () => {
  page.value = 1
})

function openAdd() {
  editingBill.value = null
  dialogVisible.value = true
}

function openEdit(row) {
  editingBill.value = row
  dialogVisible.value = true
}

function handleSubmit(bill) {
  if (editingBill.value) {
    store.updateBill(bill)
    ElMessage.success('已更新')
  } else {
    store.addBill(bill)
    ElMessage.success('已添加')
  }
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(`确定删除「${row.note || row.category}」这笔记录吗？`, '提示', {
      type: 'warning',
    })
    store.removeBill(row.id)
    ElMessage.success('已删除')
  } catch {
    // 用户取消，什么都不做
  }
}
</script>

<template>
  <div class="bills">
    <div class="head">
      <div>
        <h1>账单明细</h1>
        <p>共 {{ filtered.length }} 条记录</p>
      </div>
      <el-button type="primary" @click="openAdd">新增账单</el-button>
    </div>

    <el-card class="table-card">
      <div class="filters">
        <el-input
          v-model="keyword"
          placeholder="搜索备注或分类"
          clearable
          style="width: 220px"
        />
        <el-select v-model="typeFilter" style="width: 130px">
          <el-option label="全部类型" value="all" />
          <el-option label="支出" value="expense" />
          <el-option label="收入" value="income" />
        </el-select>
        <el-select v-model="categoryFilter" style="width: 140px">
          <el-option label="全部分类" value="all" />
          <el-option v-for="c in categoryOptions" :key="c" :label="c" :value="c" />
        </el-select>
      </div>

      <el-table :data="paged" style="width: 100%" size="small" row-key="id">
        <el-table-column prop="date" label="日期" width="120" />
        <el-table-column label="类型" width="90">
          <template #default="{ row }">
            <el-tag :type="row.type === 'income' ? 'success' : 'danger'" size="small">
              {{ row.type === 'income' ? '收入' : '支出' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="category" label="分类" width="100" />
        <el-table-column prop="note" label="备注" min-width="160" />
        <el-table-column label="金额" width="130" align="right">
          <template #default="{ row }">
            <span :class="row.type === 'income' ? 'income-text' : 'expense-text'">
              {{ row.type === 'income' ? '+' : '-' }}{{ formatMoney(row.amount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="140" align="center">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
        <template #empty>
          <div class="empty">没有符合条件的账单</div>
        </template>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="page"
          :page-size="pageSize"
          :total="filtered.length"
          layout="prev, pager, next, total"
          background
        />
      </div>
    </el-card>

    <BillFormDialog v-model="dialogVisible" :bill="editingBill" @submit="handleSubmit" />
  </div>
</template>

<style scoped>
.bills {
  max-width: 1200px;
  margin: 0 auto;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.head h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  color: #26215c;
}

.head p {
  margin: 4px 0 0;
  color: #888780;
  font-size: 13px;
}

.table-card {
  border-radius: 12px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.income-text {
  color: #0f6e56;
}

.expense-text {
  color: #993c1d;
}

.empty {
  padding: 28px 0;
  color: #b4b2a9;
}
</style>
