import { useAuth } from '../../context/AuthContext'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const { user, logout } = useAuth()
  return (
    <header className="border-b border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div>
          <p className="font-semibold text-slate-900">{user.name}</p>
          <p className="text-xs capitalize text-slate-500">{user.role}</p>
        </div>
        <button
          onClick={logout}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
        >
          Log out
        </button>
        <ThemeToggle className="flex gap-2" />
      </div>
    </header>
  )
}