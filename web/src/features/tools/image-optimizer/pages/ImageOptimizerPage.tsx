import { useState } from 'react'
import JSZip from 'jszip'
import { Archive, Loader2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { ImageDropzone } from '@/features/tools/image-optimizer/components/ImageDropzone'
import { ImageQueueItem } from '@/features/tools/image-optimizer/components/ImageQueueItem'
import { OptimizeOptionsForm } from '@/features/tools/image-optimizer/components/OptimizeOptionsForm'
import { useImageOptimizerQueue } from '@/features/tools/image-optimizer/hooks/useImageOptimizerQueue'
import type { OutputFormat, QueueItem } from '@/features/tools/image-optimizer/types'

function outputFileName(item: QueueItem): string {
  const baseName = item.file.name.replace(/\.[^./]+$/, '')
  return `${baseName}-optimized.${item.result?.format ?? 'jpg'}`
}

export function ImageOptimizerPage() {
  const { items, addFiles, removeItem, reset, optimizeAll } = useImageOptimizerQueue()
  const [format, setFormat] = useState<OutputFormat>('jpeg')
  const [quality, setQuality] = useState(80)
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [isZipping, setIsZipping] = useState(false)

  const doneItems = items.filter((item) => item.status === 'done')

  function handleSelectFiles(files: File[]) {
    const images = files.filter((file) => file.type.startsWith('image/'))
    if (images.length !== files.length) {
      toast.error('Only image files are supported — the rest were skipped')
    }
    if (images.length) addFiles(images)
  }

  async function handleOptimize() {
    setIsOptimizing(true)
    try {
      await optimizeAll({
        format,
        quality,
        width: width ? Number(width) : undefined,
        height: height ? Number(height) : undefined,
      })
    } finally {
      setIsOptimizing(false)
    }
  }

  function handleDownloadOne(item: QueueItem) {
    if (!item.resultUrl) return
    const link = document.createElement('a')
    link.href = item.resultUrl
    link.download = outputFileName(item)
    link.click()
  }

  async function handleDownloadZip() {
    setIsZipping(true)
    try {
      const zip = new JSZip()
      for (const item of doneItems) {
        if (!item.result) continue
        zip.file(outputFileName(item), item.result.blob)
      }
      const zipBlob = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(zipBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'optimized-images.zip'
      link.click()
      URL.revokeObjectURL(url)
    } finally {
      setIsZipping(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Image Optimizer</CardTitle>
          <CardDescription>
            Upload one or more images, choose a format and quality, then download the optimized results — powered by
            Sharp.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
        <div className="space-y-6">
          <ImageDropzone onSelectFiles={handleSelectFiles} />

          {items.length > 0 && (
            <div className="space-y-2">
              {items.map((item) => (
                <ImageQueueItem key={item.id} item={item} onRemove={removeItem} onDownload={handleDownloadOne} />
              ))}
            </div>
          )}

          {items.length > 0 && (
            <OptimizeOptionsForm
              format={format}
              onFormatChange={setFormat}
              quality={quality}
              onQualityChange={setQuality}
              width={width}
              onWidthChange={setWidth}
              height={height}
              onHeightChange={setHeight}
              disabled={isOptimizing}
            />
          )}

          {items.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" onClick={handleOptimize} disabled={isOptimizing}>
                {isOptimizing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Optimizing...
                  </>
                ) : (
                  `Optimize ${items.length} image${items.length > 1 ? 's' : ''}`
                )}
              </Button>

              {doneItems.length > 1 && (
                <Button type="button" variant="outline" onClick={handleDownloadZip} disabled={isZipping}>
                  {isZipping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Archive className="h-4 w-4" />}
                  Download all as ZIP
                </Button>
              )}

              <Button type="button" variant="ghost" onClick={reset} disabled={isOptimizing}>
                Clear all
              </Button>
            </div>
          )}
        </div>
        </CardContent>
      </Card>
    </div>
  )
}
