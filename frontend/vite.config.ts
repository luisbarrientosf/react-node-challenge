import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In development, /api/* goes to the NestJS backend.
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
