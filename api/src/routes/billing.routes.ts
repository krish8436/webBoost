import { Router } from 'express'
import { requireAuth } from '../middleware/auth.middleware.js'
import { switchPlanHandler } from '../controllers/billing.controller.js'

export const billingRouter = Router()

billingRouter.post('/billing/switch-plan', requireAuth, switchPlanHandler)
