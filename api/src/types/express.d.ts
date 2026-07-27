import type { Profile } from './profile.js'

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string
        email: string | null
      }
      profile?: Profile | null
    }
  }
}

export {}
