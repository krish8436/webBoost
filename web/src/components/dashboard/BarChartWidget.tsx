import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'

const chartConfig = {
  scans: { label: 'Scans run', color: 'hsl(var(--chart-1))' },
  fixes: { label: 'Fixes applied', color: 'hsl(var(--chart-3))' },
} satisfies ChartConfig

const data = [
  { day: 'Sat', scans: 4, fixes: 6 },
  { day: 'Sun', scans: 3, fixes: 4 },
  { day: 'Mon', scans: 8, fixes: 3 },
  { day: 'Tue', scans: 5, fixes: 5 },
  { day: 'Wed', scans: 7, fixes: 6 },
  { day: 'Thu', scans: 6, fixes: 4 },
  { day: 'Fri', scans: 5, fixes: 3 },
]

export function BarChartWidget() {
  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="scans" fill="var(--color-scans)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="fixes" fill="var(--color-fixes)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}
