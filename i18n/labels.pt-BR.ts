/**
 * Rótulos de valores internos (enums, status, operações). Nenhum valor interno aparece cru na tela (V4).
 * Comuns aqui; cada app registra os seus com registerLabels('dominio', {...}).
 */
const common: Record<string, Record<string, string>> = {
  status: {
    active: 'Ativo', archived: 'Arquivado', done: 'Concluído', completed: 'Concluído', pending: 'Pendente',
    running: 'Em andamento', queued: 'Na fila', failed: 'Falhou', cancelled: 'Cancelado', draft: 'Rascunho', new: 'Novo',
  },
  health: { ok: 'No ar', degraded: 'Degradado', maintenance: 'Em manutenção', down: 'Fora do ar' },
  actor_kind: { agent: 'Agente', person: 'Pessoa', service: 'Serviço', device: 'Dispositivo' },
  channel: { ui: 'Interface', api: 'API', mcp: 'MCP' },
  severity: { info: 'Informação', warn: 'Atenção', danger: 'Crítico' },
}
const registry: Record<string, Record<string, string>> = { ...common }

export function registerLabels(domain: string, labels: Record<string, string>) {
  registry[domain] = { ...(registry[domain] ?? {}), ...labels }
}

/** label('status', 'completed') → "Concluído". Valor sem rótulo: devolve o valor e avisa no console em dev. */
export function label(domain: string, value: string | null | undefined): string {
  if (value === null || value === undefined || value === '') return ''
  const found = registry[domain]?.[value]
  if (found) return found
  if ((import.meta as { env?: { DEV?: boolean } }).env?.DEV) console.warn(`[homelab-ui] rótulo ausente: ${domain}.${value}`)
  return value
}
export const hasLabel = (domain: string, value: string) => Boolean(registry[domain]?.[value])
