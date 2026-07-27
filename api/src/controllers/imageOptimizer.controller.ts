import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { ApiError } from '../lib/ApiError.js'
import { optimizeImage, OUTPUT_FORMATS } from '../services/imageOptimizer.service.js'

const optimizeOptionsSchema = z.object({
  format: z.enum(OUTPUT_FORMATS).optional(),
  quality: z.coerce.number().int().min(1).max(100).optional(),
  width: z.coerce.number().int().positive().max(10_000).optional(),
  height: z.coerce.number().int().positive().max(10_000).optional(),
})

export async function optimizeImageHandler(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      throw new ApiError(400, 'No image file provided', 'missing_file')
    }

    const parsed = optimizeOptionsSchema.safeParse(req.body)
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? 'Invalid options', 'validation_error')
    }

    const result = await optimizeImage(req.file.buffer, parsed.data)

    res.set({
      'Content-Type': `image/${result.format}`,
      'X-Original-Size': String(result.originalSize),
      'X-Optimized-Size': String(result.optimizedSize),
      'X-Output-Format': result.format,
      'Access-Control-Expose-Headers': 'X-Original-Size, X-Optimized-Size, X-Output-Format',
    })
    res.status(200).send(result.buffer)
  } catch (err) {
    next(err)
  }
}
