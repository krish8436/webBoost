import { useMutation } from '@tanstack/react-query'
import { switchPlan } from '@/features/billing/api/billing.api'

export function useSwitchPlan() {
  return useMutation({
    mutationFn: switchPlan,
  })
}
