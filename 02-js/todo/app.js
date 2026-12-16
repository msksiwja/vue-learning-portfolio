/* ---------- 1. 常量与状态 ---------- */

const STORAGE_KEY = "vue3-learning-todos";

const state = {
  todos: loadTodos(),
  filter: "all",
  editingId: null,
};

/* ---------- 2. DOM 引用 ---------- */

const formEl = document.querySelector("#todo-form");
const inputEl = document.querySelector("#todo-input");
const listEl = document.querySelector("#todo-list");
const emptyEl = document.querySelector("#empty");
const totalEl = document.querySelector("#total");
const remainingEl = document.querySelector("#remaining");
const barEl = document.querySelector("#progress-bar");
const filterEl = document.querySelector("#filters");
const clearDoneEl = document.querySelector("#clear-done");

/* ---------- 3. 数据层 ---------- */

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn("本地数据损坏，已重置", err);
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
  } catch (err) {
    console.warn("保存失败（可能是存储空间满了）", err);
  }
}

/* ---------- 4. 工具 ---------- */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getVisibleTodos() {
  if (state.filter === "active") return state.todos.filter((t) => !t.done);
  if (state.filter === "done") return state.todos.filter((t) => t.done);
  return state.todos;
}

/* ---------- 5. 业务操作 ---------- */

function addTodo(text) {
  state.todos.push({ id: Date.now(), text, done: false });
  update();
}

function toggleTodo(id) {
  const todo = state.todos.find((t) => t.id === id);
  if (!todo) return;
  todo.done = !todo.done;
  update();
}

function removeTodo(id) {
  state.todos = state.todos.filter((t) => t.id !== id);
  update();
}

function startEdit(id) {
  state.editingId = id;
  render();
}

function commitEdit(value) {
  const text = value.trim();
  if (text) {
    const todo = state.todos.find((t) => t.id === state.editingId);
    if (todo) todo.text = text;
    saveTodos();
  }
  state.editingId = null;
  render();
}

function cancelEdit() {
  state.editingId = null;
  render();
}

function setFilter(filter) {
  state.filter = filter;
  render();
}

function clearDone() {
  state.todos = state.todos.filter((t) => !t.done);
  update();
}

/* ---------- 6. 渲染层 ---------- */

function render() {
  const visible = getVisibleTodos();

  listEl.innerHTML = visible
    .map((todo) => {
      const isEditing = todo.id === state.editingId;
      const body = isEditing
        ? `<input class="edit-input" type="text" value="${escapeHtml(todo.text)}">`
        : `<span class="text">${escapeHtml(todo.text)}</span>`;

      return `
        <li class="todo-item ${todo.done ? "done" : ""}" data-id="${todo.id}">
          <input type="checkbox" class="check" ${todo.done ? "checked" : ""}>
          ${body}
          <button class="edit-btn" type="button">编辑</button>
          <button class="del-btn" type="button">删除</button>
        </li>
      `;
    })
    .join("");

  emptyEl.hidden = visible.length > 0;
  if (state.todos.length === 0) {
    emptyEl.textContent = "还没有任务，先加一条吧";
  } else if (visible.length === 0) {
    emptyEl.textContent = state.filter === "done" ? "还没有已完成的任务" : "太棒了，全部完成";
  }

  const total = state.todos.length;
  const done = state.todos.filter((t) => t.done).length;
  totalEl.textContent = total;
  remainingEl.textContent = total - done;
  barEl.style.width = total === 0 ? "0%" : `${(done / total) * 100}%`;

  filterEl.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === state.filter);
  });

  const editInput = listEl.querySelector(".edit-input");
  if (editInput) {
    editInput.focus();
    editInput.setSelectionRange(editInput.value.length, editInput.value.length);
  }
}

function update() {
  saveTodos();
  render();
}

/* ---------- 7. 事件 ---------- */

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;

  addTodo(text);
  inputEl.value = "";
  inputEl.focus();
});

listEl.addEventListener("click", (e) => {
  const li = e.target.closest(".todo-item");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.classList.contains("check")) toggleTodo(id);
  else if (e.target.classList.contains("del-btn")) removeTodo(id);
  else if (e.target.classList.contains("edit-btn")) startEdit(id);
});

listEl.addEventListener("dblclick", (e) => {
  const li = e.target.closest(".todo-item");
  if (!li) return;
  if (e.target.classList.contains("text")) startEdit(Number(li.dataset.id));
});

listEl.addEventListener("keydown", (e) => {
  if (!e.target.classList.contains("edit-input")) return;
  if (e.key === "Enter") commitEdit(e.target.value);
  if (e.key === "Escape") cancelEdit();
});

listEl.addEventListener(
  "blur",
  (e) => {
    if (e.target.classList.contains("edit-input")) commitEdit(e.target.value);
  },
  true
);

filterEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  setFilter(btn.dataset.filter);
});

clearDoneEl.addEventListener("click", () => {
  if (!state.todos.some((t) => t.done)) return;
  if (confirm("确定清除所有已完成的任务吗？")) clearDone();
});

/* ---------- 8. 启动 ---------- */

render();
