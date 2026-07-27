import { useState } from 'react'
import { Copy, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { buildRobotsTxt, parseLines } from '@/features/tools/sitemap-generator/lib/robots'

export function RobotsTab() {
  const [userAgent, setUserAgent] = useState('*')
  const [disallow, setDisallow] = useState('')
  const [allow, setAllow] = useState('')
  const [sitemapUrl, setSitemapUrl] = useState('')
  const [robotsTxt, setRobotsTxt] = useState('')

  function handleGenerate() {
    const generated = buildRobotsTxt({
      userAgent,
      disallow: parseLines(disallow),
      allow: parseLines(allow),
      sitemapUrl: sitemapUrl.trim() || undefined,
    })
    setRobotsTxt(generated)
    toast.success('robots.txt generated')
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(robotsTxt)
    toast.success('Copied to clipboard')
  }

  function handleDownload() {
    const blob = new Blob([robotsTxt], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'robots.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <Label htmlFor="user-agent">User-agent</Label>
        <Input
          id="user-agent"
          value={userAgent}
          onChange={(event) => setUserAgent(event.target.value)}
          placeholder="*"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="disallow-paths">Disallow paths</Label>
          <Textarea
            id="disallow-paths"
            value={disallow}
            onChange={(event) => setDisallow(event.target.value)}
            placeholder={'/admin\n/private'}
            className="min-h-[140px] font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground">One path per line.</p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="allow-paths">Allow paths</Label>
          <Textarea
            id="allow-paths"
            value={allow}
            onChange={(event) => setAllow(event.target.value)}
            placeholder={'/public'}
            className="min-h-[140px] font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground">One path per line.</p>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="sitemap-url">Sitemap URL (optional)</Label>
        <Input
          id="sitemap-url"
          value={sitemapUrl}
          onChange={(event) => setSitemapUrl(event.target.value)}
          placeholder="https://example.com/sitemap.xml"
        />
      </div>

      <Button type="button" onClick={handleGenerate}>
        Generate robots.txt
      </Button>

      <div className="space-y-1.5">
        <Label htmlFor="robots-output">robots.txt</Label>
        <Textarea
          id="robots-output"
          value={robotsTxt}
          readOnly
          placeholder="Your generated robots.txt will appear here"
          className="min-h-[200px] font-mono text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="outline" onClick={handleCopy} disabled={!robotsTxt}>
          <Copy className="h-4 w-4" /> Copy
        </Button>
        <Button type="button" variant="outline" onClick={handleDownload} disabled={!robotsTxt}>
          <Download className="h-4 w-4" /> Download
        </Button>
      </div>
    </div>
  )
}
