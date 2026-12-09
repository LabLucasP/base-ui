// Porta Nuxt (layer): package.json "@homelab/ui": "github:LabLucasP/base-ui#v0.8.0" + extends: ['@homelab/ui/nuxt'].
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const here = (p: string) => fileURLToPath(new URL(p, import.meta.url))
const version = JSON.parse(readFileSync(here('./package.json'), 'utf8')).version as string
const STYLES = ['tokens', 'base', 'layout', 'components']
import { THEME_BOOT_SCRIPT } from './theme-boot'

export default defineNuxtConfig({
  // CSS como arquivo ESTÁTICO + <link> no <head>, e não pela opção `css` (pipeline do Vite).
  // Motivo: num layer instalado em node_modules, o Nuxt inclui todos os arquivos do pacote na injeção de
  // auto-imports, antes de qualquer `exclude`; palavras do CSS (`@media`, `relative`, `h`…) viravam
  // `import { … }` no topo do CSS, o navegador descartava o primeiro bloco e a página piscava sem estilo.
  // Estático, o CSS chega intacto antes do primeiro desenho, no dev e em produção.
  nitro: {
    publicAssets: [{ dir: here('./css'), baseURL: '/_base-ui', maxAge: 60 * 60 * 24 * 30 }],
    // O pacote é TypeScript sem build: no servidor (Nitro), transpilar e embutir no bundle. Por padrão o Nitro
    // ignora tudo em node_modules e, em produção, o Node tentaria carregar os .ts direto.
    esbuild: { options: { exclude: [/node_modules[\\/](?!@homelab[\\/]ui[\\/])/] } },
    externals: { inline: ['@homelab/ui'] },
  },
  // O script de tema roda antes do primeiro desenho: aplica a escolha guardada (claro/escuro) sem piscar.
  app: { head: {
    link: STYLES.map((n) => ({ rel: 'stylesheet', href: `/_base-ui/${n}.css?v=${version}` })),
    script: [{ innerHTML: THEME_BOOT_SCRIPT, tagPosition: 'head' }],
  } },
  components: [{ path: here('./components'), pathPrefix: false, extensions: ['vue'] }],
  imports: { dirs: [here('./composables'), here('./i18n'), here('./icons'), here('./ids')] },
  // Pré-otimiza os ícones: sem isso o Vite reotimiza no meio do uso e o dev quebra com
  // "Failed to fetch dynamically imported module".
  vite: { optimizeDeps: { include: ['@lucide/vue'] } },
  // Playground só em `nuxi dev`: a rota /_ui não existe no build de produção das apps.
  $development: {
    hooks: {
      'pages:extend'(pages) {
        pages.push({ name: 'base-ui-playground', path: '/_ui', file: here('./playground/Playground.vue') })
      },
    },
  },
})
