# Changelog

## 0.3.2 — 08/12/2026

- `.hl-grid` responde à largura disponível (container queries no conteúdo do AppShell, no Drawer e em `.hl-container`),
  não à janela: KPIs dentro do Drawer não ficam mais cortados.
- `DataTable` no celular: números alinhados à esquerda nos cartões.

## 0.3.1 — 08/12/2026

- `DataTable` aceita linhas tipadas por `interface` (genérico `Row extends object`); antes exigia `Record<string, unknown>`.
- README: no Nuxt, estender `@homelab/ui/nuxt` quando o pacote vem de `node_modules`.

## 0.3.0 — 08/12/2026

- `DataTable`: tabela densa com ordenação (`aria-sort`), linha selecionada, slots por célula e, no celular, lista de cartões
  sem rolagem lateral.
- `Drawer`: detalhe lateral (Esc, clique fora, foco no painel); tela cheia no celular.
- Ícones `sortAsc`, `sortDesc`, `receipt`, `store`.
- `.hl-grid` no celular: só KPIs ficam 2×2; os demais cards usam a largura toda.
- Playground: seção Tabelas e detalhe (`?detalhe` abre o Drawer para testes visuais).

## 0.2.0 — 08/12/2026

- Playground de desenvolvimento (`npm run dev`; nas apps Nuxt, `/_ui` só com `nuxi dev`) com todos os componentes e estados:
  cores lidas do perfil ativo, tipografia, matriz de botões, ícones, formulários, avisos, diálogos, estados, IDs, KPIs,
  gráficos, todos os tipos de widget (player com áudio sintético) e formatadores.
- **Quebra:** a página `/_design` deixou de existir; o layer não registra mais páginas em produção.
- Correções achadas no playground: `MediaPlayer` sem capa espremia o título; no celular, os filtros do `AppTopBar`
  empurravam o título para fora da tela (agora descem para uma segunda linha).

## 0.1.0 — 08/12/2026

Primeira versão: tokens com 5 perfis (claro/escuro), base e layout; IconButton, ConfirmDialog, ToastHost, EmptyState,
IdBadge, StatusBadge, Card, KpiCard, Sparkline, BarList, ColumnChart, Meter, AppShell/AppRail/AppTopBar,
WidgetRenderer (kpi, timeseries, bar, list, alert, progress, table, media, link) e MediaPlayer; formatadores pt-BR,
rótulos, mapa de ícones, IDs (TS e Python) e esquemas de contrato.
