import { apiClient } from '@/lib/api/apiClient'
import type { PlanTier } from '@/types/auth.types'

export function switchPlan(plan: PlanTier) {
  return apiClient.post<{ planTier: PlanTier }>('/billing/switch-plan', { plan })
}
