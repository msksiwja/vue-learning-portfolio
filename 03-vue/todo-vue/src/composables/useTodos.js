import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'vue3-learning-todos-vue'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data = raw ? JSON.parse(raw) : []
    return Array.isArray(data) ? data : []
  } catch (err) {
    console.warn('本地数据损坏，已重置', err)
    return []
  }
}

export function useTodos() {
  const todos = ref(loadTodos())
  const filter = ref('all')

  watch(
    todos,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true }
  )

  const filteredTodos = computed(() => {
    if (filter.value === 'active') return todos.value.filter((t) => !t.done)
    if (filter.value === 'done') return todos.value.filter((t) => t.done)
    return todos.value
  })

  const total = computed(() => todos.value.length)
  const doneCount = computed(() => todos.value.filter((t) => t.done).length)
  const remaining = computed(() => total.value - doneCount.value)
  const percent = computed(() =>
    total.value === 0 ? 0 : Math.round((doneCount.value / total.value) * 100)
  )

  function addTodo(text) {
    const value = text.trim()
    if (!value) return
    todos.value.push({ id: Date.now(), text: value, done: false })
  }

  function toggleTodo(id) {
    const todo = todos.value.find((t) => t.id === id)
    if (todo) todo.done = !todo.done
  }

  function removeTodo(id) {
    todos.value = todos.value.filter((t) => t.id !== id)
  }

  function updateTodo(id, text) {
    const value = text.trim()
    if (!value) return
    const todo = todos.value.find((t) => t.id === id)
    if (todo) todo.text = value
  }

  function clearDone() {
    todos.value = todos.value.filter((t) => !t.done)
  }

  return {
    todos,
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
  }
}
