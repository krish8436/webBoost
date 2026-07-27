import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { planLabel } from '@/lib/plan'
import { ROUTES } from '@/app/router/routes'

export function BillingPage() {
  const { profile } = useAuth()

  return (
    <div className="max-w-xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Plan</CardTitle>
          <CardDescription>Manage your subscription and billing details</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <Badge variant="secondary" className="text-sm">
            {planLabel(profile?.plan_tier ?? 'free')}
          </Badge>
          <Button asChild variant="outline">
            <Link to={ROUTES.BILLING_PLANS}>Compare plans</Link>
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>Invoices and payment history</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="py-8 text-center text-sm text-muted-foreground">
            Stripe billing history will appear here once payments are wired up in a later phase.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
