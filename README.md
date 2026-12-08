# homelab-ui

Padrão visual e contratos comuns das apps do homelab: variáveis com perfis de cor, componentes Vue, formatadores,
rótulos, IDs (`tag-xxxxxxxx`) e esquemas JSON (manifesto, health, widget, erro, audit).
Regras de uso: [DESIGN.md](DESIGN.md). Contexto: `o documento de padronização`.

## Usar

**Nuxt** (app de compras, app financeiro, app de estoque, Hub), em `nuxt.config.ts`:

```ts
// package.json: "@homelab/ui": "github:LabLucasP/homelab-ui#v0.4.3"
export default defineNuxtConfig({ extends: ['@homelab/ui/nuxt'] })
```

Declare o perfil no HTML inicial, para não piscar a cor errada antes da hidratação:

```ts
app: { head: { htmlAttrs: { 'data-perfil': 'rastreamento', lang: 'pt-BR' } } }
```

Componentes, composables e CSS ficam disponíveis automaticamente. Com `nuxi dev`, a rota `/_ui` abre o playground; ela não existe no build de produção.

**Vue + Vite** (app de mídia, assistente): em `package.json`, `"@homelab/ui": "github:LabLucasP/homelab-ui#v0.4.3"`, e:

```ts
import '@homelab/ui/css'
import HomelabUI from '@homelab/ui/plugin'
createApp(App).use(HomelabUI).mount('#app')
```

E no `index.html`: `<html lang="pt-BR" data-perfil="entretenimento">`.

**Python** (backends do app de mídia e da assistente): copie `python/homelab_ids.py` (os testes usam `contracts/id-vectors.json`).

## Desenvolver

```sh
npm install
npm test               # vitest: IDs, formatadores, contratos, contraste AA dos perfis, componentes
npm run typecheck
APP_URL=http://localhost:3300 APP_PAGES="/,/notas" npm run test:app   # mesmo teste contra uma app rodando
npm run test:visual    # Playwright com o Chrome da máquina: rolagem lateral, dicas, Drawer (390 e 1366 px)
npm run dev            # playground (só desenvolvimento) em http://localhost:5180 (?perfil=assistente&tema=escuro)
cd python && python3 -m unittest
```

Versionamento semântico. Mudança que quebra só em versão maior, com nota de migração no CHANGELOG. Cada app fixa
a versão e atualiza como tarefa própria.
