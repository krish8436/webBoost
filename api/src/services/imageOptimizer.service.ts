import sharp from 'sharp'
import { ApiError } from '../lib/ApiError.js'

export const OUTPUT_FORMATS = ['jpeg', 'png', 'webp', 'avif'] as const
export type OutputFormat = (typeof OUTPUT_FORMATS)[number]

export interface OptimizeImageOptions {
  format?: OutputFormat
  quality?: number
  width?: number
  height?: number
}

export interface OptimizeImageResult {
  buffer: Buffer
  format: OutputFormat
  originalSize: number
  optimizedSize: number
}

export async function optimizeImage(input: Buffer, options: OptimizeImageOptions): Promise<OptimizeImageResult> {
  const source = sharp(input, { failOn: 'none' })
  const metadata = await source.metadata()
  if (!metadata.format) {
    throw new ApiError(400, 'Unrecognized or unsupported image file', 'invalid_image')
  }

  const format = options.format ?? (metadata.format === 'png' ? 'png' : 'jpeg')
  const quality = options.quality ?? 80

  let pipeline = source.rotate()

  if (options.width || options.height) {
    pipeline = pipeline.resize({
      width: options.width,
      height: options.height,
      fit: 'inside',
      withoutEnlargement: true,
    })
  }

  switch (format) {
    case 'jpeg':
      pipeline = pipeline.jpeg({ quality, mozjpeg: true })
      break
    case 'png':
      pipeline = pipeline.png({ quality, compressionLevel: 9 })
      break
    case 'webp':
      pipeline = pipeline.webp({ quality })
      break
    case 'avif':
      pipeline = pipeline.avif({ quality })
      break
  }

  const buffer = await pipeline.toBuffer()

  return {
    buffer,
    format,
    originalSize: input.length,
    optimizedSize: buffer.length,
  }
}
