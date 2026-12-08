import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 4000,
  },
  server: {
    port: 5177,
    host: '127.0.0.1',
  },
})