import { useState } from 'react'
import StatusBadge from '../common/StatusBadge'
import ConfirmModal from '../common/ConfirmModal'
import { formatDate, isOverdue } from '../../utils/assignments'

export default function AssignmentCard({ assignment, status, onSubmit }) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const submitted = status === 'submitted'
  const overdue = isOverdue(assignment, status)

  return (
    <article
      className={`rounded-xl border bg-white dark:bg-slate-800 p-5 shadow-sm ${
        overdue ? 'border-red-300' : 'border-slate-200'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
        <StatusBadge status={status} overdue={overdue} />
      </div>

      <p className="mt-2 text-sm text-slate-600">{assignment.description}</p>

      <p className={`mt-3 text-sm ${overdue ? 'font-medium text-red-600' : 'text-slate-500'}`}>
        Due: {formatDate(assignment.dueDate)}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={assignment.driveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-indigo-600 underline hover:text-indigo-800"
        >
          Open Drive link
        </a>

        {!submitted && (
          <button
            onClick={() => setConfirmOpen(true)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
          >
            Yes, I have submitted
          </button>
        )}
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Confirm submission"
        message={`This will mark "${assignment.title}" as submitted. Are you sure you have uploaded your work?`}
        confirmText="Confirm submission"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          onSubmit(assignment.id)
          setConfirmOpen(false)
        }}
      />
    </article>
  )
}