import { ChartCard } from '@/components/dashboard/ChartCard'
import { Spinner } from '@/components/common/Spinner'
import { ReportsTable } from '@/features/reports/components/ReportsTable'
import { useReportsList } from '@/features/reports/hooks/useReportsList'

export function RecentReportsList() {
  const { data, isLoading } = useReportsList()
  const reports = (data?.reports ?? []).slice(0, 5)

  return (
    <ChartCard title="Recent Reports" description="Your latest website analyses">
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size={32} />
        </div>
      ) : (
        <ReportsTable reports={reports} />
      )}
    </ChartCard>
  )
}
