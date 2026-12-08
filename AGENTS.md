# homelab-ui — instruções para agentes

Pacote compartilhado por todas as apps do homelab. Uma mudança aqui afeta cinco apps: mantenha compatibilidade
dentro da versão maior e registre tudo no CHANGELOG.

- Regras visuais: [DESIGN.md](DESIGN.md). Contexto e decisões: `o documento de padronização`.
- `css/tokens.css` é a fonte única das cores. Perfil novo ou cor nova: só aqui, e o teste de contraste AA precisa passar.
- Componentes são SFCs Vue puros (sem auto-import do Nuxt, sem store), porque servem a Nuxt e a Vite.
- `ids/ids.ts` e `python/homelab_ids.py` andam juntos; os dois usam `contracts/id-vectors.json`.
- Tag nova de ID: adicione em `contracts/id-tags.json` (única em todo o homelab).
- Antes de concluir: `npm test`, `npm run typecheck`, `cd python && python3 -m unittest`, e confira o catálogo
  (`npm run catalog`) em 1440 e 390 px nos perfis afetados.
