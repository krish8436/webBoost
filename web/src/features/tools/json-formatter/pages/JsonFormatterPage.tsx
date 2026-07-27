import { useState } from 'react'
import { Copy, Download } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import {
  INDENT_OPTIONS,
  formatJson,
  minifyJson,
  type IndentOption,
} from '@/features/tools/json-formatter/lib/jsonFormatter'

export function JsonFormatterPage() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [indent, setIndent] = useState<IndentOption>('2')
  const [error, setError] = useState('')

  function handleInputChange(value: string) {
    setInput(value)
    if (error) setError('')
  }

  function handleFormat() {
    try {
      setOutput(formatJson(input, indent))
      setError('')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid JSON'
      setError(message)
      toast.error(message)
    }
  }

  function handleMinify() {
    try {
      setOutput(minifyJson(input))
      setError('')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid JSON'
      setError(message)
      toast.error(message)
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(output)
    toast.success('Copied to clipboard')
  }

  function handleDownload() {
    const blob = new Blob([output], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'formatted.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Card>
        <CardHeader>
          <CardTitle>JSON Formatter & Validator</CardTitle>
          <CardDescription>
            Paste raw JSON below, then format (beautify) or minify it — everything runs locally in your browser.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
        <div className="space-y-6">
          <div className="space-y-1.5">
            <Label htmlFor="json-input">Input</Label>
            <Textarea
              id="json-input"
              value={input}
              onChange={(event) => handleInputChange(event.target.value)}
              placeholder={'{\n  "hello": "world"\n}'}
              className="min-h-[300px] font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">{input.length} characters</p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="indent-size">Indent size</Label>
              <Select value={indent} onValueChange={(value) => setIndent(value as IndentOption)}>
                <SelectTrigger id="indent-size" className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {INDENT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button type="button" onClick={handleFormat} disabled={!input.trim()}>
              Format
            </Button>
            <Button type="button" variant="outline" onClick={handleMinify} disabled={!input.trim()}>
              Minify
            </Button>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="json-output">Output</Label>
            <Textarea
              id="json-output"
              value={output}
              readOnly
              placeholder="Formatted or minified JSON will appear here"
              className="min-h-[300px] font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">{output.length} characters</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" variant="outline" onClick={handleCopy} disabled={!output}>
              <Copy className="h-4 w-4" /> Copy
            </Button>
            <Button type="button" variant="outline" onClick={handleDownload} disabled={!output}>
              <Download className="h-4 w-4" /> Download
            </Button>
          </div>
        </div>
        </CardContent>
      </Card>
    </div>
  )
}
