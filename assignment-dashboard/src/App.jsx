import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  const { user } = useAuth()
  if (!user) return <Login />
  return user.role === 'admin' ? <AdminDashboard /> : <StudentDashboard />
}