<!-- Copie esta seção para o AGENTS.md da app e troque o perfil. CLAUDE.md da app: uma linha, `@AGENTS.md`. -->
## Interface (padrão do homelab)

- Regras: `base-ui/DESIGN.md`, na versão fixada em `package.json`. Leia antes de criar ou mudar uma tela.
- Perfil de cor: `PERFIL` (atributo `data-perfil` no `<html>`, aplicado pelo `AppShell`). Não crie cores, espaçamentos,
  sombras ou botões próprios: use os tokens e componentes do pacote.
- Tela principal: só resumos e gráficos. Listas, tabelas, formulários e textos ficam em telas internas.
- Ação = `IconButton` com `label` (aria-label + dica). Texto visível só na ação primária de formulário.
- Nenhum valor interno na tela (enum, ISO, nome de pasta): registre o rótulo com `registerLabels`.
- IDs: sempre `tag-xxxxxxxx` (8 hex aleatórios) gerado por `newId(tag)` do pacote, com a tag registrada em
  `contracts/id-tags.json`; nunca AUTOINCREMENT, contador, data ou slug. Na tela, só via `IdBadge` e nunca como título.
- Falta um componente no pacote? Crie na app com prefixo `Local` e anote em `docs/ui-pendencias.md`;
  não copie e altere um componente do pacote.
- Antes de concluir uma mudança visual: testes visuais (1440 e 390 px, sem rolagem horizontal) e a checklist do
  DESIGN.md. Diga no resumo da entrega quais telas foram conferidas.

- Detalhe de item: `DetailDialog` (diálogo central), com o ID do item na URL. Não use o `Drawer` lateral para detalhe.
- A tela de ajustes tem o `ThemePicker` (tema por aparelho; padrão segue o sistema).
- Ícone da app: `public/favicon.ico` (16–256 px) ligado no `<head>` e `public/icon-512.png`, publicados no manifesto como `favicon_url` e `icon_url` (o hub usa no card).
