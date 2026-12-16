<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { useUserStore } from '../stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const formRef = ref()
const loading = ref(false)
const form = reactive({ username: '', password: '' })

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

async function handleLogin() {
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  loading.value = true
  // 模拟网络延迟，让 loading 状态可见
  await new Promise((resolve) => setTimeout(resolve, 400))
  const ok = userStore.login(form.username.trim(), form.password)
  loading.value = false
  if (!ok) {
    ElMessage.error('账号或密码错误，试试 admin / 123456')
    return
  }
  ElMessage.success('登录成功')
  const redirect = route.query.redirect
  router.push(typeof redirect === 'string' ? redirect : '/dashboard')
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="brand">
        <div class="brand-icon">V3</div>
        <h1>后台管理系统</h1>
        <p>Vue3 综合实战项目 · 登录页</p>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @keyup.enter="handleLogin">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" :prefix-icon="User" placeholder="请输入用户名" size="large" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" :prefix-icon="Lock" type="password" show-password placeholder="请输入密码" size="large" />
        </el-form-item>
        <el-button type="primary" size="large" class="submit" :loading="loading" @click="handleLogin">
          登 录
        </el-button>
      </el-form>

      <el-alert type="info" :closable="false" class="demo-tip">
        演示账号：<b>admin</b> / <b>123456</b>（也可填 demo / 123456）
      </el-alert>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  height: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 55%, #409eff 100%);
  padding: 20px;
}
.login-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 14px;
  padding: 38px 36px 30px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}
.brand { text-align: center; margin-bottom: 30px; }
.brand-icon {
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  border-radius: 14px;
  background: linear-gradient(135deg, #409eff, #1e3c72);
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
.brand h1 { font-size: 22px; color: #1f2d3d; margin-bottom: 6px; }
.brand p { font-size: 13px; color: #909399; }
.submit { width: 100%; margin-top: 6px; }
.demo-tip { margin-top: 20px; }
</style>
