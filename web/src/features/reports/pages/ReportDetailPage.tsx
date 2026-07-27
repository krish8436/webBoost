import { useParams } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Spinner } from '@/components/common/Spinner'
import { ChartCard } from '@/components/dashboard/ChartCard'
import { useReport } from '@/features/analyzer/hooks/useReport'
import { AnalysisProgress } from '@/features/analyzer/components/AnalysisProgress'
import { ScoreSummaryRow } from '@/features/analyzer/components/ScoreSummaryRow'
import { PerformanceScreenshotCard } from '@/features/analyzer/components/PerformanceScreenshotCard'
import { CoreWebVitalsCard } from '@/features/analyzer/components/CoreWebVitalsCard'
import { FindingsList } from '@/features/analyzer/components/FindingsList'

export function ReportDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data, isLoading, isError, error } = useReport(id)

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size={32} />
      </div>
    )
  }

  if (isError || !data) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-16 text-center">
          <AlertTriangle className="h-6 w-6 text-destructive" />
          <p className="text-sm font-medium">Couldn&apos;t load this report</p>
          <p className="text-sm text-muted-foreground">{error?.message ?? 'Unknown error'}</p>
        </CardContent>
      </Card>
    )
  }

  const { report, findings, suggestions } = data

  if (report.status === 'queued' || report.status === 'running') {
    return <AnalysisProgress status={report.status} startedAt={report.requested_at} />
  }

  if (report.status === 'failed') {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-16 text-center">
          <AlertTriangle className="h-6 w-6 text-destructive" />
          <p className="text-sm font-medium">Analysis failed</p>
          <p className="text-sm text-muted-foreground">{report.error_message ?? 'Unknown error'}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <ChartCard title={report.url} description="Analysis results">
        <ScoreSummaryRow report={report} />
      </ChartCard>
      <PerformanceScreenshotCard report={report} />
      <CoreWebVitalsCard report={report} />
      <FindingsList findings={findings} suggestions={suggestions} />
    </div>
  )
}
