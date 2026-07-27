import { useMutation } from '@tanstack/react-query'
import { signInWithGoogle } from '@/features/auth/api/auth.api'

export function useGoogleSignIn() {
  return useMutation({ mutationFn: signInWithGoogle })
}
