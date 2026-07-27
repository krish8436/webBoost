import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'
import { toast } from 'sonner'
import type { QrOptions } from '@/features/tools/qr-generator/types'

interface QrCanvasPreviewProps {
  text: string
  options: QrOptions
}

export function QrCanvasPreview({ text, options }: QrCanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const trimmedText = text.trim()

  useEffect(() => {
    if (!trimmedText) return
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false

    QRCode.toCanvas(canvas, trimmedText, {
      width: options.size,
      errorCorrectionLevel: options.errorCorrectionLevel,
      margin: 2,
      color: { dark: options.darkColor, light: options.lightColor },
    }).catch((error: unknown) => {
      if (cancelled) return
      toast.error(error instanceof Error ? error.message : 'Failed to generate QR code')
    })

    return () => {
      cancelled = true
    }
  }, [trimmedText, options.size, options.errorCorrectionLevel, options.darkColor, options.lightColor])

  if (!trimmedText) {
    return (
      <div className="mx-auto flex aspect-square w-full max-w-64 items-center justify-center rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
        Enter text to generate a QR code
      </div>
    )
  }

  return (
    <div className="flex justify-center">
      <canvas ref={canvasRef} className="max-w-full rounded-md border" />
    </div>
  )
}
