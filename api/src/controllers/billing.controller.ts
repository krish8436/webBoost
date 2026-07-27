import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { ApiError } from '../lib/ApiError.js'
import { setPlanTier } from '../repositories/billing.repo.js'

// No payment gateway is wired up yet — this directly sets the caller's own
// plan_tier so the Pro-gated tools can be tested/demoed. Swap this out for a
// real payment confirmation (Razorpay/Stripe/etc.) once billing is ready.
const switchPlanSchema = z.object({
  plan: z.enum(['free', 'pro', 'business']),
})

export async function switchPlanHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = switchPlanSchema.safeParse(req.body)
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? 'Invalid request', 'validation_error')
    }

    const userId = req.user!.id
    await setPlanTier(userId, parsed.data.plan)
    res.json({ planTier: parsed.data.plan })
  } catch (err) {
    next(err)
  }
}
