const listEl = document.querySelector("#list");
const statusEl = document.querySelector("#status");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function loadTodos() {
  statusEl.textContent = "加载中...";
  statusEl.classList.remove("error");
  statusEl.hidden = false;
  listEl.innerHTML = "";

  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    if (!Array.isArray(data)) throw new Error("数据格式不是数组");

    listEl.innerHTML = data
      .map(
        (item) =>
          `<li class="${item.done ? "done" : ""}">${escapeHtml(item.title)}</li>`
      )
      .join("");

    statusEl.hidden = true;
  } catch (err) {
    statusEl.textContent = `加载失败：${err.message}（记得用 Live Server 打开）`;
    statusEl.classList.add("error");
  }
}

loadTodos();
