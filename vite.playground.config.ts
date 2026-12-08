// Só desenvolvimento: playground com todos os componentes. Não há build de produção do playground.
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({ root: 'playground', plugins: [vue()], server: { port: 5180 }, optimizeDeps: { include: ['@lucide/vue'] } })
