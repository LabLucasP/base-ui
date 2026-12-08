/** Formatadores comuns (pt-BR). Nenhuma tela mostra ISO, centavos crus ou mês como `2026-05` (V4). */
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const brlCompact = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact', maximumFractionDigits: 1 })
const int = new Intl.NumberFormat('pt-BR')
const dec1 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })
const pct = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 0 })
const pctSigned = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 0, signDisplay: 'exceptZero' })
const day = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Recife' })
const dayShort = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Recife' })
const dateTime = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'America/Recife' })
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

const toDate = (v: string | number | Date) => (v instanceof Date ? v : new Date(v))

/** Dinheiro em centavos inteiros → "R$ 1.234,56". */
export const money = (cents: number) => brl.format(cents / 100)
export const moneyCompact = (cents: number) => brlCompact.format(cents / 100)
export const number = (n: number) => int.format(n)
export const decimal = (n: number) => dec1.format(n)
/** Fração (0.87) → "87%". */
export const percent = (fraction: number) => pct.format(fraction)
/** Variação (0.04) → "+4%". */
export const change = (fraction: number) => pctSigned.format(fraction)
export const date = (v: string | number | Date) => day.format(toDate(v))
export const dateShort = (v: string | number | Date) => dayShort.format(toDate(v))
export const dateTimeShort = (v: string | number | Date) => dateTime.format(toDate(v))

/** "2026-05" ou Date → "mai/26". */
export function month(v: string | Date): string {
  if (typeof v === 'string') {
    const m = /^(\d{4})-(\d{2})/.exec(v)
    if (m) return `${MONTHS[Number(m[2]) - 1]}/${m[1]!.slice(2)}`
  }
  const d = toDate(v)
  return `${MONTHS[d.getMonth()]}/${String(d.getFullYear()).slice(2)}`
}

/** Duração em segundos → "6:22" ou "1:02:03". */
export function duration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const s = Math.floor(seconds % 60), m = Math.floor((seconds / 60) % 60), h = Math.floor(seconds / 3600)
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`
}

/** "há 3 min", "há 2 h", "há 4 dias" (para status e audit). */
export function relative(v: string | number | Date, now: Date = new Date()): string {
  const diff = Math.round((now.getTime() - toDate(v).getTime()) / 1000)
  const future = diff < 0, a = Math.abs(diff)
  const txt = a < 60 ? 'agora' : a < 3600 ? `${Math.floor(a / 60)} min` : a < 86400 ? `${Math.floor(a / 3600)} h` : `${Math.floor(a / 86400)} ${Math.floor(a / 86400) === 1 ? 'dia' : 'dias'}`
  if (txt === 'agora') return txt
  return future ? `em ${txt}` : `há ${txt}`
}

export function useFormat() {
  return { money, moneyCompact, number, decimal, percent, change, date, dateShort, dateTimeShort, month, duration, relative }
}
