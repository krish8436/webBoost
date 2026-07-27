import { useEffect, useState } from 'react'
import { Check, Gauge, Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Spinner } from '@/components/common/Spinner'
import { cn } from '@/lib/utils'
import type { ReportStatus } from '@/types/report.types'

const CHECKS = ['Performance', 'SEO', 'Accessibility', 'Best Practices', 'Security'] as const

const STATUS_LABEL: Record<ReportStatus, string> = {
  queued: 'Queued — starting shortly…',
  running: 'Running Performance, SEO, Accessibility, Best Practices, and Security checks…',
  completed: 'Completed',
  failed: 'Failed',
}

// Expected midpoint of the "10–30 seconds" window — drives the fake-but-honest
// progress curve and step sequencing since the API only reports queued/running,
// not per-check granularity.
const EXPECTED_MS = 20_000

export function AnalysisProgress({ status, startedAt }: { status: ReportStatus; startedAt: string }) {
  const [elapsedMs, setElapsedMs] = useState(() => Date.now() - new Date(startedAt).getTime())

  useEffect(() => {
    const id = setInterval(() => setElapsedMs(Date.now() - new Date(startedAt).getTime()), 200)
    return () => clearInterval(id)
  }, [startedAt])

  const isRunning = status === 'running'
  const progress = isRunning ? Math.min(92, 100 * (1 - Math.exp(-elapsedMs / EXPECTED_MS))) : 4
  const activeCheckIndex = Math.min(CHECKS.length - 1, Math.floor((elapsedMs / EXPECTED_MS) * CHECKS.length))

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-6 py-12 text-center">
        <Spinner size={56}>
          <Gauge className="h-6 w-6 text-primary" />
        </Spinner>

        <div className="space-y-1">
          <p className="text-sm font-medium">{STATUS_LABEL[status]}</p>
          <p className="text-xs text-muted-foreground">This usually takes 10–30 seconds.</p>
        </div>

        <div className="w-full max-w-xs space-y-1.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-right text-xs tabular-nums text-muted-foreground">{Math.round(progress)}%</p>
        </div>

        <div className="w-full max-w-xs space-y-2 text-left">
          {CHECKS.map((check, index) => {
            const isDone = isRunning && index < activeCheckIndex
            const isActive = isRunning && index === activeCheckIndex

            return (
              <div key={check} className="flex items-center gap-2.5 text-sm">
                <span
                  className={cn(
                    'flex h-4 w-4 shrink-0 items-center justify-center',
                    isDone ? 'text-success' : isActive ? 'text-primary' : 'text-muted-foreground/40',
                  )}
                >
                  {isDone ? (
                    <Check className="h-4 w-4" />
                  ) : isActive ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  )}
                </span>
                <span className={isDone || isActive ? 'text-foreground' : 'text-muted-foreground/60'}>{check}</span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
