const styles = {
  submitted: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  not_submitted: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  overdue: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
}
const labels = { submitted: 'Submitted', not_submitted: 'Not submitted', overdue: 'Overdue' }

export default function StatusBadge({ status, overdue = false }) {
  const key = status === 'submitted' ? 'submitted' : overdue ? 'overdue' : 'not_submitted'
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[key]}`}>
      {labels[key]}
    </span>
  )
}