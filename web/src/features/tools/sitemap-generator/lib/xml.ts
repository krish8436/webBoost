export interface SitemapUrlInput {
  loc: string
  lastmod?: string
  changefreq?: string
  priority?: string
}

/** Escapes XML special characters so arbitrary user input is safe inside element text. */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Builds a sitemap.xml document per the sitemaps.org protocol from a list of URL entries. */
export function buildSitemapXml(urls: SitemapUrlInput[]): string {
  const entries = urls
    .map((url) => {
      const lines = ['  <url>', `    <loc>${escapeXml(url.loc)}</loc>`]
      if (url.lastmod) lines.push(`    <lastmod>${escapeXml(url.lastmod)}</lastmod>`)
      if (url.changefreq) lines.push(`    <changefreq>${escapeXml(url.changefreq)}</changefreq>`)
      if (url.priority) lines.push(`    <priority>${escapeXml(url.priority)}</priority>`)
      lines.push('  </url>')
      return lines.join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`
}
