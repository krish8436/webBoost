import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PremiumLock } from '@/components/premium/PremiumLock'
import { SitemapTab } from '@/features/tools/sitemap-generator/components/SitemapTab'
import { RobotsTab } from '@/features/tools/sitemap-generator/components/RobotsTab'

export function SitemapGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Sitemap & Robots.txt Generator</CardTitle>
          <CardDescription>
            Build a sitemap.xml from a list of URLs, or a robots.txt from custom rules — everything runs locally in
            your browser, no crawling involved.
          </CardDescription>
        </CardHeader>
        <CardContent>
        <PremiumLock requiredPlan="pro" featureName="Sitemap Generator">
          <Tabs defaultValue="sitemap">
            <TabsList>
              <TabsTrigger value="sitemap">Sitemap</TabsTrigger>
              <TabsTrigger value="robots">Robots.txt</TabsTrigger>
            </TabsList>
            <TabsContent value="sitemap">
              <SitemapTab />
            </TabsContent>
            <TabsContent value="robots">
              <RobotsTab />
            </TabsContent>
          </Tabs>
        </PremiumLock>
        </CardContent>
      </Card>
    </div>
  )
}
