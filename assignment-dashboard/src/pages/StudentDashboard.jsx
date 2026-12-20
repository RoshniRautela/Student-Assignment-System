import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useAssignments } from '../context/AssignmentContext'
import Header from '../components/common/Header'
import ProgressBar from '../components/common/ProgressBar'
import AssignmentCard from '../components/student/AssignmentCard'

export default function StudentDashboard() {
  const { user } = useAuth()
  const { getStudentAssignments, getStatus, markSubmitted } = useAssignments()
  const [loading, setLoading] = useState(true)

  // Simulates a short fetch so the loading state is visible
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const mine = getStudentAssignments(user.id)
  const done = mine.filter((a) => getStatus(a.id, user.id) === 'submitted').length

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
            <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
              <ProgressBar done={done} total={mine.length} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {mine.map((a) => (
                <AssignmentCard
                  key={a.id}
                  assignment={a}
                  status={getStatus(a.id, user.id)}
                  onSubmit={(id) => markSubmitted(id, user.id)}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}