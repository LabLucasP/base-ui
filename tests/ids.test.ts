import { describe, expect, it } from 'vitest'
import vectors from '../contracts/id-vectors.json'
import tagsFile from '../contracts/id-tags.json'
import { ID_PATTERN, isId, newId, newUniqueId, parseId } from '../ids/ids'

describe('IDs tag + hash curto (§4.6)', () => {
  it('gera no formato <tag>-<8 hex>', () => {
    for (let i = 0; i < 200; i++) expect(newId('pc')).toMatch(ID_PATTERN)
  })
  it('recusa tag fora do padrão', () => {
    for (const bad of ['p', 'pecas', 'PC', 'p1', 'p_c', '']) expect(() => newId(bad)).toThrow()
  })
  it('não é sequencial nem repete em amostra grande', () => {
    const seen = new Set(Array.from({ length: 5000 }, () => newId('lan')))
    expect(seen.size).toBe(5000)
  })
  it('vetores compartilhados com o Python', () => {
    for (const v of vectors.valid) expect(isId(v)).toBe(true)
    for (const v of vectors.invalid) expect(parseId(v)).toBeNull()
    for (const [input, out] of vectors.normalize) expect(parseId(input!)?.id).toBe(out)
  })
  it('newUniqueId sorteia de novo em colisão e desiste com erro claro', async () => {
    let calls = 0
    const id = await newUniqueId('aud', () => ++calls < 3)
    expect(calls).toBe(3); expect(isId(id, 'aud')).toBe(true)
    await expect(newUniqueId('aud', () => true, 3)).rejects.toThrow(/único/)
  })
  it('registro de tags: formato válido e sem tags duplicadas (D39)', () => {
    const tags = Object.keys(tagsFile.tags)
    expect(new Set(tags).size).toBe(tags.length)
    for (const t of tags) expect(t).toMatch(/^[a-z]{2,4}$/)
    for (const reserved of ['gl', 'pg', 'ps']) expect(tags).not.toContain(reserved) // prefixos de segredo de token
  })
})
