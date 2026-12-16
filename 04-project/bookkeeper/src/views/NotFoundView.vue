<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="notfound">
    <div class="code">404</div>
    <h1>页面走丢了</h1>
    <p>你访问的页面不存在，或者已经被搬走了。</p>
    <el-button type="primary" @click="router.push('/dashboard')">回到首页</el-button>
  </div>
</template>

<style scoped>
.notfound {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f5f4f0;
  text-align: center;
}

.code {
  font-size: 72px;
  font-weight: 500;
  color: #7f77dd;
  line-height: 1;
}

h1 {
  margin: 16px 0 4px;
  font-size: 22px;
  font-weight: 500;
  color: #26215c;
}

p {
  margin: 0 0 24px;
  color: #888780;
  font-size: 14px;
}
</style>
