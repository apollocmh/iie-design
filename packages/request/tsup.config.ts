import { defineConfig } from 'tsup'
import { resolve } from 'node:path'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  splitting: false,
  sourcemap: false,
  clean: true,
  tsconfig: resolve(__dirname, 'tsconfig.json'),
})
