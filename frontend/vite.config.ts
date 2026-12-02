import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 轉發到後端時保留瀏覽器原本的 Host（localhost:8080），
// 後端才會算出正確的 OAuth 回呼網址
const backend = {
  target: 'http://localhost:8081',
  changeOrigin: false,
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080,
    strictPort: true,
    proxy: {
      '/api': backend,
      '/oauth2': backend,
      '/login/oauth2': backend,
      '/logout': backend,
      '/swagger-ui': backend,
      '/v3/api-docs': backend,
    },
  },
})
