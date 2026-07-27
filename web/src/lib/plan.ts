import type { PlanTier } from '@/types/auth.types'

const PLAN_RANK: Record<PlanTier, number> = {
  free: 0,
  pro: 1,
  business: 2,
}

const PLAN_LABEL: Record<PlanTier, string> = {
  free: 'Free',
  pro: 'Pro',
  business: 'Business',
}

export function planRank(plan: PlanTier | null | undefined): number {
  return plan ? PLAN_RANK[plan] : 0
}

export function planLabel(plan: PlanTier): string {
  return PLAN_LABEL[plan]
}

export function hasPlanAccess(current: PlanTier | null | undefined, required: PlanTier): boolean {
  return planRank(current) >= planRank(required)
}
