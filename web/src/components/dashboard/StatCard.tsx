import { Card, CardContent } from '@/components/ui/card'
import { TrendBadge } from '@/components/dashboard/TrendBadge'
import { Skeleton } from '@/components/ui/skeleton'

interface StatCardProps {
  label: string
  value: string
  trend?: { value: string; direction: 'up' | 'down' }
  isLoading?: boolean
}

export function StatCard({ label, value, trend, isLoading }: StatCardProps) {
  return (
    <Card>
      <CardContent className="space-y-2 py-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        {isLoading ? (
          <Skeleton className="h-8 w-20" />
        ) : (
          <p className="text-2xl font-semibold tracking-tight">{value}</p>
        )}
        {trend && !isLoading && <TrendBadge value={trend.value} direction={trend.direction} />}
      </CardContent>
    </Card>
  )
}
