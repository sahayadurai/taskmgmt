import { Link } from 'react-router-dom'

export default function TaskTable({ tasks, sortBy, sortOrder, onSort }) {
  const headers = [
    { label: 'Title', field: 'title' },
    { label: 'Due Date', field: 'dueDate' },
    { label: 'Priority', field: 'priority' },
    { label: 'Status', field: 'status' },
    { label: 'Actions', field: null },
  ]

  const renderSortIndicator = (field) => {
    if (field !== sortBy) return null
    return sortOrder === 'asc' ? '▲' : '▼'
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
      <table className="min-w-full text-left text-sm text-slate-700">
        <thead className="bg-slate-50">
          <tr>
            {headers.map(({ label, field }) => (
              <th
                key={label}
                onClick={() => field && onSort(field)}
                className={`px-5 py-4 font-semibold text-slate-600 ${field ? 'cursor-pointer select-none' : ''}`}
              >
                <div className="flex items-center gap-2">
                  {label}
                  {renderSortIndicator(field) && (
                    <span className="text-xs text-slate-400">{renderSortIndicator(field)}</span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="5" className="px-6 py-12 text-center text-sm text-slate-500">
                No tasks match the current filters.
              </td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <div className="font-semibold text-slate-900">{task.title}</div>
                  <div className="mt-1 text-sm text-slate-500">{task.description}</div>
                </td>
                <td className="px-5 py-4 text-slate-700">{task.dueDate}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    task.priority === 'High'
                      ? 'bg-red-100 text-red-700'
                      : task.priority === 'Medium'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {task.priority}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    task.status === 'Done'
                      ? 'bg-emerald-100 text-emerald-700'
                      : task.status === 'In Progress'
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-sky-100 text-sky-700'
                  }`}>
                    {task.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`/edit/${task.id}`}
                      className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Edit
                    </Link>
                    <Link
                      to={`/delete/${task.id}`}
                      className="inline-flex items-center justify-center rounded-2xl bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
                    >
                      Delete
                    </Link>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
