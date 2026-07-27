import { useMutation } from '@tanstack/react-query'
import { updatePassword } from '@/features/auth/api/auth.api'

export function useResetPassword() {
  return useMutation({
    mutationFn: (password: string) => updatePassword(password),
  })
}
