export type PlanTier = 'free' | 'pro' | 'business'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  plan_tier: PlanTier
  is_admin: boolean
}
