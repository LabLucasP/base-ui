// Porta Nuxt (layer): extends: ['github:LabLucasP/homelab-ui#v0.1.0'] (ou caminho local) no nuxt.config.ts da app.
import { fileURLToPath } from 'node:url'
const here = (p: string) => fileURLToPath(new URL(p, import.meta.url))
export default defineNuxtConfig({
  css: [here('./css/index.css')],
  components: [{ path: here('./components'), pathPrefix: false, extensions: ['vue'] }],
  imports: { dirs: [here('./composables'), here('./i18n'), here('./icons'), here('./ids')] },
})
