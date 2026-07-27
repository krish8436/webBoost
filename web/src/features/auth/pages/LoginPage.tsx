import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { GoogleOAuthButton } from '@/features/auth/components/GoogleOAuthButton'
import { ROUTES } from '@/app/router/routes'

export function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md px-4">
      <Card className="rounded-3xl border-white/60 bg-white/70 shadow-xl backdrop-blur-xl">
        <CardContent className="flex flex-col items-center gap-6 p-8 text-center">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Zap className="h-5 w-5" />
            </span>
            WebBoost AI
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight">Sign in with email</h1>
            <p className="text-sm text-muted-foreground">
              Sign in to analyze your site&apos;s performance and pick up right where you left off.
            </p>
          </div>

          <LoginForm />

          <div className="flex w-full items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">Or sign in with</span>
            <Separator className="flex-1" />
          </div>

          <GoogleOAuthButton />

          <p className="text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link to={ROUTES.SIGNUP} className="font-medium text-foreground hover:underline">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
