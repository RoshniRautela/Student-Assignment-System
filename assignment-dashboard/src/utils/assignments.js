import { users } from '../data/seed'

const studentIds = users.filter((u) => u.role === 'student').map((u) => u.id)

export function getAssignedStudentIds(assignment) {
  return assignment.assignedTo === 'all' ? studentIds : assignment.assignedTo
}

export function isOverdue(assignment, status) {
  // End of the due day counts as on time
  return status !== 'submitted' && new Date(assignment.dueDate + 'T23:59:59') < new Date()
}

export function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}