import { Navigate, Outlet } from 'react-router-dom'
import { Citizen_Login } from '../helper/frontend_urlHepler'


const ProtectedRoute = () => {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to={Citizen_Login} replace />
  }

  return <Outlet />
}

export default ProtectedRoute