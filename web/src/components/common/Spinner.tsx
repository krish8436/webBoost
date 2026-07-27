import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SpinnerProps {
  size?: number
  className?: string
  children?: ReactNode
}

export function Spinner({ size = 32, className, children }: SpinnerProps) {
  return (
    <span
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={{ height: size, width: size }}
    >
      <span className="absolute inset-0 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" />
      {children}
    </span>
  )
}
