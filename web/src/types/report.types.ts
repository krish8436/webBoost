export type ReportStatus = 'queued' | 'running' | 'completed' | 'failed'

export interface Report {
  id: string
  user_id: string
  site_id: string
  url: string
  status: ReportStatus
  performance_score: number | null
  seo_score: number | null
  accessibility_score: number | null
  best_practices_score: number | null
  security_score: number | null
  lcp_ms: number | null
  tbt_ms: number | null
  cls: number | null
  fcp_ms: number | null
  speed_index_ms: number | null

  performance_score_desktop: number | null
  seo_score_desktop: number | null
  accessibility_score_desktop: number | null
  best_practices_score_desktop: number | null
  lcp_ms_desktop: number | null
  tbt_ms_desktop: number | null
  cls_desktop: number | null
  fcp_ms_desktop: number | null
  speed_index_ms_desktop: number | null

  screenshot_data_url: string | null
  screenshot_data_url_desktop: string | null

  error_message: string | null
  requested_at: string
  completed_at: string | null
}

export interface Finding {
  id: string
  report_id: string
  category: 'performance' | 'seo' | 'accessibility' | 'best-practices' | 'security'
  audit_id: string
  title: string
  description: string | null
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info'
  details: unknown
  strategy: 'mobile' | 'desktop' | null
}

export interface Suggestion {
  id: string
  report_id: string
  finding_id: string | null
  priority: number
  plain_english: string
  suggested_fix: string
  estimated_effort: 'low' | 'medium' | 'high' | null
}

export interface ReportDetail {
  report: Report
  findings: Finding[]
  suggestions: Suggestion[]
}

export interface CreateReportResponse {
  reportId: string
}
