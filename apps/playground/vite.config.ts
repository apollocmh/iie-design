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
      '@iie-design/tokens': resolve(__dirname, '../../packages/tokens/src/index.css'),
      '@iie-design/hooks': resolve(__dirname, '../../packages/hooks/src/index.ts'),
      '@iie-design/utils': resolve(__dirname, '../../packages/utils/src/index.ts'),
    },
  },
})
