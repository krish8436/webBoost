import { ChartCard } from '@/components/dashboard/ChartCard'
import { BarChartWidget } from '@/components/dashboard/BarChartWidget'
import { DonutChartWidget } from '@/components/dashboard/DonutChartWidget'
import { OverviewStats } from '@/features/dashboard/components/OverviewStats'
import { QuickAnalyzeInput } from '@/features/dashboard/components/QuickAnalyzeInput'
import { RecentReportsList } from '@/features/dashboard/components/RecentReportsList'

export function DashboardHomePage() {
  return (
    <div className="space-y-6">
      <QuickAnalyzeInput />
      <OverviewStats />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ChartCard title="Weekly Activity" description="Scans run vs. fixes applied">
          <BarChartWidget />
        </ChartCard>
        <ChartCard title="Issue Breakdown" description="Findings by category">
          <DonutChartWidget />
        </ChartCard>
      </div>
      <RecentReportsList />
    </div>
  )
}
