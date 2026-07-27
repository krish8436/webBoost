import { Button } from '@/components/ui/button'
import { useGoogleSignIn } from '@/features/auth/hooks/useGoogleSignIn'
import { toast } from 'sonner'

export function GoogleOAuthButton() {
  const googleSignIn = useGoogleSignIn()

  return (
    <Button
      type="button"
      variant="outline"
      className="h-12 w-full rounded-xl border-border/60 bg-white/80"
      disabled={googleSignIn.isPending}
      onClick={() =>
        googleSignIn.mutate(undefined, {
          onError: (error) => toast.error(error.message),
        })
      }
    >
      <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.87c2.27-2.09 3.58-5.17 3.58-8.82Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.08.72-2.46 1.15-4.08 1.15-3.14 0-5.79-2.12-6.74-4.96H1.27v3.11A12 12 0 0 0 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.26 14.28A7.2 7.2 0 0 1 4.88 12c0-.79.14-1.56.38-2.28V6.61H1.27A12 12 0 0 0 0 12c0 1.93.46 3.76 1.27 5.39l3.99-3.11Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.27 6.61l3.99 3.11C6.21 6.87 8.86 4.75 12 4.75Z"
        />
      </svg>
      Continue with Google
    </Button>
  )
}
