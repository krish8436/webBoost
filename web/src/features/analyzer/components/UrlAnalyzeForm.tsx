import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowRight, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useCreateReport } from '@/features/analyzer/hooks/useCreateReport'
import { reportDetailRoute } from '@/app/router/routes'

export function UrlAnalyzeForm() {
  const [url, setUrl] = useState('')
  const navigate = useNavigate()
  const createReport = useCreateReport()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!url.trim()) return

    createReport.mutate(url.trim(), {
      onSuccess: ({ reportId }) => navigate(reportDetailRoute(reportId)),
      onError: (error) => toast.error(error.message),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <Input
        type="url"
        required
        placeholder="https://your-website.com"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        className="flex-1"
        disabled={createReport.isPending}
      />
      <Button type="submit" disabled={createReport.isPending} className="sm:w-auto">
        {createReport.isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            Analyze <ArrowRight className="ml-1 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  )
}
