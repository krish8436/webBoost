import type { NextFunction, Request, Response } from 'express'
import { supabaseAdmin, supabaseAuth } from '../config/supabase.js'
import { ApiError } from '../lib/ApiError.js'
import type { Profile } from '../types/profile.js'

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice('Bearer '.length) : undefined

    if (!token) {
      throw new ApiError(401, 'Missing bearer token', 'unauthenticated')
    }

    const { data, error } = await supabaseAuth.auth.getUser(token)
    if (error || !data.user) {
      throw new ApiError(401, 'Invalid or expired session', 'unauthenticated')
    }

    req.user = { id: data.user.id, email: data.user.email ?? null }

    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('id, email, full_name, avatar_url, plan_tier, is_admin')
      .eq('id', data.user.id)
      .single<Profile>()

    if (profileError) {
      throw new ApiError(500, 'Failed to load profile', 'profile_load_failed')
    }

    req.profile = profile
    next()
  } catch (err) {
    next(err)
  }
}
