import { useAuth } from './context/AuthContext'
import { isStorageAvailable } from './utils/storage'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import useTheme from './hooks/useTheme'

const storageOk = isStorageAvailable()
export default function App() {
  const { user } = useAuth()
  useTheme()

  return (
    <>
      {!storageOk && (
        <div role="alert" className="bg-amber-100 px-4 py-2 text-center text-sm text-amber-900">
          Browser storage is unavailable, so your changes won't be saved after a refresh.
        </div>
      )}
      {!user ? <Login /> : user.role === 'admin' ? <AdminDashboard /> : <StudentDashboard />}
    </>
  )
}