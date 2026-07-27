import { apiClient } from '@/lib/api/apiClient'
import type { OptimizeImageOptions, OptimizeImageResult } from '@/features/tools/image-optimizer/types'

export async function optimizeImage(file: File, options: OptimizeImageOptions): Promise<OptimizeImageResult> {
  const formData = new FormData()
  formData.append('image', file)
  if (options.format) formData.append('format', options.format)
  if (options.quality != null) formData.append('quality', String(options.quality))
  if (options.width != null) formData.append('width', String(options.width))
  if (options.height != null) formData.append('height', String(options.height))

  const { blob, headers } = await apiClient.postFormForBlob('/image-optimizer', formData)

  return {
    blob,
    originalSize: Number(headers.get('X-Original-Size') ?? file.size),
    optimizedSize: Number(headers.get('X-Optimized-Size') ?? blob.size),
    format: (headers.get('X-Output-Format') ?? options.format ?? 'jpeg') as OptimizeImageResult['format'],
  }
}
