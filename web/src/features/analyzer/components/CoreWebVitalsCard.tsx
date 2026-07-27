import { ChartCard } from '@/components/dashboard/ChartCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Report } from '@/types/report.types'

function formatMs(value: number | null) {
  if (value === null) return '—'
  return value >= 1000 ? `${(value / 1000).toFixed(2)} s` : `${Math.round(value)} ms`
}

function buildMetrics(lcp: number | null, tbt: number | null, cls: number | null, fcp: number | null, speedIndex: number | null) {
  return [
    { label: 'Largest Contentful Paint', value: formatMs(lcp) },
    { label: 'Total Blocking Time', value: formatMs(tbt) },
    { label: 'Cumulative Layout Shift', value: cls !== null ? cls.toFixed(3) : '—' },
    { label: 'First Contentful Paint', value: formatMs(fcp) },
    { label: 'Speed Index', value: formatMs(speedIndex) },
  ]
}

function MetricsGrid({ metrics }: { metrics: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {metrics.map((metric) => (
        <div key={metric.label} className="space-y-1">
          <dt className="text-xs text-muted-foreground">{metric.label}</dt>
          <dd className="text-lg font-semibold">{metric.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function CoreWebVitalsCard({ report }: { report: Report }) {
  const mobileMetrics = buildMetrics(report.lcp_ms, report.tbt_ms, report.cls, report.fcp_ms, report.speed_index_ms)
  const desktopMetrics = buildMetrics(
    report.lcp_ms_desktop,
    report.tbt_ms_desktop,
    report.cls_desktop,
    report.fcp_ms_desktop,
    report.speed_index_ms_desktop,
  )

  return (
    <ChartCard title="Core Web Vitals" description="Lab data from this analysis">
      <Tabs defaultValue="mobile">
        <TabsList>
          <TabsTrigger value="mobile">Mobile</TabsTrigger>
          <TabsTrigger value="desktop">Desktop</TabsTrigger>
        </TabsList>
        <TabsContent value="mobile">
          <MetricsGrid metrics={mobileMetrics} />
        </TabsContent>
        <TabsContent value="desktop">
          <MetricsGrid metrics={desktopMetrics} />
        </TabsContent>
      </Tabs>
    </ChartCard>
  )
}
