import { apiClient } from '@/lib/api/apiClient'
import type { Report } from '@/types/report.types'

export function fetchReports() {
  return apiClient.get<{ reports: Report[] }>('/reports')
}
