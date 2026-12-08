// Catálogo fora do Nuxt (Vite): `npm run catalog` e `npm run catalog:build`. Mesma página de pages/_design.vue.
import { createApp } from 'vue'
import '../css/index.css'
import HomelabUI from '../plugin'
import Design from '../pages/_design.vue'
const params = new URLSearchParams(location.search)
const app = createApp(Design, { initialProfile: params.get('perfil') ?? undefined, initialTheme: params.get('tema') ?? undefined })
app.use(HomelabUI).mount('#app')
