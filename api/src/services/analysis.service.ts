import { runPageSpeedAnalysis, type PsiResult } from './pagespeed.service.js'
import { checkSecurityHeaders } from './securityHeaders.service.js'
import { generateSuggestions, type FindingInput } from './claude.service.js'
import { updateReport, insertFindings, insertSuggestions, type Finding } from '../repositories/reports.repo.js'

const PSI_CATEGORY_TO_COLUMN: Record<string, string> = {
  performance: 'performance_score',
  seo: 'seo_score',
  accessibility: 'accessibility_score',
  'best-practices': 'best_practices_score',
}

function scoreToSeverity(score: number): 'high' | 'medium' {
  return score < 0.5 ? 'high' : 'medium'
}

function findingsFromPsi(psi: PsiResult, strategy: 'mobile' | 'desktop'): Array<Omit<Finding, 'id' | 'report_id'>> {
  const findings: Array<Omit<Finding, 'id' | 'report_id'>> = []

  for (const [categoryId, category] of Object.entries(psi.categories)) {
    if (!(categoryId in PSI_CATEGORY_TO_COLUMN)) continue

    for (const ref of category.auditRefs) {
      const audit = psi.audits[ref.id]
      if (!audit || audit.score === null || audit.score >= 0.9) continue
      if (audit.scoreDisplayMode !== 'binary' && audit.scoreDisplayMode !== 'numeric') continue

      findings.push({
        category: categoryId,
        audit_id: audit.id,
        title: audit.title,
        description: audit.description ?? null,
        severity: scoreToSeverity(audit.score),
        details: {
          displayValue: audit.displayValue ?? null,
          score: audit.score,
          savingsMs: audit.details?.overallSavingsMs ?? null,
          savingsBytes: audit.details?.overallSavingsBytes ?? null,
          warnings: audit.warnings && audit.warnings.length > 0 ? audit.warnings : null,
        },
        strategy,
      })
    }
  }

  return findings
}

function findingsFromSecurity(security: Awaited<ReturnType<typeof checkSecurityHeaders>>): Array<Omit<Finding, 'id' | 'report_id'>> {
  return security.checks
    .filter((check) => !check.passed)
    .map((check) => ({
      category: 'security',
      audit_id: check.id,
      title: check.title,
      description: check.description,
      severity: check.severity,
      details: null,
      strategy: null,
    }))
}

function scoresFromPsi(psi: PsiResult, suffix: '' | '_desktop'): Record<string, number | null> {
  const scores: Record<string, number | null> = {}
  for (const [categoryId, column] of Object.entries(PSI_CATEGORY_TO_COLUMN)) {
    const score = psi.categories[categoryId]?.score
    scores[`${column}${suffix}`] = score != null ? Math.round(score * 100) : null
  }
  return scores
}

export async function runAnalysis(reportId: string, url: string): Promise<void> {
  try {
    await updateReport(reportId, { status: 'running' })

    const [psiMobile, psiDesktop, security] = await Promise.all([
      runPageSpeedAnalysis(url, 'mobile'),
      runPageSpeedAnalysis(url, 'desktop'),
      checkSecurityHeaders(url),
    ])

    const allFindings = [
      ...findingsFromPsi(psiMobile, 'mobile'),
      ...findingsFromPsi(psiDesktop, 'desktop'),
      ...findingsFromSecurity(security),
    ]
    const savedFindings = await insertFindings(reportId, allFindings)

    await updateReport(reportId, {
      status: 'completed',
      ...scoresFromPsi(psiMobile, ''),
      ...scoresFromPsi(psiDesktop, '_desktop'),
      security_score: security.score,
      lcp_ms: psiMobile.metrics.lcpMs,
      tbt_ms: psiMobile.metrics.tbtMs,
      cls: psiMobile.metrics.cls,
      fcp_ms: psiMobile.metrics.fcpMs,
      speed_index_ms: psiMobile.metrics.speedIndexMs,
      psi_raw: psiMobile.raw,
      screenshot_data_url: psiMobile.screenshotDataUrl,
      lcp_ms_desktop: psiDesktop.metrics.lcpMs,
      tbt_ms_desktop: psiDesktop.metrics.tbtMs,
      cls_desktop: psiDesktop.metrics.cls,
      fcp_ms_desktop: psiDesktop.metrics.fcpMs,
      speed_index_ms_desktop: psiDesktop.metrics.speedIndexMs,
      psi_raw_desktop: psiDesktop.raw,
      screenshot_data_url_desktop: psiDesktop.screenshotDataUrl,
      security_raw: security.raw,
      completed_at: new Date().toISOString(),
    })

    if (savedFindings.length > 0) {
      try {
        const findingInputs: FindingInput[] = savedFindings.map((f) => ({
          id: f.id,
          category: f.category,
          title: f.title,
          description: f.description ?? undefined,
          severity: f.severity,
        }))
        const suggestions = await generateSuggestions(findingInputs)
        await insertSuggestions(
          reportId,
          suggestions.map((s) => ({
            finding_id: s.findingId,
            priority: s.priority,
            plain_english: s.plainEnglish,
            suggested_fix: s.suggestedFix,
            estimated_effort: s.estimatedEffort,
          })),
        )
      } catch (aiError) {
        // AI suggestions are a nice-to-have on top of the scores/findings we
        // already persisted — never fail the whole report just because the
        // suggestion step (e.g. missing ANTHROPIC_API_KEY) didn't work.
        console.error('Failed to generate AI suggestions for report', reportId, aiError)
      }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error running analysis'
    await updateReport(reportId, { status: 'failed', error_message: message, completed_at: new Date().toISOString() })
  }
}
