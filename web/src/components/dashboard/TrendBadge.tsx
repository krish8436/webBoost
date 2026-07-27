import { ArrowDown, ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export function TrendBadge({ value, direction }: { value: string; direction: 'up' | 'down' }) {
  const isUp = direction === 'up'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
        isUp ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive',
      )}
    >
      {isUp ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
      {value}
    </span>
  )
}
