import axios from 'axios'

const request = axios.create({
  // 用相对路径，静态托管在子目录时也不会请求错位置
  baseURL: import.meta.env.BASE_URL,
  timeout: 8000,
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response
      ? `请求失败：HTTP ${error.response.status}`
      : '请求失败：网络异常或接口不存在'
    console.error(message, error)
    return Promise.reject(new Error(message))
  }
)

export function getBills() {
  return request.get('mock/bills.json')
}
