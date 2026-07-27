import { Router } from 'express'
import multer, { MulterError } from 'multer'
import type { Request, Response, NextFunction } from 'express'
import { requireAuth } from '../middleware/auth.middleware.js'
import { requirePlan } from '../middleware/plan.middleware.js'
import { optimizeImageHandler } from '../controllers/imageOptimizer.controller.js'
import { ApiError } from '../lib/ApiError.js'

const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      cb(new ApiError(400, 'File must be an image', 'invalid_file_type'))
      return
    }
    cb(null, true)
  },
})

function handleUpload(req: Request, res: Response, next: NextFunction) {
  upload.single('image')(req, res, (err: unknown) => {
    if (!err) {
      next()
      return
    }
    if (err instanceof MulterError && err.code === 'LIMIT_FILE_SIZE') {
      next(new ApiError(400, 'Image exceeds the 15MB limit', 'file_too_large'))
      return
    }
    next(err)
  })
}

export const imageOptimizerRouter = Router()

// Scoped to this exact path — a bare `.use(requirePlan(...))` with no path
// would run for every request that reaches this router in the chain (not
// just /image-optimizer), incorrectly blocking unrelated routes registered
// after it for any non-pro user.
imageOptimizerRouter.use('/image-optimizer', requireAuth, requirePlan('pro'))
imageOptimizerRouter.post('/image-optimizer', handleUpload, optimizeImageHandler)
