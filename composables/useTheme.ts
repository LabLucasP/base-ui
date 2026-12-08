// Tema escolhido neste aparelho: 'sistema' (padrão, segue prefers-color-scheme), 'claro' ou 'escuro'.
// Guardado no localStorage (por app/origem) e aplicado como data-tema no <html>. O script THEME_BOOT_SCRIPT,
// colocado no <head> pelo layer Nuxt, aplica a escolha antes do primeiro desenho (sem piscar).
import { getCurrentInstance, onMounted, ref } from 'vue'

export type ThemeChoice = 'sistema' | 'claro' | 'escuro'
import { THEME_STORAGE_KEY } from '../theme-boot'
export { THEME_STORAGE_KEY, THEME_BOOT_SCRIPT } from '../theme-boot'
export const THEME_LABELS: Record<ThemeChoice, string> = { sistema: 'Seguir o sistema', claro: 'Claro', escuro: 'Escuro' }

const choice = ref<ThemeChoice>('sistema')
let loaded = false

function apply(t: ThemeChoice) {
  if (typeof document === 'undefined') return
  if (t === 'sistema') document.documentElement.removeAttribute('data-tema')
  else document.documentElement.setAttribute('data-tema', t)
}

export function useTheme() {
  // Lê a escolha só depois de montar: o servidor não conhece o localStorage, e ler antes desencontraria a hidratação.
  const load = () => {
    if (loaded) return
    loaded = true
    try { const t = localStorage.getItem(THEME_STORAGE_KEY); if (t === 'claro' || t === 'escuro') choice.value = t } catch { /* sem storage */ }
  }
  if (getCurrentInstance()) onMounted(load)
  else if (typeof window !== 'undefined') load()
  function setTheme(t: ThemeChoice) {
    choice.value = t
    try { if (t === 'sistema') localStorage.removeItem(THEME_STORAGE_KEY); else localStorage.setItem(THEME_STORAGE_KEY, t) } catch { /* sem storage */ }
    apply(t)
  }
  /** Ciclo do botão do menu: sistema → claro → escuro → sistema. */
  const cycleTheme = () => setTheme(choice.value === 'sistema' ? 'claro' : choice.value === 'claro' ? 'escuro' : 'sistema')
  return { theme: choice, setTheme, cycleTheme }
}
