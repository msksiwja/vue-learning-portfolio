import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // 相对路径：构建产物双击也能打开，部署到任意子目录都不会资源 404
  base: './',
  plugins: [vue()]
})
