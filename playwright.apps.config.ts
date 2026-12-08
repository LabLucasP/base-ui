// Testes de layout contra uma app já rodando (APP_URL). Ver tests/apps/app.spec.ts.
import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests/apps',
  timeout: 60_000,
  use: { baseURL: process.env.APP_URL ?? 'http://localhost:3000', channel: 'chrome' },
  projects: [
    { name: 'celular', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'desktop', use: { viewport: { width: 1366, height: 768 } } },
  ],
})
