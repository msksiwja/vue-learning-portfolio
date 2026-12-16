import { defineStore } from 'pinia'
import { ref } from 'vue'

const TOKEN_KEY = 'admin_token'
const NAME_KEY = 'admin_username'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY) || '')
  const username = ref(localStorage.getItem(NAME_KEY) || '')

  // 假登录：真实项目应把账号密码发给后端校验
  function login(name, password) {
    if ((name === 'admin' || name === 'demo') && password === '123456') {
      token.value = `mock-token-${Date.now()}`
      username.value = name
      localStorage.setItem(TOKEN_KEY, token.value)
      localStorage.setItem(NAME_KEY, username.value)
      return true
    }
    return false
  }

  function logout() {
    token.value = ''
    username.value = ''
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(NAME_KEY)
  }

  return { token, username, login, logout }
})
