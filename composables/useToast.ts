import { reactive } from 'vue'

export interface Toast { id: number; text: string; tone: 'neutral' | 'ok' | 'danger'; undo?: () => void | Promise<void> }

/** Avisos breves compartilhados (renderizados por <ToastHost/>). `undo` mostra o botão Desfazer. */
export const toastState = reactive<{ items: Toast[] }>({ items: [] })
let seq = 0

export function toast(text: string, options: { tone?: Toast['tone']; undo?: Toast['undo']; ms?: number } = {}) {
  const item: Toast = { id: ++seq, text, tone: options.tone ?? 'neutral', undo: options.undo }
  toastState.items.push(item)
  setTimeout(() => dismissToast(item.id), options.ms ?? (item.undo ? 8000 : 4000))
  return item.id
}
export function dismissToast(id: number) {
  const i = toastState.items.findIndex((t) => t.id === id)
  if (i >= 0) toastState.items.splice(i, 1)
}
export const useToast = () => ({ toast, dismissToast })
