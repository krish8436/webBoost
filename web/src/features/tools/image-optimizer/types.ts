export const OUTPUT_FORMATS = ['jpeg', 'png', 'webp', 'avif'] as const
export type OutputFormat = (typeof OUTPUT_FORMATS)[number]

export interface OptimizeImageOptions {
  format?: OutputFormat
  quality?: number
  width?: number
  height?: number
}

export interface OptimizeImageResult {
  blob: Blob
  originalSize: number
  optimizedSize: number
  format: OutputFormat
}

export type QueueItemStatus = 'idle' | 'pending' | 'done' | 'error'

export interface QueueItem {
  id: string
  file: File
  previewUrl: string
  status: QueueItemStatus
  result?: OptimizeImageResult
  resultUrl?: string
  error?: string
}
