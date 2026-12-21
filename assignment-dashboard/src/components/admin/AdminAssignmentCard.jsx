import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useAssignments } from '../../context/AssignmentContext'
import ProgressBar from '../common/ProgressBar'
import StatusBadge from '../common/StatusBadge'
import ConfirmModal from '../common/ConfirmModal'
import { formatDate, getAssignedStudentIds, isOverdue } from '../../utils/assignments'

export default function AdminAssignmentCard({ assignment, onEdit, onDelete }) {
  const { users } = useAuth()
  const { getStatus, getCompletion } = useAssignments()
  const [deleteOpen, setDeleteOpen] = useState(false)

  const { done, total } = getCompletion(assignment)
  const assigned = getAssignedStudentIds(assignment)
    .map((id) => users.find((u) => u.id === id))
    .filter(Boolean)

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:bg-slate-800 dark:border-slate-700">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
          <p className="mt-1 text-sm text-slate-500">Due: {formatDate(assignment.dueDate)}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(assignment)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
          >
            Edit
          </button>
          <button
            onClick={() => setDeleteOpen(true)}
            className="rounded-lg border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      <p className="mt-2 text-sm text-slate-600">{assignment.description}</p>
      <a
        href={assignment.driveLink} target="_blank" rel="noopener noreferrer"
        className="mt-2 inline-block text-sm font-medium text-indigo-600 underline hover:text-indigo-800"
      >
        Open Drive link
      </a>

      <div className="mt-4">
        <ProgressBar
          done={done} total={total}
          label={`Class completion: ${done} of ${total} submitted`}
        />
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Student submission status for {assignment.title}</caption>
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th scope="col" className="py-2 font-medium">Student</th>
              <th scope="col" className="py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {assigned.map((s) => {
              const status = getStatus(assignment.id, s.id)
              return (
                <tr key={s.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2 text-slate-800">{s.name}</td>
                  <td className="py-2">
                    <StatusBadge status={status} overdue={isOverdue(assignment, status)} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={deleteOpen}
        title="Delete assignment"
        message={`Delete "${assignment.title}"? Its submission records will be removed too. This can't be undone.`}
        confirmText="Delete"
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          onDelete(assignment.id)
          setDeleteOpen(false)
        }}
      />
    </article>
  )
}