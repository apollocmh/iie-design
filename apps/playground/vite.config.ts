import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolve(__dirname, '../../packages/ui/src'),
      '@iie-design/ui': resolve(__dirname, '../../packages/ui/src/index.ts'),
    },
  },
})
