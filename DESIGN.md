# DESIGN.md — regras visuais do homelab

Fonte das regras para **pessoas e agentes** que criam ou mudam telas em qualquer app do homelab.
Vale para todas as apps que usam o pacote, em Nuxt ou em Vue + Vite.

## 1. Princípios

1. **Hipervisão primeiro.** A tela principal mostra só resumos e gráficos e cabe em 1366×768 sem rolagem: 3–5 KPIs, 2–4 gráficos e uma faixa de alertas que some quando vazia. Listas, tabelas, formulários e textos ficam em telas internas.
2. **Detalhe a um clique.** Todo número e toda barra da home levam à tela interna já filtrada (`to` no `KpiCard`, `Card`, `BarList`).
3. **Ícone como botão, texto como dica.** Ação = `IconButton` com `label` (vira `aria-label` e dica em hover/foco). Texto visível só na ação primária de formulário ou diálogo (`.hl-button.primary`, ex.: “Salvar”).
4. **Densidade alta, ruído baixo.** `h1` de página ≤ 20 px, sem eyebrow + título gigante + parágrafo. Explicação longa vai para um `?` ou para a documentação.
5. **Mesma gramática em todas as apps:** navegação no rail, filtros e ações na barra superior, alertas no topo do conteúdo, estado vazio com `EmptyState`, confirmação com `confirmAction`.

## 2. Cores e perfis

- Use **só variáveis** de `css/tokens.css`: `--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--text-muted`, `--accent*`, `--chart-*`, `--danger|--warn|--ok|--info` (e `-soft`). Nenhum hex na app.
- O perfil é o atributo `data-perfil` no `<html>` (o `AppShell` aplica): `rastreamento` (verde: registro e controle, como compras, finanças e estoque), `entretenimento` (azul: mídia e criação), `arquivos` (carmim: documentos e mídia guardada), `assistente` (violeta, só escuro: IA de conversa), `sistema` (grafite: painel agregador e infraestrutura).
- O tema segue o sistema; `data-tema="claro|escuro"` força. O perfil `assistente` é sempre escuro.
- Cor de estado sempre acompanhada de ícone ou texto (`StatusBadge`). O acento nunca indica estado.
- Gráficos: `--chart-1..8` (categórica, começa no acento), `--chart-seq-1..5` (intensidade). Cor cadastrada pela pessoa (categoria) tem precedência.

## 3. Componentes (use estes antes de criar outro)

| Preciso de… | Use |
| --- | --- |
| Moldura da app | `AppShell` (rail minimizado por padrão, barra inferior no celular, avisos e confirmação já incluídos) + `AppTopBar` |
| Botão | `IconButton` (`variant`: neutral, primary, danger, ghost; `busy`; `active`) |
| Confirmar ação destrutiva | `await confirmAction('Excluir 3 lançamentos?', { danger: true, confirmLabel: 'Excluir' })`; nunca `confirm()` |
| Aviso breve / desfazer | `toast('Importadas 12 transações', { undo })` |
| Número da home | `KpiCard` (valor **já formatado**, `delta`, `deltaGood`, `spark`, `to`) |
| Bloco da home | `Card` (`title`, `icon`, `to`) |
| Série no tempo (home) | `ColumnChart`; telas de análise: ECharts com as variáveis do perfil |
| Composição / top N | `BarList` |
| Nível (estoque, memória, cobertura) | `Meter` |
| Vazio | `EmptyState` (`compact` dentro de card); nunca KPI “R$ 0,00” por falta de cadastro |
| Estado | `StatusBadge` (`domain` + `value`, texto vem dos rótulos) |
| ID | `IdBadge`; nunca como título |
| Widget vindo de outra app | `WidgetRenderer` |
| Player | `MediaPlayer` / widget `media` (um player por página, `useMedia`) |

Formatação: `useFormat()` → `money(centavos)`, `month('2026-05')` → “mai/26”, `date`, `relative`, `percent`, `change`, `duration`. Números em `.tabular`.

## 4. O que não fazer

- Valor interno na tela: enum (`completed`, `inventory_count`), ISO (`2026-05`), nome de pasta, ID como título. Registre o rótulo com `registerLabels('movimento', { inventory_count: 'Contagem' })` e use `label()`.
- Ação em texto repetida por linha (“Editar”, “Excluir”, “Marcar pago”): use ícone; exclusão fica no detalhe ou em lote.
- Painel vazio do mesmo tamanho que um com dados.
- Rolagem horizontal da página no celular (390 px). Tabela larga: rolagem própria com indicação, ou vira cartões.
- Cor, sombra, raio ou espaçamento próprios; botão próprio; cópia alterada de um componente do pacote.
- iframe para widget (D25). Precisa de algo novo? Tipo novo no pacote.

## 5. IDs

`<tag>-<8 hexadecimais aleatórios>` (ex.: `pc-9f3a71c2`), gerados por `newId(tag)` / `newUniqueId(tag, exists)` (TS) ou `homelab_ids.new_id` (Python). Tag registrada em `contracts/id-tags.json` (única em todo o homelab). Nunca `AUTOINCREMENT`, contador, data ou slug como ID; gravação sempre como inserção que falha se o ID existir.

## 6. Checklist de pronto (cada tela)

- [ ] Sem rolagem horizontal em 390 px.
- [ ] Primeira tela do celular mostra conteúdo útil (título + navegação ≤ 120 px).
- [ ] Nenhum valor interno cru; datas e meses formatados; IDs só via `IdBadge`.
- [ ] Ações de linha em `IconButton` com `label`; texto só na ação primária.
- [ ] Painéis vazios colapsados.
- [ ] Todo número da home leva ao detalhe filtrado.
- [ ] Estados de carregamento, erro e vazio desenhados.
- [ ] Testes visuais (1440 e 390 px) atualizados e revisados.

## 7. Contratos

`contracts/*.schema.json`: manifesto (`/.well-known/homelab-app.json`), health (`/api/v1/health`, com `maintenance` e `restart.safe`), widget, envelope de erro, evento de audit, ID. Cada app valida os seus endpoints contra esses esquemas nos testes.


## Detalhe em diálogo central (0.7)

O detalhe de um item (nota, produto, peça…) abre em **`DetailDialog`**: diálogo grande centralizado, que no celular
ocupa a tela. Mesmas props e slots do `Drawer` (`open`, `title`, `subtitle`, `width`, slot `actions`). O `Drawer`
lateral continua disponível, mas não é mais o padrão de detalhe. Fecha com Esc, X ou clique fora, trava a rolagem da
página e devolve o foco a quem abriu. O item aberto fica na URL (`?nota=…`), para o link abrir direto no detalhe.

## Tema claro/escuro por aparelho (0.7)

Padrão: segue o sistema. A escolha (sistema · claro · escuro) fica no `localStorage` (`hl-tema`) e é aplicada no
`<head>` antes do primeiro desenho (sem piscar). O menu lateral tem o atalho (alterna os três); a tela de ajustes de
cada app mostra o **`ThemePicker`** — no celular o atalho do menu não aparece, então o ajuste precisa existir.
Perfis só escuros (assistente) ignoram a escolha. Em código: `useTheme()` → `{ theme, setTheme, cycleTheme }`.

## Detalhe com abas e altura fixa (0.8)

Quando o detalhe tem abas que trocam o conteúdo inteiro (visão geral, técnico, histórico…), passe `height` ao
`DetailDialog` (padrão das apps: `'86vh'`) e ponha as `Tabs` no slot `tabs`: as abas ficam fixas sob o título, só o
corpo rola e o diálogo mantém o mesmo tamanho em todas as abas. A primeira aba é a visão geral do item; números grandes
(`KpiCard`) só nela, nunca acima das abas.

## Botões grandes de navegação (0.8)

`Tile` dentro de `.hl-tiles`: para escolher um grupo antes de uma lista (ex.: categorias de peças). Ícone, título e
contagem; a lista completa fica num botão da barra do topo. Ícone em SVG guardado pela app (`iconSvg`): monocromático,
`viewBox="0 0 48 48"`, traço opaco sobre fundo transparente — o `Tile` o desenha como máscara na cor do perfil.
