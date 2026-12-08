// Porta Vue/Vite (app de mídia, assistente): app.use(HomelabUI) + import '@homelab/ui/css'.
import type { App } from 'vue'
import * as ui from './index'
const COMPONENTS = ['IconButton', 'ConfirmDialog', 'Drawer', 'DataTable', 'ToastHost', 'EmptyState', 'IdBadge', 'StatusBadge', 'Card', 'KpiCard', 'Sparkline',
  'BarList', 'ColumnChart', 'Meter', 'AppShell', 'AppRail', 'AppTopBar', 'WidgetRenderer', 'MediaPlayer'] as const
export default {
  install(app: App) {
    for (const name of COMPONENTS) app.component(name, (ui as Record<string, unknown>)[name] as never)
  },
}
