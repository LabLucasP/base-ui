// Sem dependências: usado pelo nuxt.config (script no <head>) e pelo useTheme.
export const THEME_STORAGE_KEY = 'hl-tema'
export const THEME_BOOT_SCRIPT = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='claro'||t==='escuro')document.documentElement.setAttribute('data-tema',t)}catch(e){}`
