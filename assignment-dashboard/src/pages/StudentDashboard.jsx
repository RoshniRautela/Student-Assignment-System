import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useAssignments } from '../context/AssignmentContext'
import Header from '../components/common/Header'
import ProgressBar from '../components/common/ProgressBar'
import AssignmentCard from '../components/student/AssignmentCard'
import AssignmentFilters from '../components/student/AssignmentFilters'
import { isOverdue } from '../utils/assignments'

const defaultFilters = { query: '', status: 'all', sort: 'due-asc' }

export default function StudentDashboard() {
  const { user } = useAuth()
  const { getStudentAssignments, getStatus, markSubmitted } = useAssignments()
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState(defaultFilters)

  // Simulates a short fetch so the loading state is visible
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const mine = getStudentAssignments(user.id)
  const done = mine.filter((a) => getStatus(a.id, user.id) === 'submitted').length

  const visible = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    return mine
      .filter((a) => a.title.toLowerCase().includes(q))
      .filter((a) => {
        const status = getStatus(a.id, user.id)
        if (filters.status === 'submitted') return status === 'submitted'
        if (filters.status === 'pending') return status !== 'submitted'
        if (filters.status === 'overdue') return isOverdue(a, status)
        return true
      })
      .sort((a, b) =>
        filters.sort === 'due-asc'
          ? a.dueDate.localeCompare(b.dueDate)
          : b.dueDate.localeCompare(a.dueDate)
      )
  }, [mine, filters, getStatus, user.id])

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-5xl p-4">
        <h1 className="mb-4 text-xl font-bold text-slate-900">My Assignments</h1>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2" aria-busy="true">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-40 animate-pulse rounded-xl bg-slate-200" />
            ))}
          </div>
        ) : mine.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            No assignments yet. Check back later.
          </div>
        ) : (
          <>
            <div className="mb-6 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800">
              <ProgressBar done={done} total={mine.length} />
            </div>

            <AssignmentFilters filters={filters} onChange={setFilters} />

            {visible.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
                No assignments match your filters.{' '}
                <button
                  onClick={() => setFilters(defaultFilters)}
                  className="text-indigo-600 underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {visible.map((a) => (
                  <AssignmentCard
                    key={a.id}
                    assignment={a}
                    status={getStatus(a.id, user.id)}
                    onSubmit={(id) => markSubmitted(id, user.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}