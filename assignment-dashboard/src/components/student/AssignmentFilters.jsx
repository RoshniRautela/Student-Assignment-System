const selectCls =
  'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:focus:ring-indigo-400'

export default function AssignmentFilters({ filters, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value })

  return (
    <div className="mb-4 grid gap-3 sm:grid-cols-3">
      <div>
        <label htmlFor="search" className="sr-only">Search assignments</label>
        <input
          id="search" type="search" placeholder="Search by title..."
          value={filters.query} onChange={set('query')}
          className={`${selectCls} w-full`}
        />
      </div>
      <div>
        <label htmlFor="status" className="sr-only">Filter by status</label>
        <select id="status" value={filters.status} onChange={set('status')} className={`${selectCls} w-full`}>
          <option value="all">All statuses</option>
          <option value="pending">Not submitted</option>
          <option value="submitted">Submitted</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>
      <div>
        <label htmlFor="sort" className="sr-only">Sort by due date</label>
        <select id="sort" value={filters.sort} onChange={set('sort')} className={`${selectCls} w-full`}>
          <option value="due-asc">Due date: earliest first</option>
          <option value="due-desc">Due date: latest first</option>
        </select>
      </div>
    </div>
  )
}