<script setup>
import { computed } from 'vue'
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
import TodoFilters from './components/TodoFilters.vue'
import TodoStats from './components/TodoStats.vue'
import { useTodos } from './composables/useTodos'

const {
  filter,
  filteredTodos,
  total,
  doneCount,
  remaining,
  percent,
  addTodo,
  toggleTodo,
  removeTodo,
  updateTodo,
  clearDone,
} = useTodos()

const emptyText = computed(() => {
  if (total.value === 0) return '还没有任务，先加一条吧'
  return filter.value === 'done' ? '还没有已完成的任务' : '太棒了，全部完成'
})
import { ref } from 'vue'

const text = ref('')
const agree = ref(false)
const picked = ref('vue')
const multi = ref([])
const note = ref('')
</script>

<template>
  <div class="app">
    <TodoStats :total="total" :remaining="remaining" :percent="percent" />

    <TodoInput @add="addTodo" />

    <TodoFilters v-model="filter" />

    <TodoList :todos="filteredTodos" :empty-text="emptyText" @toggle="toggleTodo" @remove="removeTodo"
      @update="updateTodo" />

    <footer class="app-foot">
      <button class="clear-btn" type="button" :disabled="doneCount === 0" @click="clearDone">
        清除已完成
      </button>
      <span class="hint">双击文字可以编辑</span>
    </footer>
     <!-- 文本框 -->
  <input v-model="text" type="text">

  <!-- 复选框：单个 → 布尔 -->
  <label><input v-model="agree" type="checkbox"> 我同意</label>
  <p>{{ agree ? '已同意' : '未同意' }}</p>

  <!-- 单选框：一组 → 字符串 -->
  <label><input v-model="picked" type="radio" value="vue"> Vue</label>
  <label><input v-model="picked" type="radio" value="react"> React</label>
  <p>选了：{{ picked }}</p>

  <!-- 多选框：一组 → 数组 -->
  <label><input v-model="multi" type="checkbox" value="js"> JS</label>
  <label><input v-model="multi" type="checkbox" value="ts"> TS</label>
  <p>会：{{ multi.join('、') }}</p>

  <!-- 多行文本 -->
  <textarea v-model="note"></textarea>
  </div>
</template>
