import { useState } from 'react'
import { Copy, Download, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { useSitemapEntries } from '@/features/tools/sitemap-generator/hooks/useSitemapEntries'
import { SitemapUrlRow } from '@/features/tools/sitemap-generator/components/SitemapUrlRow'
import { buildSitemapXml } from '@/features/tools/sitemap-generator/lib/xml'

export function SitemapTab() {
  const { entries, addEntry, removeEntry, updateEntry } = useSitemapEntries()
  const [xml, setXml] = useState('')

  function handleGenerate() {
    if (entries.length === 0 || entries.some((entry) => !entry.loc.trim())) {
      toast.error('Every URL row needs a non-empty URL before generating the sitemap')
      return
    }

    const generated = buildSitemapXml(
      entries.map((entry) => ({
        loc: entry.loc.trim(),
        lastmod: entry.lastmod || undefined,
        changefreq: entry.changefreq || undefined,
        priority: entry.priority || undefined,
      })),
    )
    setXml(generated)
    toast.success('sitemap.xml generated')
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(xml)
    toast.success('Copied to clipboard')
  }

  function handleDownload() {
    const blob = new Blob([xml], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'sitemap.xml'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>URLs</Label>
        <div className="space-y-2">
          {entries.map((entry) => (
            <SitemapUrlRow key={entry.id} entry={entry} onChange={updateEntry} onRemove={removeEntry} />
          ))}
        </div>
        <Button type="button" variant="outline" size="sm" onClick={addEntry}>
          <Plus className="h-4 w-4" /> Add URL
        </Button>
      </div>

      <Button type="button" onClick={handleGenerate}>
        Generate sitemap.xml
      </Button>

      <div className="space-y-1.5">
        <Label htmlFor="sitemap-output">sitemap.xml</Label>
        <Textarea
          id="sitemap-output"
          value={xml}
          readOnly
          placeholder="Your generated sitemap.xml will appear here"
          className="min-h-[280px] font-mono text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="outline" onClick={handleCopy} disabled={!xml}>
          <Copy className="h-4 w-4" /> Copy
        </Button>
        <Button type="button" variant="outline" onClick={handleDownload} disabled={!xml}>
          <Download className="h-4 w-4" /> Download
        </Button>
      </div>
    </div>
  )
}
