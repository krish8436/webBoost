import { StatCard } from '@/components/dashboard/StatCard'
import { planLabel } from '@/lib/plan'
import { useMe } from '@/features/dashboard/hooks/useMe'
import { useReportsList } from '@/features/reports/hooks/useReportsList'

export function OverviewStats() {
  const { data: me, isLoading: isMeLoading } = useMe()
  const { data: reportsData, isLoading: isReportsLoading } = useReportsList()

  const plan = me?.profile?.plan_tier ?? 'free'
  const reports = reportsData?.reports ?? []
  const sitesTracked = new Set(reports.map((report) => report.site_id)).size

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Reports run" value={String(reports.length)} isLoading={isReportsLoading} />
      <StatCard label="Sites tracked" value={String(sitesTracked)} isLoading={isReportsLoading} />
      <StatCard label="Current plan" value={planLabel(plan)} isLoading={isMeLoading} />
      <StatCard
        label="Latest score"
        value={reports[0]?.performance_score != null ? String(reports[0].performance_score) : '—'}
        isLoading={isReportsLoading}
      />
    </div>
  )
}
