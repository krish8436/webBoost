import { createClient } from '@supabase/supabase-js'
import { env } from './env.js'

/**
 * Service-role client — bypasses Row Level Security entirely. Only ever used
 * server-side (never exposed to the browser). Every call site using this
 * client must independently verify the caller is allowed to see/modify the
 * data it touches (see auth.middleware.ts + admin.middleware.ts).
 */
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
})

/**
 * Anon-keyed client, used only to validate a caller's bearer token via
 * `supabase.auth.getUser(token)`. It does not carry any elevated privileges.
 */
export const supabaseAuth = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
})
