import { createContext, useContext, useCallback } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import {
  assignments as seedAssignments,
  submissions as seedSubmissions,
} from '../data/seed'
import { getAssignedStudentIds } from '../utils/assignments'

const AssignmentContext = createContext(null)

export function AssignmentProvider({ children }) {
  const [assignments, setAssignments] = useLocalStorage('assignments', seedAssignments)
  const [submissions, setSubmissions] = useLocalStorage('submissions', seedSubmissions)

  const createAssignment = (data, adminId) => {
    const assignment = { ...data, id: crypto.randomUUID(), createdBy: adminId }
    setAssignments((prev) => [...prev, assignment])
    return assignment
  }

  const updateAssignment = (id, changes) =>
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, ...changes } : a)))

  const deleteAssignment = (id) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id))
    setSubmissions((prev) => prev.filter((s) => s.assignmentId !== id))
  }

  const markSubmitted = (assignmentId, studentId) =>
    setSubmissions((prev) => {
      const exists = prev.some(
        (s) => s.assignmentId === assignmentId && s.studentId === studentId
      )
      if (exists) return prev
      return [
        ...prev,
        { assignmentId, studentId, status: 'submitted', submittedAt: new Date().toISOString() },
      ]
    })

  const getStatus = useCallback(
    (assignmentId, studentId) =>
      submissions.some(
        (s) => s.assignmentId === assignmentId && s.studentId === studentId && s.status === 'submitted'
      )
        ? 'submitted'
        : 'not_submitted',
    [submissions]
  )

  // Assignments visible to one student
  const getStudentAssignments = (studentId) =>
    assignments.filter((a) => getAssignedStudentIds(a).includes(studentId))

  // Assignments created by one admin
  const getAdminAssignments = (adminId) =>
    assignments.filter((a) => a.createdBy === adminId)

  // Class completion for one assignment
  const getCompletion = (assignment) => {
    const ids = getAssignedStudentIds(assignment)
    const done = ids.filter((id) => getStatus(assignment.id, id) === 'submitted').length
    return { done, total: ids.length, percent: ids.length ? Math.round((done / ids.length) * 100) : 0 }
  }

  const value = {
    assignments, submissions,
    createAssignment, updateAssignment, deleteAssignment, markSubmitted,
    getStatus, getStudentAssignments, getAdminAssignments, getCompletion,
  }

  return <AssignmentContext.Provider value={value}>{children}</AssignmentContext.Provider>
}

export function useAssignments() {
  const ctx = useContext(AssignmentContext)
  if (!ctx) throw new Error('useAssignments must be used inside <AssignmentProvider>')
  return ctx
}