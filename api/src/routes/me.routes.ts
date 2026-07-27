import { Router } from 'express'
import { requireAuth } from '../middleware/auth.middleware.js'

export const meRouter = Router()

meRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user, profile: req.profile })
})
