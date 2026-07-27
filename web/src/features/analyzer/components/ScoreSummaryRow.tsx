import { ScoreRing } from '@/components/common/ScoreRing'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Report } from '@/types/report.types'

function DeviceScores({ scores }: { scores: { label: string; score: number | null }[] }) {
  return (
    <div className="flex flex-wrap justify-around gap-6 py-2">
      {scores.map((item) => (
        <ScoreRing key={item.label} label={item.label} score={item.score} />
      ))}
    </div>
  )
}

export function ScoreSummaryRow({ report }: { report: Report }) {
  const mobileScores = [
    { label: 'Performance', score: report.performance_score },
    { label: 'SEO', score: report.seo_score },
    { label: 'Accessibility', score: report.accessibility_score },
    { label: 'Best Practices', score: report.best_practices_score },
    { label: 'Security', score: report.security_score },
  ]
  const desktopScores = [
    { label: 'Performance', score: report.performance_score_desktop },
    { label: 'SEO', score: report.seo_score_desktop },
    { label: 'Accessibility', score: report.accessibility_score_desktop },
    { label: 'Best Practices', score: report.best_practices_score_desktop },
    { label: 'Security', score: report.security_score },
  ]

  return (
    <Tabs defaultValue="mobile">
      <TabsList>
        <TabsTrigger value="mobile">Mobile</TabsTrigger>
        <TabsTrigger value="desktop">Desktop</TabsTrigger>
      </TabsList>
      <TabsContent value="mobile">
        <DeviceScores scores={mobileScores} />
      </TabsContent>
      <TabsContent value="desktop">
        <DeviceScores scores={desktopScores} />
      </TabsContent>
    </Tabs>
  )
}
