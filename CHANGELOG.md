# Changelog

## 0.8.1 — 09/12/2026

- `id-tags.json`: novas tags do domínio `financas` — `pgm` (pagamento marcado) e `ori` (origem de importação).

## 0.8.0 — 09/12/2026

- `DetailDialog`: prop `height` (ex.: `'86vh'`) fixa a altura — o diálogo não muda de tamanho ao trocar de aba — e slot
  `tabs`, fixo entre o título e o corpo (só o corpo rola). Para detalhes em que cada aba troca o conteúdo inteiro.
- `Tile` + grade `.hl-tiles`: botão grande de navegação (ícone, título, contagem), para escolher antes de uma lista
  (ex.: categorias). O ícone pode ser um componente ou um SVG em texto (`iconSvg`), desenhado como máscara na cor do tema:
  nada do SVG é inserido como HTML.
- Porta Vue/Vite: `DetailDialog` passa a ser registrado pelo plugin (faltava).
- No celular, o `DetailDialog` com `height` continua ocupando a tela inteira.

## 0.7.5 — 08/12/2026

- `id-tags.json`: novas tags do domínio `estoque` — `sld`, `cnt`, `pit`, `rsv`, `cam`, `eqv`, `esp`, `ref`, `pin`, `trf`, `tsa`, `tra`.

## 0.7.4 — 08/12/2026

- `DataTable` no celular: o cartão da linha deixa de ser `<button>` (vira `div` com papel de botão, Enter/Espaço). Botão de ação dentro do cartão era botão dentro de botão: com SSR o navegador desmontava o aninhamento, a hidratação divergia e o toque abria a linha em vez da ação.

## 0.7.3 — 08/12/2026

- Ícones: `pack` (pacote/embalagem com várias unidades) e `warning` (dado que parece errado).

## 0.7.2 — 08/12/2026

- Manifesto (`contracts/manifest.schema.json`): `icon_url` (imagem da app para o card do hub) e `favicon_url`, opcionais.

## 0.7.1 — 08/12/2026

- `DetailDialog`: o corpo é contêiner de layout, como o do `Drawer` — KPIs ficavam em 4 colunas espremidas no celular.

## 0.7.0 — 08/12/2026

- `DetailDialog`: detalhe em diálogo grande e centralizado (tela inteira no celular), mesmas props e slots do `Drawer`;
  passa a ser o padrão de detalhe (DESIGN.md). Trava a rolagem da página e devolve o foco ao fechar.
- Tema por aparelho: `useTheme()`, `ThemePicker` (sistema · claro · escuro) e atalho no menu lateral. A escolha fica no
  `localStorage` (`hl-tema`) e o layer Nuxt a aplica no `<head>` antes do primeiro desenho.
- `DataTable`: sem `overflow: hidden` — as dicas dos botões nas linhas da borda eram cortadas pelo quadro.
- `IconButton`: dica perto da borda da tela alinha pelo lado do botão em vez de centralizar e sair da tela.
- Ícones: `themeLight`, `themeDark`, `themeSystem`, `trend`.

## 0.6.0 — 08/12/2026

- `AlertBand`: faixa de alertas da home (tom com ícone, link opcional; some quando vazia).
- `Tabs`: abas com contador, navegação por setas, `v-model`.
- `EChart`: gráfico ECharts com as cores e fontes do perfil ativo, mesclando o tema por chave (o `option` da tela não
  apaga as cores) e refazendo as cores quando o tema ou o perfil mudam. Carregado só no navegador; `echarts` é
  dependência opcional (`npm install echarts` na app que usa).
- Playground: seção “Alertas, abas e ECharts”.

## 0.5.2 — 08/12/2026

- Layer Nuxt: o servidor (Nitro) transpila e embute `@homelab/ui` no bundle (`externals.inline`). Sem isso, importar
  `@homelab/ui/ids` no servidor de uma app quebrava o build (TypeScript em `node_modules`) e, em produção, o Node
  tentaria carregar `.ts` direto. A app precisa **estender** o layer (`extends: ['@homelab/ui/nuxt']`): o Nuxt só
  transpila pacotes de `node_modules` que são layers.

## 0.5.1 — 08/12/2026

- Repositório público `LabLucasP/base-ui` (antes `homelab-ui`, privado). Dependência:
  `"@homelab/ui": "github:LabLucasP/base-ui#v0.5.1"` (o nome do pacote não muda).
- Estilos do layer Nuxt servidos em `/_base-ui/` (antes `/_homelab-ui/`).

## 0.5.0 — 08/12/2026

- **Quebra:** em `contracts/id-tags.json`, o campo `app` de cada tag virou `dominio` (compras, financas, estoque, midia,
  assistente, painel, `*`). A unicidade das tags não muda.
- `AppRail`: sem endereço padrão para o painel agregador; o atalho só aparece com `hubUrl`.
- Documentação, comentários e dados de exemplo genéricos; a pasta compilada `dist-catalog/` saiu do repositório.

## 0.4.3 — 08/12/2026

- Tags de ID do domínio de compras: `grp` (grupo de equivalência), `map` (mapeamento de produto), `imp` (tentativa de importação).

## 0.4.2 — 08/12/2026

- **Correção real da tela sem estilo no `nuxt dev`** (a 0.4.1 não resolvia): num layer em `node_modules`, o Nuxt inclui
  todos os arquivos do pacote na injeção de auto-imports *antes* de qualquer `exclude`, inclusive o CSS (até `h` do
  Vue era injetado). O layer agora serve `css/*.css` como arquivos estáticos em `/_homelab-ui/` e os coloca com
  `<link>` no `<head>`; o CSS chega intacto antes do primeiro desenho, no dev e em produção.
  Apps Vite continuam com `import '@homelab/ui/css'`.

## 0.4.1 — 08/12/2026

- **Tela sem estilo ao carregar no `nuxi dev`:** o auto-import do Nuxt confundia `@media` no CSS com a função `media`
  do pacote e injetava `import { media } …` no início do CSS; o navegador descartava o primeiro bloco (fontes,
  espaçamentos, raios, largura do menu) até o JS carregar. O layer agora exclui CSS da transformação de imports.
  Em produção o CSS já saía correto (inline no HTML).
- `npm run test:app` ganhou o teste “estilo completo antes do JavaScript” (página com JS desligado); falha na 0.4.0.

## 0.4.0 — 08/12/2026

Correções da primeira avaliação do playground e de um protótipo de app:

- Dicas só existem enquanto aparecem: invisíveis, ainda ocupavam espaço e criavam **rolagem lateral** perto da borda.
  Na barra superior abrem para baixo e, nas ações à direita, crescem para a esquerda (`tooltipSide: 'baixo-esquerda'`).
- Barra inferior do celular nunca fica mais larga que a tela; com mais de 6 itens, rola por dentro.
- Estilos dos componentes saem dos SFCs para `css/components.css` (carregado com `@homelab/ui/css` / layer):
  a tela não aparece mais sem layout por um instante (conteúdo abaixo do menu) no `nuxi dev`.
- `AppRail`: `link` recebe o componente (NuxtLink/RouterLink importado); texto vira `<a>` com aviso. Endereços externos
  usam sempre `<a>`. Antes, `link="NuxtLink"` gerava uma tag crua e os links não funcionavam.
- `Drawer`: o conteúdo rola até o fim; a tabela de itens não encolhe mais nem corta linhas.
- Campos desabilitados distinguíveis (fundo, texto esmaecido, borda tracejada).
- Layer pré-otimiza `@lucide/vue` (evita “Failed to fetch dynamically imported module” no dev).
- Testes visuais com Playwright (`npm run test:visual`, Chrome da máquina): sem rolagem lateral em 390 e 1366 px nos
  5 perfis, dica do topo dentro da tela, Drawer rolando até o fim, barra inferior. Conferidos: falham na 0.3.2.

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
