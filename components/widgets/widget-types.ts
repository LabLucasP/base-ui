/** Tipos dos widgets (espelham contracts/widget.schema.json). Todo widget é só leitura (§7.5). */
import type { MediaItem } from '../../composables/useMedia'
interface Base { id: string; title: string; link?: string; sizes?: ('1x1' | '2x1' | '2x2')[]; refresh_s?: number; updated_at?: string }
export type Widget =
  | Base & { type: 'kpi'; data: { value: string; unit?: string; delta?: number; delta_good?: 'up' | 'down'; spark?: number[] } }
  | Base & { type: 'timeseries'; data: { points: { label: string; value: number; tooltip?: string }[] } }
  | Base & { type: 'bar'; data: { items: { label: string; value: number; text?: string; to?: string }[] } }
  | Base & { type: 'list'; data: { items: { id?: string; label: string; detail?: string; link?: string }[] } }
  | Base & { type: 'alert'; data: { severity: 'info' | 'warn' | 'danger'; count: number; text: string } }
  | Base & { type: 'progress'; data: { items: { label: string; value: number; text: string }[] } }
  | Base & { type: 'table'; data: { columns: { key: string; label: string; numeric?: boolean }[]; rows: Record<string, string | number>[] } }
  | Base & { type: 'media'; data: { items: MediaItem[] } }
  | Base & { type: 'link'; data: { href: string; text: string } }
  | Base & { type: string; data: Record<string, unknown> }
