import type { PlanTier } from '../types/profile.js'

const PLAN_RANK: Record<PlanTier, number> = { free: 0, pro: 1, business: 2 }

export function hasPlanAccess(current: PlanTier | null | undefined, required: PlanTier): boolean {
  const currentRank = current ? PLAN_RANK[current] : 0
  return currentRank >= PLAN_RANK[required]
}
