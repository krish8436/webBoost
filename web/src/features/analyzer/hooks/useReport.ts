import { useQuery } from '@tanstack/react-query'
import { fetchReport } from '@/features/analyzer/api/analyzer.api'

const ACTIVE_STATUSES = new Set(['queued', 'running'])

export function useReport(reportId: string | undefined) {
  return useQuery({
    queryKey: ['report', reportId],
    queryFn: () => fetchReport(reportId!),
    enabled: !!reportId,
    refetchInterval: (query) => {
      const status = query.state.data?.report.status
      return status && ACTIVE_STATUSES.has(status) ? 2000 : false
    },
  })
}
