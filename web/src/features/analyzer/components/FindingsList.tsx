import { ChartCard } from '@/components/dashboard/ChartCard'
import { EmptyState } from '@/components/dashboard/EmptyState'
import { FindingItem } from '@/features/analyzer/components/FindingItem'
import type { Finding, Suggestion } from '@/types/report.types'

const SEVERITY_ORDER: Record<Finding['severity'], number> = { critical: 0, high: 1, medium: 2, low: 3, info: 4 }

export function FindingsList({ findings, suggestions }: { findings: Finding[]; suggestions: Suggestion[] }) {
  const suggestionByFindingId = new Map(suggestions.map((s) => [s.finding_id, s]))
  const sorted = [...findings].sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity])

  return (
    <ChartCard title="Findings" description={`${findings.length} issue${findings.length === 1 ? '' : 's'} detected`}>
      {findings.length === 0 ? (
        <EmptyState title="No issues found" description="This URL passed every check we ran." />
      ) : (
        <div className="space-y-3">
          {sorted.map((finding) => (
            <FindingItem key={finding.id} finding={finding} suggestion={suggestionByFindingId.get(finding.id)} />
          ))}
        </div>
      )}
    </ChartCard>
  )
}
