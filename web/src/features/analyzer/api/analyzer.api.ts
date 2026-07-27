import { apiClient } from '@/lib/api/apiClient'
import type { CreateReportResponse, Report, ReportDetail } from '@/types/report.types'

export function createReport(url: string) {
  return apiClient.post<CreateReportResponse>('/reports', { url })
}

export function fetchReport(reportId: string) {
  return apiClient.get<ReportDetail>(`/reports/${reportId}`)
}

export function fetchReports() {
  return apiClient.get<{ reports: Report[] }>('/reports')
}
