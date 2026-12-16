<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const text = ref('')

function submit() {
  const value = text.value.trim()
  if (!value) return
  emit('add', value)
  text.value = ''
}
</script>

<template>
  <form class="todo-form" @submit.prevent="submit">
    <input
      v-model="text"
      type="text"
      placeholder="今天要做什么？"
      autocomplete="off"
    />
    <button type="submit">添加</button>
  </form>
</template>
