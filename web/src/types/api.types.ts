export interface ApiError {
  error: {
    message: string
    code?: string
  }
}

export interface MeResponse {
  user: {
    id: string
    email: string | null
  }
  profile: import('./auth.types').Profile | null
}
