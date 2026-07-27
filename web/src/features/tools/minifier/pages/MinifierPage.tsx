import { useState } from 'react'
import { Copy, Download, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { minifyCode, type MinifyLanguage } from '@/features/tools/minifier/lib/minify'
import { formatBytes } from '@/features/tools/minifier/lib/formatBytes'

const LANGUAGE_LABELS: Record<MinifyLanguage, string> = {
  css: 'CSS',
  js: 'JavaScript',
  html: 'HTML',
}

const LANGUAGE_EXTENSIONS: Record<MinifyLanguage, string> = {
  css: 'css',
  js: 'js',
  html: 'html',
}

function byteSize(text: string): number {
  return new TextEncoder().encode(text).length
}

export function MinifierPage() {
  const [language, setLanguage] = useState<MinifyLanguage>('css')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState<string | null>(null)
  const [isMinifying, setIsMinifying] = useState(false)

  const originalSize = byteSize(input)
  const minifiedSize = output !== null ? byteSize(output) : null
  const savedPercent =
    minifiedSize !== null && originalSize > 0
      ? Math.max(0, Math.round((1 - minifiedSize / originalSize) * 100))
      : null

  function handleLanguageChange(value: string) {
    setLanguage(value as MinifyLanguage)
    setOutput(null)
  }

  function handleInputChange(value: string) {
    setInput(value)
    setOutput(null)
  }

  async function handleMinify() {
    if (!input.trim()) return
    setIsMinifying(true)
    setOutput(null)
    try {
      const result = await minifyCode(language, input)
      setOutput(result)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to minify code')
    } finally {
      setIsMinifying(false)
    }
  }

  async function handleCopy() {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      toast.success('Copied to clipboard')
    } catch {
      toast.error('Failed to copy to clipboard')
    }
  }

  function handleDownload() {
    if (!output) return
    const blob = new Blob([output], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `minified.${LANGUAGE_EXTENSIONS[language]}`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Card>
        <CardHeader>
          <CardTitle>CSS / JS / HTML Minifier</CardTitle>
          <CardDescription>
            Paste your code, pick a language, and minify it entirely in your browser — nothing is uploaded.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
        <div className="space-y-6">
          <Tabs value={language} onValueChange={handleLanguageChange}>
            <TabsList>
              <TabsTrigger value="css">CSS</TabsTrigger>
              <TabsTrigger value="js">JavaScript</TabsTrigger>
              <TabsTrigger value="html">HTML</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="minifier-input">
              Input {LANGUAGE_LABELS[language]}
            </label>
            <Textarea
              id="minifier-input"
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={`Paste your ${LANGUAGE_LABELS[language]} here...`}
              className="min-h-[240px] font-mono text-sm"
              spellCheck={false}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" onClick={handleMinify} disabled={isMinifying || !input.trim()}>
              {isMinifying ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Minifying...
                </>
              ) : (
                'Minify'
              )}
            </Button>

            {savedPercent !== null && minifiedSize !== null && (
              <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                {formatBytes(originalSize)} <span className="mx-1">→</span> {formatBytes(minifiedSize)}
                {' · '}
                {savedPercent > 0 ? `${savedPercent}% smaller` : 'Already minified'}
              </Badge>
            )}
          </div>

          {output !== null && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium" htmlFor="minifier-output">
                  Minified output
                </label>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="h-4 w-4" /> Copy
                  </Button>
                  <Button type="button" variant="outline" size="sm" onClick={handleDownload}>
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </div>
              </div>
              <Textarea id="minifier-output" value={output} readOnly className="min-h-[240px] font-mono text-sm" />
            </div>
          )}
        </div>
        </CardContent>
      </Card>
    </div>
  )
}
