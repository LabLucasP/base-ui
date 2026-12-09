import { expect, test, type Page } from '@playwright/test'

const PERFIS = ['rastreamento', 'entretenimento', 'arquivos', 'assistente', 'sistema']

async function semRolagemLateral(page: Page) {
  const { scroll, largura, culpados } = await page.evaluate(() => {
    const w = document.documentElement.clientWidth
    const culpados = [...document.querySelectorAll<HTMLElement>('body *')]
      .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > w + 1 && getComputedStyle(el).position !== 'fixed' })
      .filter((el) => !el.closest('.hl-rail, .pg-matrix, [data-rola]'))
      .slice(0, 5).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`)
    return { scroll: document.documentElement.scrollWidth, largura: w, culpados }
  })
  expect(scroll, `rolagem lateral (${scroll} > ${largura}): ${culpados.join(', ')}`).toBeLessThanOrEqual(largura)
}

for (const perfil of PERFIS) {
  test(`playground sem rolagem lateral · ${perfil}`, async ({ page }) => {
    await page.goto(`/?perfil=${perfil}`)
    await page.waitForSelector('#formatos')
    await semRolagemLateral(page)
  })
}

test('dica do botão do topo fica dentro da tela', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no toque a dica só aparece ao segurar')
  await page.goto('/')
  const botao = page.locator('.hl-topbar-actions .hl-icon-button').last()
  await botao.hover()
  await page.waitForTimeout(600)
  const caixa = await botao.evaluate((el) => {
    const s = getComputedStyle(el, '::after'); const r = el.getBoundingClientRect()
    return { content: s.content, top: r.bottom + parseFloat(s.marginTop || '0'), right: r.right }
  })
  expect(caixa.content).not.toBe('none')
  expect(caixa.top).toBeGreaterThan(0)
  await semRolagemLateral(page)
})

test('DetailDialog aberto rola até o fim e não corta a tabela de itens', async ({ page }) => {
  await page.goto('/?detalhe')
  const corpo = page.locator('.hl-detail .body')
  await expect(corpo).toBeVisible()
  const tabela = corpo.locator('.hl-table')
  const cortada = await tabela.evaluate((el) => el.scrollHeight > el.clientHeight + 1)
  expect(cortada, 'a tabela do detalhe encolheu e cortou linhas').toBe(false)
  await corpo.evaluate((el) => el.scrollTo(0, el.scrollHeight))
  await expect(corpo.getByText('Fim da lista de itens')).toBeInViewport()
})

test('DetailDialog com altura fixa: trocar de aba não muda o tamanho, e as abas ficam fora da rolagem', async ({ page }) => {
  await page.goto('/?detalhe')
  const dialogo = page.locator('.hl-detail')
  const antes = await dialogo.boundingBox()
  await expect(page.locator('.hl-detail-tabs .hl-tabs')).toBeVisible()
  await page.locator('.hl-detail-tabs button', { hasText: 'Aba curta' }).click()
  await expect(page.locator('.hl-detail .body')).toContainText('mesma altura')
  const depois = await dialogo.boundingBox()
  expect(Math.round(depois!.height)).toBe(Math.round(antes!.height))
  expect(Math.round(depois!.width)).toBe(Math.round(antes!.width))
})

test('DetailDialog com altura fixa ocupa a tela inteira no celular', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular')
  await page.goto('/?detalhe')
  const caixa = await page.locator('.hl-detail').boundingBox()
  expect(Math.round(caixa!.height)).toBe(page.viewportSize()!.height)
})

test('Tile: ícone em SVG vira máscara e a grade não alarga a página', async ({ page }) => {
  await page.goto('/#tiles')
  const mascara = page.locator('.hl-tile-mask').first()
  await expect(mascara).toBeVisible()
  const css = await mascara.evaluate((el) => getComputedStyle(el).getPropertyValue('--tile-icon'))
  expect(css).toContain('data:image/svg+xml')
  await semRolagemLateral(page)
})

test('KPIs dentro do DetailDialog ficam em 2 colunas no celular', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular')
  await page.goto('/?detalhe')
  const kpis = page.locator('.hl-detail .hl-grid .hl-kpi')
  test.skip(!(await kpis.count()), 'detalhe do playground sem KPIs')
  const larguras = await kpis.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))
  for (const w of larguras) expect(w).toBeGreaterThan(140)
})

test('dica de botão na borda da tabela não é cortada nem sai da tela', async ({ page, isMobile }) => {
  test.skip(isMobile, 'dica em hover só no desktop')
  await page.goto('/')
  const botao = page.locator('.hl-table td:last-child .hl-icon-button').first()
  test.skip(!(await botao.count()), 'sem botão na tabela do playground')
  await botao.hover(); await page.waitForTimeout(700)
  const caixa = await botao.evaluate((el) => {
    const r = el.getBoundingClientRect(), s = getComputedStyle(el, '::after'), w = parseFloat(s.width)
    const left = s.right !== 'auto' && s.left === 'auto' ? r.right - w : r.left + parseFloat(s.left) - (s.transform !== 'none' ? w / 2 : 0)
    return { left, right: left + w, vw: document.documentElement.clientWidth, overflow: getComputedStyle(el.closest('.hl-table')!).overflow }
  })
  expect(caixa.overflow).toBe('visible')
  expect(caixa.right).toBeLessThanOrEqual(caixa.vw)
})

test('tema escolhido é aplicado antes do primeiro desenho', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('hl-tema', 'escuro'))
  await page.reload()
  expect(await page.evaluate(() => document.documentElement.dataset.tema)).toBe('escuro')
  await page.evaluate(() => localStorage.removeItem('hl-tema'))
})

test('cartão da tabela no celular: sem botão dentro de botão, e a ação da linha não abre o detalhe', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular')
  await page.goto('/')
  expect(await page.evaluate(() => document.querySelectorAll('button button, a button, button a').length)).toBe(0)
  const acao = page.locator('.hl-table-cards .hl-icon-button').first()
  await acao.scrollIntoViewIfNeeded(); await acao.click()
  await expect(page.locator('.hl-toast').filter({ hasText: 'Reimportação simulada' })).toBeVisible()
  await expect(page.locator('.hl-detail')).toHaveCount(0)
})

test('barra inferior do celular não alarga a página', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular')
  await page.goto('/')
  const barra = await page.locator('.hl-rail').boundingBox()
  expect(barra!.width).toBeLessThanOrEqual(390)
  await semRolagemLateral(page)
})
