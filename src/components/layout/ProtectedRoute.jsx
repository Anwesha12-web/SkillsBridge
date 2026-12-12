import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { PageLoader } from '../ui/State'

export default function ProtectedRoute({ children }) {
  const { currentUser, booting } = useApp()
  const location = useLocation()

  if (booting) return <PageLoader label="Restoring your session…" />
  if (!currentUser) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  return children
}
