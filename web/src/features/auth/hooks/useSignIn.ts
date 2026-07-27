import { useMutation } from '@tanstack/react-query'
import { signInWithPassword } from '@/features/auth/api/auth.api'

export function useSignIn() {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      signInWithPassword(email, password),
  })
}
