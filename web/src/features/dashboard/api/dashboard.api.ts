import { apiClient } from '@/lib/api/apiClient'
import type { MeResponse } from '@/types/api.types'

export function fetchMe() {
  return apiClient.get<MeResponse>('/me')
}
