<script setup>
import { nextTick, ref, watch } from 'vue'

const props = defineProps({
  todo: { type: Object, required: true },
})

const emit = defineEmits(['toggle', 'remove', 'update'])

const editing = ref(false)
const draft = ref('')
const inputEl = ref(null)

function startEdit() {
  if (editing.value) return
  draft.value = props.todo.text
  editing.value = true
}

function commit() {
  if (!editing.value) return
  editing.value = false
  emit('update', props.todo.id, draft.value)
}

function cancel() {
  if (!editing.value) return
  editing.value = false
}

watch(editing, async (value) => {
  if (!value) return
  await nextTick()
  inputEl.value?.focus()
})
</script>

<template>
  <li class="todo-item" :class="{ done: todo.done }">
    <input
      class="check"
      type="checkbox"
      :checked="todo.done"
      @change="emit('toggle', todo.id)"
    />

    <input
      v-if="editing"
      ref="inputEl"
      v-model="draft"
      class="edit-input"
      type="text"
      @keyup.enter="commit"
      @keyup.esc="cancel"
      @blur="commit"
    />
    <span v-else class="text" @dblclick="startEdit">{{ todo.text }}</span>

    <button class="edit-btn" type="button" @click="startEdit">编辑</button>
    <button class="del-btn" type="button" @click="emit('remove', todo.id)">
      删除
    </button>
  </li>
</template>
