import { Navigate } from 'react-router-dom'
import { PageLoader } from '@/components/common/PageLoader'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/app/router/routes'

export function HomeRedirect() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return <PageLoader />
  }

  return <Navigate to={user ? ROUTES.DASHBOARD : ROUTES.LOGIN} replace />
}
