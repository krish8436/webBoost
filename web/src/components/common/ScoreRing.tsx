import { cn } from '@/lib/utils'

interface ScoreRingProps {
  label: string
  score: number | null
  size?: number
}

function scoreColor(score: number | null) {
  if (score === null) return 'text-muted-foreground'
  if (score >= 90) return 'text-success'
  if (score >= 50) return 'text-warning'
  return 'text-destructive'
}

export function ScoreRing({ label, score, size = 88 }: ScoreRingProps) {
  const radius = (size - 8) / 2
  const circumference = 2 * Math.PI * radius
  const progress = score !== null ? (score / 100) * circumference : 0

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={6} className="fill-none stroke-muted" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            className={cn('fill-none transition-all duration-500', scoreColor(score))}
            stroke="currentColor"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-lg font-semibold">
          {score ?? '—'}
        </div>
      </div>
      <p className="text-center text-xs font-medium text-muted-foreground">{label}</p>
    </div>
  )
}
