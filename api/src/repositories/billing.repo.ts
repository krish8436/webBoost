import { supabaseAdmin } from '../config/supabase.js'
import { ApiError } from '../lib/ApiError.js'
import type { PlanTier } from '../types/profile.js'

export async function setPlanTier(userId: string, plan: PlanTier): Promise<void> {
  const { error } = await supabaseAdmin.from('profiles').update({ plan_tier: plan }).eq('id', userId)
  if (error) {
    console.error('setPlanTier failed:', error)
    throw new ApiError(500, 'Failed to update plan', 'plan_update_failed')
  }
}
