import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({ root: 'catalog', base: './', plugins: [vue()], build: { outDir: '../dist-catalog', emptyOutDir: true } })
