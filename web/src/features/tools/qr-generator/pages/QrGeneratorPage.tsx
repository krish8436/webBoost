import { useState } from 'react'
import QRCode from 'qrcode'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PremiumLock } from '@/components/premium/PremiumLock'
import { QrCanvasPreview } from '@/features/tools/qr-generator/components/QrCanvasPreview'
import { QrOptionsPanel } from '@/features/tools/qr-generator/components/QrOptionsPanel'
import { downloadBlob, downloadDataUrl } from '@/features/tools/qr-generator/lib/downloadFile'
import type { QrDownloadFormat, QrOptions } from '@/features/tools/qr-generator/types'

const DEFAULT_OPTIONS: QrOptions = {
  size: 256,
  errorCorrectionLevel: 'M',
  darkColor: '#000000',
  lightColor: '#ffffff',
}

export function QrGeneratorPage() {
  const [text, setText] = useState('')
  const [options, setOptions] = useState<QrOptions>(DEFAULT_OPTIONS)
  const [downloadFormat, setDownloadFormat] = useState<QrDownloadFormat>('png')
  const [isDownloading, setIsDownloading] = useState(false)

  const trimmedText = text.trim()

  async function handleDownload() {
    if (!trimmedText) return

    setIsDownloading(true)
    try {
      const renderOptions = {
        width: options.size,
        errorCorrectionLevel: options.errorCorrectionLevel,
        margin: 2,
        color: { dark: options.darkColor, light: options.lightColor },
      }

      if (downloadFormat === 'png') {
        const dataUrl = await QRCode.toDataURL(trimmedText, renderOptions)
        downloadDataUrl(dataUrl, 'qrcode.png')
      } else {
        const svgString = await QRCode.toString(trimmedText, { ...renderOptions, type: 'svg' })
        downloadBlob(new Blob([svgString], { type: 'image/svg+xml' }), 'qrcode.svg')
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to generate QR code')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>QR Code Generator</CardTitle>
          <CardDescription>
            Enter any text or URL, customize the look, and download a QR code image — generated entirely in your
            browser.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
        <PremiumLock requiredPlan="pro" featureName="QR Generator" className="space-y-6">
          <div className="space-y-1.5">
            <Label htmlFor="qr-text">Text or URL</Label>
            <Input
              id="qr-text"
              placeholder="https://example.com"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </div>

          <QrCanvasPreview text={text} options={options} />

          <QrOptionsPanel options={options} onChange={setOptions} />

          <div className="space-y-1.5">
            <Label>Download format</Label>
            <Tabs value={downloadFormat} onValueChange={(value) => setDownloadFormat(value as QrDownloadFormat)}>
              <TabsList>
                <TabsTrigger value="png">PNG</TabsTrigger>
                <TabsTrigger value="svg">SVG</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <Button type="button" onClick={handleDownload} disabled={!trimmedText || isDownloading}>
            {isDownloading ? 'Generating…' : `Download ${downloadFormat.toUpperCase()}`}
          </Button>
        </PremiumLock>
        </CardContent>
      </Card>
    </div>
  )
}
