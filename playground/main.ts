// Playground de desenvolvimento: `npm run dev` (Vite). Nunca entra em build de produção.
import { createApp } from 'vue'
import '../css/index.css'
import HomelabUI from '../plugin'
import Playground from './Playground.vue'
const params = new URLSearchParams(location.search)
createApp(Playground, { initialProfile: params.get('perfil') ?? undefined, initialTheme: params.get('tema') ?? undefined })
  .use(HomelabUI).mount('#app')
