import { Card, CardContent } from '@/components/ui/card'
import { UrlAnalyzeForm } from '@/features/analyzer/components/UrlAnalyzeForm'

export function QuickAnalyzeInput() {
  return (
    <Card>
      <CardContent className="py-2">
        <UrlAnalyzeForm />
      </CardContent>
    </Card>
  )
}
