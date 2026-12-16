import { defineStore } from 'pinia'
import { ref } from 'vue'

const KEY = 'admin_users'

// 种子数据：12 条，覆盖不同角色/状态/日期，方便演示搜索、分页、筛选、图表
const seedUsers = [
  { id: 1, name: '张伟', email: 'zhangwei@example.com', phone: '13800138001', role: '超级管理员', status: '启用', date: '2026-12-08' },
  { id: 2, name: '李娜', email: 'lina@example.com', phone: '13800138002', role: '管理员', status: '启用', date: '2026-12-09' },
  { id: 3, name: '王强', email: 'wangqiang@example.com', phone: '13800138003', role: '编辑', status: '禁用', date: '2026-12-09' },
  { id: 4, name: '刘洋', email: 'liuyang@example.com', phone: '13800138004', role: '编辑', status: '启用', date: '2026-12-10' },
  { id: 5, name: '陈静', email: 'chenjing@example.com', phone: '13800138005', role: '访客', status: '启用', date: '2026-12-10' },
  { id: 6, name: '赵敏', email: 'zhaomin@example.com', phone: '13800138006', role: '管理员', status: '启用', date: '2026-12-11' },
  { id: 7, name: '孙磊', email: 'sunlei@example.com', phone: '13800138007', role: '编辑', status: '禁用', date: '2026-12-11' },
  { id: 8, name: '周婷', email: 'zhouting@example.com', phone: '13800138008', role: '访客', status: '启用', date: '2026-12-12' },
  { id: 9, name: '吴昊', email: 'wuhao@example.com', phone: '13800138009', role: '编辑', status: '启用', date: '2026-12-12' },
  { id: 10, name: '郑爽', email: 'zhengshuang@example.com', phone: '13800138010', role: '访客', status: '启用', date: '2026-12-13' },
  { id: 11, name: '冯军', email: 'fengjun@example.com', phone: '13800138011', role: '管理员', status: '启用', date: '2026-12-13' },
  { id: 12, name: '朱琳', email: 'zhulin@example.com', phone: '13800138012', role: '编辑', status: '禁用', date: '2026-12-14' }
]

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : [...seedUsers]
  } catch {
    return [...seedUsers]
  }
}

export const useUsersStore = defineStore('users', () => {
  const list = ref(load())

  function persist() {
    localStorage.setItem(KEY, JSON.stringify(list.value))
  }

  function add(user) {
    // 复制一份再存，避免弹窗里的对象引用直接污染表格数据
    const maxId = list.value.length ? Math.max(...list.value.map((u) => u.id)) : 0
    list.value.unshift({
      ...user,
      id: maxId + 1,
      date: new Date().toISOString().slice(0, 10)
    })
    persist()
  }

  function update(id, data) {
    const index = list.value.findIndex((u) => u.id === id)
    if (index !== -1) {
      list.value[index] = { ...list.value[index], ...data }
      persist()
    }
  }

  function remove(id) {
    list.value = list.value.filter((u) => u.id !== id)
    persist()
  }

  function reset() {
    list.value = [...seedUsers]
    persist()
  }

  return { list, add, update, remove, reset }
})
