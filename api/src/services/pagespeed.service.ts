import { env } from '../config/env.js'
import { ApiError } from '../lib/ApiError.js'

const PSI_ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed'
const CATEGORIES = ['performance', 'seo', 'accessibility', 'best-practices'] as const

export interface PsiAudit {
  id: string
  title: string
  description?: string
  score: number | null
  scoreDisplayMode: string
  numericValue?: number
  displayValue?: string
  warnings?: string[]
  details?: {
    overallSavingsMs?: number
    overallSavingsBytes?: number
    data?: string
  }
}

export interface PsiCategory {
  id: string
  title: string
  score: number | null
  auditRefs: { id: string; weight: number }[]
}

export interface PsiResult {
  categories: Record<string, PsiCategory>
  audits: Record<string, PsiAudit>
  metrics: {
    lcpMs: number | null
    tbtMs: number | null
    cls: number | null
    fcpMs: number | null
    speedIndexMs: number | null
  }
  screenshotDataUrl: string | null
  raw: unknown
}

export type PsiStrategy = 'mobile' | 'desktop'

export async function runPageSpeedAnalysis(url: string, strategy: PsiStrategy = 'mobile'): Promise<PsiResult> {
  if (!env.GOOGLE_PAGESPEED_API_KEY) {
    throw new ApiError(503, 'Website analyzer is not configured (missing GOOGLE_PAGESPEED_API_KEY)', 'analyzer_not_configured')
  }

  const params = new URLSearchParams({ url, key: env.GOOGLE_PAGESPEED_API_KEY, strategy })
  for (const category of CATEGORIES) params.append('category', category)

  const response = await fetch(`${PSI_ENDPOINT}?${params.toString()}`)

  if (!response.ok) {
    const body = await response.text()
    throw new ApiError(502, `PageSpeed Insights request failed: ${response.status} ${body.slice(0, 300)}`, 'psi_request_failed')
  }

  const json = (await response.json()) as {
    lighthouseResult?: {
      categories: Record<string, PsiCategory>
      audits: Record<string, PsiAudit>
    }
  }

  const lighthouseResult = json.lighthouseResult
  if (!lighthouseResult) {
    throw new ApiError(502, 'PageSpeed Insights returned no Lighthouse result — is the URL reachable?', 'psi_no_result')
  }

  const audits = lighthouseResult.audits

  return {
    categories: lighthouseResult.categories,
    audits,
    metrics: {
      lcpMs: audits['largest-contentful-paint']?.numericValue ?? null,
      tbtMs: audits['total-blocking-time']?.numericValue ?? null,
      cls: audits['cumulative-layout-shift']?.numericValue ?? null,
      fcpMs: audits['first-contentful-paint']?.numericValue ?? null,
      speedIndexMs: audits['speed-index']?.numericValue ?? null,
    },
    screenshotDataUrl: audits['final-screenshot']?.details?.data ?? null,
    raw: json,
  }
}
