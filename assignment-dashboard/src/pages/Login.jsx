import ThemeToggle from '../components/common/ThemeToggle'
import { useAuth } from '../context/AuthContext'

function UserButton({ user, onSelect }) {
  return (
    <button
      onClick={() => onSelect(user.id)}
      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-left
                 transition hover:border-indigo-500 hover:shadow focus:outline-none
                 focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:border-indigo-400"
    >
      <span className="font-medium text-slate-900">{user.name}</span>
    </button>
  )
}

export default function Login() {
  const { users, login } = useAuth()
  const admins = users.filter((u) => u.role === 'admin')
  const students = users.filter((u) => u.role === 'student')

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-slate-900">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow dark:bg-slate-800 dark:border dark:border-slate-700">
        <h1 className="text-2xl font-bold text-slate-900">Assignment Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">Choose a user to continue (demo login).</p>

        <ThemeToggle className="flex gap-2" />

        <section aria-labelledby="admins-heading" className="mt-6">
          <h2 id="admins-heading" className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Admins
          </h2>
          <div className="space-y-2">
            {admins.map((u) => <UserButton key={u.id} user={u} onSelect={login} />)}
          </div>
        </section>

        <section aria-labelledby="students-heading" className="mt-6">
          <h2 id="students-heading" className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Students
          </h2>
          <div className="space-y-2">
            {students.map((u) => <UserButton key={u.id} user={u} onSelect={login} />)}
          </div>
        </section>
      </div>
    </main>
  )
}