import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Hitsuboku-Shiken-Studio/',  // 設定 base URL 為你的 repo 名稱
})
