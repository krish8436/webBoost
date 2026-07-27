import { ChartCard } from '@/components/dashboard/ChartCard'
import { ScoreRing } from '@/components/common/ScoreRing'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Report } from '@/types/report.types'

function PerformanceHighlight({ score, screenshotUrl }: { score: number | null; screenshotUrl: string | null }) {
  return (
    <div className="flex flex-col items-center gap-6 py-4 sm:flex-row sm:justify-center">
      <ScoreRing label="Performance" score={score} size={140} />
      {screenshotUrl && (
        <img
          src={screenshotUrl}
          alt="Screenshot of the page as it finished loading"
          className="max-h-72 rounded-lg border object-contain shadow-sm"
        />
      )}
    </div>
  )
}

export function PerformanceScreenshotCard({ report }: { report: Report }) {
  return (
    <ChartCard title="Performance" description="How the page looked when it finished loading">
      <Tabs defaultValue="mobile">
        <TabsList>
          <TabsTrigger value="mobile">Mobile</TabsTrigger>
          <TabsTrigger value="desktop">Desktop</TabsTrigger>
        </TabsList>
        <TabsContent value="mobile">
          <PerformanceHighlight score={report.performance_score} screenshotUrl={report.screenshot_data_url} />
        </TabsContent>
        <TabsContent value="desktop">
          <PerformanceHighlight score={report.performance_score_desktop} screenshotUrl={report.screenshot_data_url_desktop} />
        </TabsContent>
      </Tabs>
    </ChartCard>
  )
}
