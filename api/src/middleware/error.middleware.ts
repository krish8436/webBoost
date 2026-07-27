import type { NextFunction, Request, Response } from 'express'
import { ApiError } from '../lib/ApiError.js'

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({ error: { message: `Cannot ${req.method} ${req.path}`, code: 'not_found' } })
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ApiError) {
    res.status(err.status).json({ error: { message: err.message, code: err.code } })
    return
  }

  console.error(err)
  res.status(500).json({ error: { message: 'Internal server error', code: 'internal_error' } })
}
