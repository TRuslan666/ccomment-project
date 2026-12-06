import { Navigate, Outlet } from 'react-router-dom'
import { Spin } from 'antd'
import { useAuth } from '../model/AuthProvider'
import { ROUTES } from '@/shared/config/routes'

export function ProtectedRoute() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return <Spin fullscreen />
  }

  if (!user) {
    return <Navigate to={ROUTES.login} replace />
  }

  return <Outlet />
}
