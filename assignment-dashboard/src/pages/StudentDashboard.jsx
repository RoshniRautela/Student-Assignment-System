import { useAuth } from '../context/AuthContext'

export default function StudentDashboard() {
  const { user, logout } = useAuth()
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Student: {user.name}</h1>
      <button onClick={logout} className="mt-4 rounded bg-slate-800 px-3 py-1 text-white">Log out</button>
    </div>
  )
}