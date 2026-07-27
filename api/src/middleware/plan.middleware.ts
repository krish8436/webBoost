import type { NextFunction, Request, Response } from 'express'
import { ApiError } from '../lib/ApiError.js'
import { hasPlanAccess } from '../lib/plan.js'
import type { PlanTier } from '../types/profile.js'

export function requirePlan(required: PlanTier) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!hasPlanAccess(req.profile?.plan_tier, required)) {
      next(new ApiError(403, `This feature requires a ${required} plan or higher`, 'plan_required'))
      return
    }
    next()
  }
}
