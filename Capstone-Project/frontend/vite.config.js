import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// /api goes to the API gateway
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': { target: process.env.API_TARGET || 'http://localhost:8080' } },
  },
  test: { environment: 'jsdom' },
})
