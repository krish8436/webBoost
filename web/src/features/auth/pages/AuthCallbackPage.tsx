import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageLoader } from '@/components/common/PageLoader'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/app/router/routes'

export function AuthCallbackPage() {
  const navigate = useNavigate()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (isLoading) return
    navigate(user ? ROUTES.DASHBOARD : ROUTES.LOGIN, { replace: true })
  }, [isLoading, user, navigate])

  return <PageLoader label="Finishing sign in…" />
}
