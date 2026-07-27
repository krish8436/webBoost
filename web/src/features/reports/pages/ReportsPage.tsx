import { ChartCard } from '@/components/dashboard/ChartCard'
import { Spinner } from '@/components/common/Spinner'
import { ReportsTable } from '@/features/reports/components/ReportsTable'
import { useReportsList } from '@/features/reports/hooks/useReportsList'

export function ReportsPage() {
  const { data, isLoading } = useReportsList()

  return (
    <ChartCard title="Report History" description="Every analysis you've run">
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size={32} />
        </div>
      ) : (
        <ReportsTable reports={data?.reports ?? []} />
      )}
    </ChartCard>
  )
}
