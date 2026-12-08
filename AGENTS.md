# homelab-ui — instruções para agentes

Pacote compartilhado por todas as apps do homelab. Uma mudança aqui afeta cinco apps: mantenha compatibilidade
dentro da versão maior e registre tudo no CHANGELOG.

- Regras visuais: [DESIGN.md](DESIGN.md). Contexto e decisões: `o documento de padronização`.
- `css/tokens.css` é a fonte única das cores. Perfil novo ou cor nova: só aqui, e o teste de contraste AA precisa passar.
- Componentes são SFCs Vue puros (sem auto-import do Nuxt, sem store), porque servem a Nuxt e a Vite.
- `ids/ids.ts` e `python/homelab_ids.py` andam juntos; os dois usam `contracts/id-vectors.json`.
- Tag nova de ID: adicione em `contracts/id-tags.json` (única em todo o homelab).
- Antes de concluir: `npm test`, `npm run typecheck`, `npm run test:visual`, `cd python && python3 -m unittest`, e confira o playground
  (`npm run dev`) em 1440 e 390 px nos perfis afetados.
- Componente ou variante nova entra também em `playground/Playground.vue`. O playground é só de desenvolvimento:
  nada de produção pode depender dele.
- Estilos de componente vão em `css/components.css`, não em `<style>` do SFC (evita tela sem layout no carregamento).
- Defeito visual corrigido ganha um teste em `tests/visual/` que falha na versão anterior.
