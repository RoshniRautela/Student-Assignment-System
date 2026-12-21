import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

function isValidUrl(value) {
  try {
    const u = new URL(value)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

export default function AssignmentForm({ assignment, onSave, onCancel }) {
  const { users } = useAuth()
  const students = users.filter((u) => u.role === 'student')

  const [form, setForm] = useState({
    title: assignment?.title ?? '',
    description: assignment?.description ?? '',
    dueDate: assignment?.dueDate ?? '',
    driveLink: assignment?.driveLink ?? '',
  })
  const [mode, setMode] = useState(
    assignment && assignment.assignedTo !== 'all' ? 'selected' : 'all'
  )
  const [selected, setSelected] = useState(
    assignment && Array.isArray(assignment.assignedTo) ? assignment.assignedTo : []
  )
  const [errors, setErrors] = useState({})

  const setField = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const toggleStudent = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.dueDate) e.dueDate = 'Due date is required'
    if (!isValidUrl(form.driveLink)) e.driveLink = 'Enter a valid link starting with http(s)://'
    if (mode === 'selected' && selected.length === 0) e.students = 'Select at least one student'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      assignedTo: mode === 'all' ? 'all' : selected,
    })
  }

  const inputCls =
    'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'
  const errCls = 'mt-1 text-xs text-red-600'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
      onClick={onCancel}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        noValidate
        className="w-full max-w-lg rounded-xl bg-white dark:bg-slate-800 p-6 shadow-xl"
      >
        <h2 id="form-title" className="text-lg font-semibold text-slate-900">
          {assignment ? 'Edit assignment' : 'New assignment'}
        </h2>

        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="title" className="text-sm font-medium text-slate-700">Title</label>
            <input id="title" name="title" value={form.title} onChange={setField} className={inputCls} />
            {errors.title && <p className={errCls}>{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="description" className="text-sm font-medium text-slate-700">Description</label>
            <textarea
              id="description" name="description" rows={3}
              value={form.description} onChange={setField} className={inputCls}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="dueDate" className="text-sm font-medium text-slate-700">Due date</label>
              <input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={setField} className={inputCls} />
              {errors.dueDate && <p className={errCls}>{errors.dueDate}</p>}
            </div>
            <div>
              <label htmlFor="driveLink" className="text-sm font-medium text-slate-700">Drive link</label>
              <input
                id="driveLink" name="driveLink" placeholder="https://drive.google.com/..."
                value={form.driveLink} onChange={setField} className={inputCls}
              />
              {errors.driveLink && <p className={errCls}>{errors.driveLink}</p>}
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-slate-700">Assign to</legend>
            <div className="mt-2 flex gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input type="radio" name="mode" checked={mode === 'all'} onChange={() => setMode('all')} />
                All students
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="mode" checked={mode === 'selected'} onChange={() => setMode('selected')} />
                Selected students
              </label>
            </div>

            {mode === 'selected' && (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {students.map((s) => (
                  <label key={s.id} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selected.includes(s.id)}
                      onChange={() => toggleStudent(s.id)}
                    />
                    {s.name}
                  </label>
                ))}
              </div>
            )}
            {errors.students && <p className={errCls}>{errors.students}</p>}
          </fieldset>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button" onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
          >
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700">
            {assignment ? 'Save changes' : 'Create assignment'}
          </button>
        </div>
      </form>
    </div>
  )
}