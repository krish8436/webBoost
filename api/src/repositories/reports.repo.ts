import { supabaseAdmin } from '../config/supabase.js'
import { ApiError } from '../lib/ApiError.js'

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
  psi_raw: unknown

  performance_score_desktop: number | null
  seo_score_desktop: number | null
  accessibility_score_desktop: number | null
  best_practices_score_desktop: number | null
  lcp_ms_desktop: number | null
  tbt_ms_desktop: number | null
  cls_desktop: number | null
  fcp_ms_desktop: number | null
  speed_index_ms_desktop: number | null
  psi_raw_desktop: unknown

  screenshot_data_url: string | null
  screenshot_data_url_desktop: string | null

  security_raw: unknown
  error_message: string | null
  requested_at: string
  completed_at: string | null
}

export interface Finding {
  id: string
  report_id: string
  category: string
  audit_id: string
  title: string
  description: string | null
  severity: string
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
  estimated_effort: string | null
}

export async function createReport(userId: string, siteId: string, url: string): Promise<Report> {
  const { data, error } = await supabaseAdmin
    .from('reports')
    .insert({ user_id: userId, site_id: siteId, url, status: 'queued' })
    .select('*')
    .single<Report>()

  if (error || !data) {
    console.error('createReport failed:', error)
    throw new ApiError(500, 'Failed to create report', 'report_create_failed')
  }
  return data
}

export async function updateReport(reportId: string, patch: Partial<Report>): Promise<void> {
  const { error } = await supabaseAdmin.from('reports').update(patch).eq('id', reportId)
  if (error) {
    console.error('updateReport failed:', error)
    throw new ApiError(500, 'Failed to update report', 'report_update_failed')
  }
}

export async function insertFindings(
  reportId: string,
  findings: Array<Omit<Finding, 'id' | 'report_id'>>,
): Promise<Finding[]> {
  if (findings.length === 0) return []

  const { data, error } = await supabaseAdmin
    .from('report_findings')
    .insert(findings.map((f) => ({ ...f, report_id: reportId })))
    .select('*')

  if (error) {
    console.error('insertFindings failed:', error)
    throw new ApiError(500, 'Failed to store findings', 'findings_insert_failed')
  }
  return (data ?? []) as Finding[]
}

export async function insertSuggestions(
  reportId: string,
  suggestions: Array<Omit<Suggestion, 'id' | 'report_id'>>,
): Promise<void> {
  if (suggestions.length === 0) return

  const { error } = await supabaseAdmin
    .from('report_suggestions')
    .insert(suggestions.map((s) => ({ ...s, report_id: reportId })))

  if (error) {
    console.error('insertSuggestions failed:', error)
    throw new ApiError(500, 'Failed to store suggestions', 'suggestions_insert_failed')
  }
}

// IMPORTANT: this uses the service-role client, which bypasses RLS — always
// filter by user_id explicitly so a caller can never fetch another user's report.
export async function getReportForUser(userId: string, reportId: string) {
  const { data: report, error } = await supabaseAdmin
    .from('reports')
    .select('*')
    .eq('id', reportId)
    .eq('user_id', userId)
    .maybeSingle<Report>()

  if (error) {
    console.error('getReportForUser failed:', error)
    throw new ApiError(500, 'Failed to load report', 'report_load_failed')
  }
  if (!report) {
    throw new ApiError(404, 'Report not found', 'report_not_found')
  }

  const [{ data: findings }, { data: suggestions }] = await Promise.all([
    supabaseAdmin.from('report_findings').select('*').eq('report_id', reportId).order('severity'),
    supabaseAdmin.from('report_suggestions').select('*').eq('report_id', reportId).order('priority'),
  ])

  return {
    report,
    findings: (findings ?? []) as Finding[],
    suggestions: (suggestions ?? []) as Suggestion[],
  }
}

export async function listReportsForUser(userId: string, limit = 20): Promise<Report[]> {
  const { data, error } = await supabaseAdmin
    .from('reports')
    .select('*')
    .eq('user_id', userId)
    .order('requested_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('listReportsForUser failed:', error)
    throw new ApiError(500, 'Failed to list reports', 'reports_list_failed')
  }
  return (data ?? []) as Report[]
}
