<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: { type: Array, required: true },
  emptyText: { type: String, default: '这里还没有任务' },
})

const emit = defineEmits(['toggle', 'remove', 'update'])
</script>

<template>
  <TransitionGroup v-if="todos.length" name="list" tag="ul" class="todo-list">
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle="emit('toggle', $event)"
      @remove="emit('remove', $event)"
      @update="(id, text) => emit('update', id, text)"
    />
  </TransitionGroup>
  <p v-else class="empty">{{ emptyText }}</p>
</template>
