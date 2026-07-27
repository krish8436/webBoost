export interface SecurityCheck {
  id: string
  title: string
  description: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  passed: boolean
}

export interface SecurityHeadersResult {
  score: number
  checks: SecurityCheck[]
  raw: { finalUrl: string; headers: Record<string, string> }
}

function parseHstsMaxAge(value: string | null): number {
  if (!value) return 0
  const match = /max-age=(\d+)/i.exec(value)
  return match ? Number(match[1]) : 0
}

async function fetchHeaders(url: string): Promise<Response> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)
  try {
    return await fetch(url, { method: 'GET', redirect: 'follow', signal: controller.signal })
  } finally {
    clearTimeout(timeout)
  }
}

export async function checkSecurityHeaders(url: string): Promise<SecurityHeadersResult> {
  const response = await fetchHeaders(url)
  const headers = response.headers
  const finalUrl = response.url || url

  const checks: SecurityCheck[] = [
    {
      id: 'https',
      title: 'Serves over HTTPS',
      description: 'The site should redirect to and be served entirely over HTTPS.',
      severity: 'critical',
      passed: finalUrl.startsWith('https://'),
    },
    {
      id: 'hsts',
      title: 'Strict-Transport-Security header',
      description: 'HSTS with a max-age of at least 180 days forces browsers to use HTTPS.',
      severity: 'high',
      passed: parseHstsMaxAge(headers.get('strict-transport-security')) >= 15_552_000,
    },
    {
      id: 'content-security-policy',
      title: 'Content-Security-Policy header',
      description: 'A CSP header mitigates cross-site scripting and data injection attacks.',
      severity: 'medium',
      passed: headers.has('content-security-policy'),
    },
    {
      id: 'x-content-type-options',
      title: 'X-Content-Type-Options: nosniff',
      description: 'Prevents browsers from MIME-sniffing a response away from its declared type.',
      severity: 'low',
      passed: headers.get('x-content-type-options')?.toLowerCase() === 'nosniff',
    },
    {
      id: 'frame-protection',
      title: 'Clickjacking protection',
      description: 'X-Frame-Options or a CSP frame-ancestors directive prevents clickjacking.',
      severity: 'medium',
      passed: headers.has('x-frame-options') || (headers.get('content-security-policy')?.includes('frame-ancestors') ?? false),
    },
    {
      id: 'referrer-policy',
      title: 'Referrer-Policy header',
      description: 'Controls how much referrer information is leaked to other sites.',
      severity: 'low',
      passed: headers.has('referrer-policy'),
    },
    {
      id: 'permissions-policy',
      title: 'Permissions-Policy header',
      description: 'Restricts which browser features (camera, geolocation, etc.) the page can use.',
      severity: 'low',
      passed: headers.has('permissions-policy'),
    },
  ]

  const weight: Record<SecurityCheck['severity'], number> = { critical: 4, high: 3, medium: 2, low: 1 }
  const totalWeight = checks.reduce((sum, check) => sum + weight[check.severity], 0)
  const passedWeight = checks.filter((check) => check.passed).reduce((sum, check) => sum + weight[check.severity], 0)
  const score = Math.round((passedWeight / totalWeight) * 100)

  return {
    score,
    checks,
    raw: { finalUrl, headers: Object.fromEntries(headers.entries()) },
  }
}
