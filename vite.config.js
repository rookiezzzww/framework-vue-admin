import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    // 配置路径别名
    alias: {
      // @ 代表 src 目录
      '@': path.resolve(__dirname, 'src')
    }
  },
  plugins: [vue()]
})
css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "/src/styles/variables.scss" as *;`
      }
    }
