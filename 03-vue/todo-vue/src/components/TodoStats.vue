<script setup>
defineProps({
  total: { type: Number, required: true },
  remaining: { type: Number, required: true },
  percent: { type: Number, required: true },
})
</script>

<template>
  <header class="app-head">
    <h1>待办清单</h1>
    <p class="meta">共 {{ total }} 项 · 未完成 {{ remaining }} 项</p>
    <div class="progress">
      <div class="progress-bar" :style="{ width: percent + '%' }"></div>
    </div>
  </header>
</template>
