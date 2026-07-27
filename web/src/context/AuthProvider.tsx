import { createContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'
import type { Profile } from '@/types/auth.types'

interface AuthContextValue {
  user: User | null
  session: Session | null
  profile: Profile | null
  isLoading: boolean
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single()
  if (error) {
    console.error('Failed to fetch profile', error)
    return null
  }
  return data as Profile
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Supabase fires onAuthStateChange in the background (token refresh, tab
  // focus, etc.) independently of our own explicit refreshProfile() calls.
  // If a background fetch happens to resolve after a newer one (e.g. right
  // after switching plans), it would silently overwrite the fresh profile
  // with stale data. This counter makes only the most recently *initiated*
  // fetch allowed to apply its result, regardless of resolution order.
  const profileRequestId = useRef(0)

  async function loadProfile(userId: string) {
    const requestId = ++profileRequestId.current
    const nextProfile = await fetchProfile(userId)
    if (requestId === profileRequestId.current) {
      setProfile(nextProfile)
    }
  }

  useEffect(() => {
    let isMounted = true

    supabase.auth.getSession().then(async ({ data }) => {
      if (!isMounted) return
      setSession(data.session)
      if (data.session?.user) {
        await loadProfile(data.session.user.id)
      }
      setIsLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!isMounted) return
      setSession(nextSession)
      if (nextSession?.user) {
        await loadProfile(nextSession.user.id)
      } else {
        profileRequestId.current += 1
        setProfile(null)
      }
      setIsLoading(false)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  const refreshProfile = async () => {
    const { data } = await supabase.auth.getSession()
    if (data.session?.user) {
      await loadProfile(data.session.user.id)
    }
  }

  return (
    <AuthContext.Provider
      value={{ user: session?.user ?? null, session, profile, isLoading, signOut, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  )
}
