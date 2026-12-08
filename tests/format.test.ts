import { describe, expect, it } from 'vitest'
import { change, duration, money, month, percent, relative } from '../composables/useFormat'
const nb = (s: string) => s.replace(/ /g, ' ')
describe('formatadores pt-BR', () => {
  it('dinheiro em centavos', () => { expect(nb(money(123456))).toBe('R$ 1.234,56') })
  it('mês nunca aparece como ISO (V4)', () => { expect(month('2026-05')).toBe('mai/26'); expect(month('2026-12-08')).toBe('dez/26') })
  it('porcentagem e variação', () => { expect(nb(percent(0.87))).toBe('87%'); expect(nb(change(0.04))).toBe('+4%'); expect(nb(change(0))).toBe('0%') })
  it('duração', () => { expect(duration(382)).toBe('6:22'); expect(duration(3723)).toBe('1:02:03'); expect(duration(NaN)).toBe('0:00') })
  it('relativo', () => {
    const now = new Date('2026-12-08T12:00:00Z')
    expect(relative('2026-12-08T11:57:00Z', now)).toBe('há 3 min')
    expect(relative('2026-12-06T12:00:00Z', now)).toBe('há 2 dias')
    expect(relative('2026-12-08T14:00:00Z', now)).toBe('em 2 h')
  })
})
