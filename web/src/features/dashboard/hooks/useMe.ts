import { useQuery } from '@tanstack/react-query'
import { fetchMe } from '@/features/dashboard/api/dashboard.api'
import { useAuth } from '@/hooks/useAuth'

export function useMe() {
  const { user } = useAuth()

  return useQuery({
    queryKey: ['me', user?.id],
    queryFn: fetchMe,
    enabled: !!user,
  })
}
