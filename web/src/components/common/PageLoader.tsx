import { Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Spinner } from '@/components/common/Spinner'

interface PageLoaderProps {
  label?: string
  className?: string
}

export function PageLoader({ label, className }: PageLoaderProps) {
  return (
    <div className={cn('flex min-h-screen flex-col items-center justify-center gap-4 bg-background', className)}>
      <Spinner size={48}>
        <Zap className="h-5 w-5 text-primary" />
      </Spinner>
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
    </div>
  )
}
