import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // API 서버가 http://localhost:5173의 요청만 허락하므로(CORS) 번호를 고정합니다
  // 5173을 쓰는 프로그램이 이미 있으면 다른 번호로 열지 않고 멈춥니다
  server: { port: 5173, strictPort: true },
})
