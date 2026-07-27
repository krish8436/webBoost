export interface FindingDetails {
  displayValue: string | null
  score: number | null
  savingsMs: number | null
  savingsBytes: number | null
  warnings: string[] | null
}

export function parseFindingDetails(details: unknown): FindingDetails | null {
  if (!details || typeof details !== 'object') return null
  const d = details as Record<string, unknown>
  return {
    displayValue: typeof d.displayValue === 'string' ? d.displayValue : null,
    score: typeof d.score === 'number' ? d.score : null,
    savingsMs: typeof d.savingsMs === 'number' ? d.savingsMs : null,
    savingsBytes: typeof d.savingsBytes === 'number' ? d.savingsBytes : null,
    warnings: Array.isArray(d.warnings) ? (d.warnings as string[]) : null,
  }
}

function formatSavingsBytes(bytes: number): string {
  const kib = bytes / 1024
  return kib >= 1024 ? `${(kib / 1024).toFixed(1)} MiB` : `${Math.round(kib)} KiB`
}

function formatSavingsMs(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`
}

export function savingsSummary(details: FindingDetails | null): string | null {
  if (!details) return null
  const parts: string[] = []
  if (details.savingsBytes) parts.push(`Est savings of ${formatSavingsBytes(details.savingsBytes)}`)
  if (details.savingsMs) parts.push(`Est savings of ${formatSavingsMs(details.savingsMs)}`)
  return parts.length ? parts.join(' · ') : null
}
