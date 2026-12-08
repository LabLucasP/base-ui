/**
 * Ação semântica → ícone Lucide. Mesma ação, mesmo ícone em todas as apps.
 * Use: <IconButton :icon="icons.add" label="Nova peça" />
 */
import {
  Plus, Pencil, Archive, ArchiveRestore, Trash2, Upload, Download, Filter, CircleHelp, Bot, User, Check,
  ArrowLeft, X, Search, Settings, RefreshCw, Copy, ExternalLink, Eye, Undo2, History, LayoutDashboard,
  ChartColumn, List, Play, Pause, Save, MoreHorizontal, PanelLeftOpen, PanelLeftClose, Grid2x2, Bell, ArrowUpNarrowWide, ArrowDownWideNarrow, ReceiptText, Store,
  Sun, Moon, SunMoon, TrendingUp, Package, TriangleAlert,
} from '@lucide/vue'

export const icons = {
  add: Plus, edit: Pencil, archive: Archive, restore: ArchiveRestore, delete: Trash2,
  import: Upload, export: Download, filter: Filter, help: CircleHelp,
  agent: Bot, person: User, confirm: Check, paid: Check, back: ArrowLeft, close: X, search: Search,
  settings: Settings, refresh: RefreshCw, copy: Copy, open: ExternalLink, view: Eye, undo: Undo2,
  history: History, dashboard: LayoutDashboard, explore: ChartColumn, list: List, play: Play, pause: Pause,
  save: Save, more: MoreHorizontal, railOpen: PanelLeftOpen, railClose: PanelLeftClose, apps: Grid2x2, notifications: Bell,
  sortAsc: ArrowUpNarrowWide, sortDesc: ArrowDownWideNarrow, receipt: ReceiptText, store: Store,
  themeLight: Sun, themeDark: Moon, themeSystem: SunMoon, trend: TrendingUp,
  pack: Package, warning: TriangleAlert,
} as const

export type IconAction = keyof typeof icons
