import { reactive } from 'vue'

export interface ConfirmRequest { title: string; text?: string; confirmLabel?: string; danger?: boolean; resolve: (ok: boolean) => void }

/** Substitui o confirm() nativo. Renderizado por <ConfirmDialog/> (uma instância no AppShell). */
export const confirmState = reactive<{ current: ConfirmRequest | null }>({ current: null })

export function confirmAction(title: string, options: { text?: string; confirmLabel?: string; danger?: boolean } = {}): Promise<boolean> {
  confirmState.current?.resolve(false)
  return new Promise((resolve) => { confirmState.current = { title, ...options, resolve } })
}
export function answerConfirm(ok: boolean) {
  const current = confirmState.current
  confirmState.current = null
  current?.resolve(ok)
}
export const useConfirm = () => ({ confirmAction })
