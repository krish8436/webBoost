import { useState } from 'react'
import { ChevronDown, ChevronUp, TriangleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { AiFixSuggestion } from '@/features/analyzer/components/AiFixSuggestion'
import { parseFindingDetails, savingsSummary } from '@/features/analyzer/lib/insightFormat'
import type { Finding, Suggestion } from '@/types/report.types'

const SEVERITY_STYLES: Record<Finding['severity'], string> = {
  critical: 'bg-destructive/10 text-destructive',
  high: 'bg-destructive/10 text-destructive',
  medium: 'bg-warning/10 text-warning',
  low: 'bg-muted text-muted-foreground',
  info: 'bg-muted text-muted-foreground',
}

const SEVERITY_TEXT: Record<Finding['severity'], string> = {
  critical: 'text-destructive',
  high: 'text-destructive',
  medium: 'text-warning',
  low: 'text-muted-foreground',
  info: 'text-muted-foreground',
}

function SeverityIcon({ severity }: { severity: Finding['severity'] }) {
  if (severity === 'critical' || severity === 'high') {
    return <TriangleAlert className="h-4 w-4 shrink-0 text-destructive" />
  }
  if (severity === 'medium') {
    return <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-[2px] bg-warning" />
  }
  return <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-muted-foreground/40" />
}

export function FindingItem({ finding, suggestion }: { finding: Finding; suggestion?: Suggestion }) {
  const [isOpen, setIsOpen] = useState(false)
  const details = parseFindingDetails(finding.details)
  const savings = savingsSummary(details)

  return (
    <div className="rounded-lg border border-border">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-3 p-4 text-left"
      >
        <div className="flex items-center gap-2.5">
          <SeverityIcon severity={finding.severity} />
          <p className="font-medium">
            {finding.title}
            {savings && <span className={cn('ml-2 text-sm font-normal', SEVERITY_TEXT[finding.severity])}>— {savings}</span>}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {finding.strategy && (
            <Badge variant="outline" className="capitalize">
              {finding.strategy}
            </Badge>
          )}
          <Badge variant="outline" className="capitalize">
            {finding.category.replace('-', ' ')}
          </Badge>
          <Badge className={cn('capitalize', SEVERITY_STYLES[finding.severity])} variant="secondary">
            {finding.severity}
          </Badge>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="space-y-3 border-t border-border px-4 pb-4 pt-3">
          {finding.description && <p className="text-sm text-muted-foreground">{finding.description}</p>}
          {details?.warnings && details.warnings.length > 0 && (
            <div className="rounded-md bg-warning/10 p-3 text-sm text-warning">
              <span className="font-semibold">Warnings: </span>
              {details.warnings.join(' ')}
            </div>
          )}
          {suggestion && <AiFixSuggestion suggestion={suggestion} />}
        </div>
      )}
    </div>
  )
}
