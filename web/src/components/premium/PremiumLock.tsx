import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { hasPlanAccess, planLabel } from '@/lib/plan'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/app/router/routes'
import type { PlanTier } from '@/types/auth.types'

interface PremiumLockProps {
  requiredPlan: Exclude<PlanTier, 'free'>
  featureName: string
  children: ReactNode
  className?: string
}

export function PremiumLock({ requiredPlan, featureName, children, className }: PremiumLockProps) {
  const { profile } = useAuth()

  if (hasPlanAccess(profile?.plan_tier, requiredPlan)) {
    return <>{children}</>
  }

  return (
    <div className={cn('relative overflow-hidden rounded-xl', className)}>
      <div aria-hidden className="pointer-events-none select-none blur-sm opacity-60">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/70 p-6 text-center backdrop-blur-[2px]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Lock className="h-4 w-4" />
        </span>
        <p className="text-sm font-medium">Unlock {featureName}</p>
        <Button asChild size="sm">
          <Link to={ROUTES.BILLING_PLANS}>Upgrade to {planLabel(requiredPlan)}</Link>
        </Button>
      </div>
    </div>
  )
}
