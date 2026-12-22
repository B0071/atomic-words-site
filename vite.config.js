import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/atomic-words-site/',
  build: {
    rollupOptions: {
      // Two pages: the landing page and /tips/.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        tips: resolve(import.meta.dirname, 'tips/index.html'),
      },
    },
  },
})
