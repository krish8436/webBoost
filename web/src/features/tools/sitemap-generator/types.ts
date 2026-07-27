export type ChangeFreq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'

export interface SitemapUrlEntry {
  id: string
  loc: string
  lastmod: string
  changefreq: ChangeFreq | ''
  priority: string
}
