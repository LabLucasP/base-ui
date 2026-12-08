// Porta Nuxt (layer): package.json "@homelab/ui": "github:LabLucasP/homelab-ui#v0.4.0" + extends: ['@homelab/ui/nuxt'] no nuxt.config.ts da app.
import { fileURLToPath } from 'node:url'
const here = (p: string) => fileURLToPath(new URL(p, import.meta.url))
export default defineNuxtConfig({
  css: [here('./css/index.css')],
  components: [{ path: here('./components'), pathPrefix: false, extensions: ['vue'] }],
  imports: { dirs: [here('./composables'), here('./i18n'), here('./icons'), here('./ids')] },
  // Pré-otimiza os ícones: sem isso o Vite reotimiza no meio do uso e o dev quebra com
  // "Failed to fetch dynamically imported module".
  vite: { optimizeDeps: { include: ['@lucide/vue'] } },
  // Playground só em `nuxi dev`: a rota /_ui não existe no build de produção das apps.
  $development: {
    hooks: {
      'pages:extend'(pages) {
        pages.push({ name: 'homelab-ui-playground', path: '/_ui', file: here('./playground/Playground.vue') })
      },
    },
  },
})
