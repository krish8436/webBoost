import { useQuery } from '@tanstack/react-query'
import { fetchReports } from '@/features/reports/api/reports.api'
import { useAuth } from '@/hooks/useAuth'

export function useReportsList() {
  const { user } = useAuth()

  return useQuery({
    queryKey: ['reports', user?.id],
    queryFn: fetchReports,
    enabled: !!user,
  })
}
