import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import type { UserRole } from "../types/domain"

interface ProtectedRouteProps {
  roles?: UserRole[]
}

export function ProtectedRoute({ roles }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading)
    return <div className="page-loading">در حال بازیابی نشست...</div>
  if (!user)
    return (
      <Navigate to="/auth/phone" replace state={{ from: location.pathname }} />
    )
  if (roles && !roles.includes(user.role)) {
    return (
      <Navigate
        to={user.role === "user" ? "/app/waitlists" : "/admin"}
        replace
      />
    )
  }

  return <Outlet />
}
