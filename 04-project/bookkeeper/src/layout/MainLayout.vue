<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <el-container class="layout">
    <el-aside width="210px" class="aside">
      <div class="logo">
        <span class="logo-mark">¥</span>
        <span>记账本</span>
      </div>
      <el-menu
        router
        :default-active="route.path"
        class="menu"
        background-color="#1e1b2e"
        text-color="#c9c6d8"
        active-text-color="#a89ef0"
      >
        <el-menu-item index="/dashboard">
          <span>统计看板</span>
        </el-menu-item>
        <el-menu-item index="/bills">
          <span>账单明细</span>
        </el-menu-item>
      </el-menu>
      <div class="aside-foot">Vue3 工程化实战</div>
    </el-aside>

    <el-main class="main">
      <router-view />
    </el-main>
  </el-container>
</template>

<style scoped>
.layout {
  min-height: 100vh;
}

.aside {
  background: #1e1b2e;
  display: flex;
  flex-direction: column;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 20px;
  color: #fff;
  font-size: 17px;
  font-weight: 500;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.logo-mark {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: #7f77dd;
  font-size: 15px;
}

.menu {
  border-right: none;
  flex: 1;
}

.aside-foot {
  padding: 16px 20px;
  color: #6f6b85;
  font-size: 11px;
}

.main {
  background: #f5f4f0;
  padding: 24px;
}
</style>
