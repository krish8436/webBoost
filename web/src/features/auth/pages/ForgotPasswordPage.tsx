import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'
import { ROUTES } from '@/app/router/routes'

export function ForgotPasswordPage() {
  return (
    <Card className="w-full max-w-sm rounded-3xl border-white/60 bg-white/70 shadow-xl backdrop-blur-xl">
      <CardContent className="flex flex-col items-center gap-6 p-8 text-center">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Zap className="h-5 w-5" />
          </span>
          WebBoost AI
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight">Reset your password</h1>
          <p className="text-sm text-muted-foreground">We&apos;ll email you a link to reset your password</p>
        </div>

        <ForgotPasswordForm />

        <p className="text-sm text-muted-foreground">
          Remembered it?{' '}
          <Link to={ROUTES.LOGIN} className="font-medium text-foreground hover:underline">
            Back to sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
