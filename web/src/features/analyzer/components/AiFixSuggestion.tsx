import { Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { Suggestion } from '@/types/report.types'

const EFFORT_LABEL: Record<string, string> = { low: 'Low effort', medium: 'Medium effort', high: 'High effort' }

export function AiFixSuggestion({ suggestion }: { suggestion: Suggestion }) {
  return (
    <div className="mt-3 space-y-2 rounded-lg border border-primary/20 bg-primary/5 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          AI suggestion
        </p>
        {suggestion.estimated_effort && (
          <Badge variant="outline" className="text-[10px]">
            {EFFORT_LABEL[suggestion.estimated_effort]}
          </Badge>
        )}
      </div>
      <p className="text-sm">{suggestion.plain_english}</p>
      <p className="text-sm text-muted-foreground">{suggestion.suggested_fix}</p>
    </div>
  )
}
