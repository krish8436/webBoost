import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { UrlAnalyzeForm } from '@/features/analyzer/components/UrlAnalyzeForm'

export function AnalyzerPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Website Performance Analyzer</CardTitle>
          <CardDescription>
            Enter a URL to run Performance, SEO, Accessibility, Best Practices, Security, and Core Web
            Vitals checks with AI-powered fix suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UrlAnalyzeForm />
        </CardContent>
      </Card>
    </div>
  )
}
