import { useMutation } from '@tanstack/react-query'
import { createReport } from '@/features/analyzer/api/analyzer.api'

export function useCreateReport() {
  return useMutation({
    mutationFn: (url: string) => createReport(url),
  })
}
