import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

export default function ProtectedRoute({ requireRole }) {
  const { isAuthenticated, role } = useSelector(s => s.auth)
  if (!isAuthenticated) return <Navigate to={`/login/${requireRole}`} replace />
  if (requireRole && role !== requireRole) return <Navigate to={`/login/${requireRole}`} replace />
  return <Outlet />
}
