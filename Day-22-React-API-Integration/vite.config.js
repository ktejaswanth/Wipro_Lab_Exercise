import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// requests to /api are forwarded to Spring Boot, so no CORS setup is needed in development
const target = process.env.API_TARGET || 'http://localhost:8080'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target, changeOrigin: true, rewrite: (path) => path.replace(/^\/api/, '') },
    },
  },
})
