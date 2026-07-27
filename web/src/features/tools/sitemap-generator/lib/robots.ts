export interface RobotsTxtInput {
  userAgent: string
  disallow: string[]
  allow: string[]
  sitemapUrl?: string
}

/** Splits a textarea's raw content into trimmed, non-empty lines. */
export function parseLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
}

/** Builds a standard robots.txt document from user-configured rules. */
export function buildRobotsTxt({ userAgent, disallow, allow, sitemapUrl }: RobotsTxtInput): string {
  const lines: string[] = [`User-agent: ${userAgent.trim() || '*'}`]

  for (const path of disallow) lines.push(`Disallow: ${path}`)
  for (const path of allow) lines.push(`Allow: ${path}`)

  if (sitemapUrl) {
    lines.push('')
    lines.push(`Sitemap: ${sitemapUrl}`)
  }

  return lines.join('\n')
}
