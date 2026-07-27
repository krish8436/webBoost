import { useMutation } from '@tanstack/react-query'
import { signUpWithPassword } from '@/features/auth/api/auth.api'

export function useSignUp() {
  return useMutation({
    mutationFn: ({ email, password, fullName }: { email: string; password: string; fullName: string }) =>
      signUpWithPassword(email, password, fullName),
  })
}
