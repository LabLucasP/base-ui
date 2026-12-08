/**
 * IDs do homelab (§4.6 de documento de padronização): `<tag>-<8 hexadecimais aleatórios>`.
 * Mesma construção do spt-report (`rpt-50c5c0eb`), com tag de 2–4 letras e novo sorteio em colisão.
 * Funciona no navegador e no Node 20+ (crypto.getRandomValues).
 */
export const ID_PATTERN = /^[a-z]{2,4}-[0-9a-f]{8}$/
export const TAG_PATTERN = /^[a-z]{2,4}$/

export function assertTag(tag: string): void {
  if (!TAG_PATTERN.test(tag)) throw new Error(`Tag de ID inválida: "${tag}" (use 2 a 4 letras minúsculas).`)
}

function randomHex8(): string {
  const bytes = new Uint8Array(4)
  globalThis.crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

/** Gera um ID novo. A unicidade é garantida pelo banco (UNIQUE) + newUniqueId. */
export function newId(tag: string): string {
  assertTag(tag)
  return `${tag}-${randomHex8()}`
}

/**
 * Gera um ID que ainda não existe. `exists` consulta o banco; após `attempts` colisões seguidas
 * algo está errado (tag cheia ou consulta quebrada) e o erro é explícito.
 */
export async function newUniqueId(tag: string, exists: (id: string) => boolean | Promise<boolean>, attempts = 5): Promise<string> {
  for (let i = 0; i < attempts; i++) {
    const id = newId(tag)
    if (!(await exists(id))) return id
  }
  throw new Error(`Não foi possível gerar um ID único para "${tag}" após ${attempts} tentativas.`)
}

export interface ParsedId { tag: string; hash: string; id: string }

/** Normaliza a entrada de uma pessoa (espaços, maiúsculas) e valida. Devolve null se não for um ID. */
export function parseId(text: string): ParsedId | null {
  const id = String(text ?? '').trim().toLowerCase()
  if (!ID_PATTERN.test(id)) return null
  const [tag, hash] = id.split('-') as [string, string]
  return { tag, hash, id }
}

export function isId(text: string, tag?: string): boolean {
  const parsed = parseId(text)
  return parsed !== null && parsed.id === text && (tag === undefined || parsed.tag === tag)
}
