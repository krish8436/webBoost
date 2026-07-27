import { supabaseAdmin } from '../config/supabase.js'
import { ApiError } from '../lib/ApiError.js'

export interface Site {
  id: string
  user_id: string
  url: string
  label: string | null
  created_at: string
}

export async function getOrCreateSite(userId: string, url: string): Promise<Site> {
  const { data: existing, error: findError } = await supabaseAdmin
    .from('sites')
    .select('*')
    .eq('user_id', userId)
    .eq('url', url)
    .maybeSingle<Site>()

  if (findError) {
    throw new ApiError(500, 'Failed to look up site', 'site_lookup_failed')
  }
  if (existing) return existing

  const { data: created, error: createError } = await supabaseAdmin
    .from('sites')
    .insert({ user_id: userId, url })
    .select('*')
    .single<Site>()

  if (createError || !created) {
    throw new ApiError(500, 'Failed to create site', 'site_create_failed')
  }

  return created
}
