import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { SignupForm } from '@/features/auth/components/SignupForm'
import { GoogleOAuthButton } from '@/features/auth/components/GoogleOAuthButton'
import { ROUTES } from '@/app/router/routes'

export function SignupPage() {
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
          <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
          <p className="text-sm text-muted-foreground">Start optimizing your websites with WebBoost AI</p>
        </div>

        <SignupForm />

        <div className="flex w-full items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">Or sign up with</span>
          <Separator className="flex-1" />
        </div>

        <GoogleOAuthButton />

        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="font-medium text-foreground hover:underline">
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
