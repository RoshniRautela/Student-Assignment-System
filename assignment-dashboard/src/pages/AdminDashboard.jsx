import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useAssignments } from '../context/AssignmentContext'
import Header from '../components/common/Header'
import AssignmentForm from '../components/admin/AssignmentForm'
import AdminAssignmentCard from '../components/admin/AdminAssignmentCard'

export default function AdminDashboard() {
  const { user } = useAuth()
  const { getAdminAssignments, createAssignment, updateAssignment, deleteAssignment } = useAssignments()
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null) // assignment being edited, or null for create

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const mine = getAdminAssignments(user.id)

  const openCreate = () => { setEditing(null); setFormOpen(true) }
  const openEdit = (a) => { setEditing(a); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditing(null) }

  const handleSave = (data) => {
    if (editing) updateAssignment(editing.id, data)
    else createAssignment(data, user.id)
    closeForm()
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-5xl p-4">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">My Assignments</h1>
          <button
            onClick={openCreate}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
          >
            + New assignment
          </button>
        </div>

        {loading ? (
          <div className="space-y-4" aria-busy="true">
            {[1, 2].map((n) => <div key={n} className="h-64 animate-pulse rounded-xl bg-slate-200" />)}
          </div>
        ) : mine.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            You haven't created any assignments yet.
          </div>
        ) : (
          <div className="space-y-4">
            {mine.map((a) => (
              <AdminAssignmentCard
                key={a.id} assignment={a}
                onEdit={openEdit} onDelete={deleteAssignment}
              />
            ))}
          </div>
        )}
      </main>

      {formOpen && (
        <AssignmentForm
          key={editing?.id ?? 'new'}
          assignment={editing}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}
    </div>
  )
}