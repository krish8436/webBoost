import { useMutation } from '@tanstack/react-query'
import { sendPasswordResetEmail } from '@/features/auth/api/auth.api'

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => sendPasswordResetEmail(email),
  })
}
