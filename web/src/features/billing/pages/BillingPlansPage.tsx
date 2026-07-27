import { Check, Loader2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'
import { useSwitchPlan } from '@/features/billing/hooks/useSwitchPlan'
import type { PlanTier } from '@/types/auth.types'

interface PlanDefinition {
  tier: PlanTier
  price: string
  description: string
  features: string[]
  highlighted?: boolean
}

const PLANS: PlanDefinition[] = [
  {
    tier: 'free',
    price: '$0',
    description: 'Get started with the basics',
    features: ['5 reports / month', '1 tracked site', 'Core web vitals'],
  },
  {
    tier: 'pro',
    price: '$19',
    description: 'For freelancers and small teams',
    features: ['100 reports / month', '10 tracked sites', 'AI fix suggestions', 'All premium tools'],
    highlighted: true,
  },
  {
    tier: 'business',
    price: '$49',
    description: 'For agencies at scale',
    features: ['1,000 reports / month', 'Unlimited tracked sites', 'Priority support', 'Admin controls'],
  },
]

const PLAN_LABEL: Record<PlanTier, string> = { free: 'Free', pro: 'Pro', business: 'Business' }

export function BillingPlansPage() {
  const { profile, refreshProfile } = useAuth()
  const switchPlan = useSwitchPlan()
  const currentTier = profile?.plan_tier ?? 'free'

  function handleSwitch(plan: PlanTier) {
    if (plan === currentTier) return
    switchPlan.mutate(plan, {
      onSuccess: async () => {
        await refreshProfile()
        toast.success(`Switched to ${PLAN_LABEL[plan]}`)
      },
      onError: (error) => toast.error(error.message),
    })
  }

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
      {PLANS.map((plan) => {
        const isCurrent = currentTier === plan.tier
        const isPending = switchPlan.isPending && switchPlan.variables === plan.tier

        return (
          <Card
            key={plan.tier}
            className={cn(
              'relative flex flex-col',
              plan.highlighted ? 'border-primary shadow-lg shadow-primary/10 md:scale-[1.03]' : 'border-border',
            )}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="gap-1 bg-primary px-3 py-1 text-primary-foreground shadow">
                  <Sparkles className="h-3 w-3" />
                  Most popular
                </Badge>
              </div>
            )}

            <CardHeader className="space-y-3 pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg capitalize">{plan.tier}</CardTitle>
                {isCurrent && <Badge variant="secondary">Current</Badge>}
              </div>
              <CardDescription>{plan.description}</CardDescription>
              <p className="pt-1">
                <span className="text-4xl font-semibold tabular-nums">{plan.price}</span>
                <span className="text-sm font-normal text-muted-foreground">/mo</span>
              </p>
            </CardHeader>

            <CardContent className="flex-1">
              <ul className="space-y-2.5 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              <Button
                className="w-full"
                variant={plan.highlighted ? 'default' : 'outline'}
                disabled={isCurrent || switchPlan.isPending}
                onClick={() => handleSwitch(plan.tier)}
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Switching...
                  </>
                ) : isCurrent ? (
                  'Current plan'
                ) : (
                  `Switch to ${PLAN_LABEL[plan.tier]}`
                )}
              </Button>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
