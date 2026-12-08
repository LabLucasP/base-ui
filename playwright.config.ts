// Testes visuais (D31): sem rolagem horizontal em 390 e 1366 px, dicas dentro da tela, Drawer rolando.
// Usa o Chrome instalado na máquina (sem download de navegador). `npm run test:visual`.
import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests/visual',
  timeout: 60_000,
  use: { baseURL: 'http://localhost:5181', channel: 'chrome' },
  webServer: { command: 'npx vite --config vite.playground.config.ts --port 5181 --strictPort', url: 'http://localhost:5181', reuseExistingServer: false, timeout: 60_000 },
  projects: [
    { name: 'celular', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'desktop', use: { viewport: { width: 1366, height: 768 } } },
  ],
})
