import { Pie, PieChart, Cell } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'

const chartConfig = {
  performance: { label: 'Performance', color: 'hsl(var(--chart-1))' },
  seo: { label: 'SEO', color: 'hsl(var(--chart-2))' },
  accessibility: { label: 'Accessibility', color: 'hsl(var(--chart-3))' },
  security: { label: 'Security', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig

const data = [
  { key: 'performance', label: 'Performance', value: 35 },
  { key: 'seo', label: 'SEO', value: 20 },
  { key: 'accessibility', label: 'Accessibility', value: 15 },
  { key: 'security', label: 'Security', value: 30 },
]

export function DonutChartWidget() {
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[180px] shrink-0 sm:h-[220px]">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <Pie data={data} dataKey="value" nameKey="label" innerRadius={60} outerRadius={90} strokeWidth={2}>
            {data.map((entry) => (
              <Cell key={entry.key} fill={`var(--color-${entry.key})`} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <ul className="w-full flex-1 space-y-2 text-sm">
        {data.map((entry) => (
          <li key={entry.key} className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: `var(--color-${entry.key})` }}
              />
              <span className="truncate">{entry.label}</span>
            </span>
            <span className="shrink-0 font-medium text-foreground">{entry.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
