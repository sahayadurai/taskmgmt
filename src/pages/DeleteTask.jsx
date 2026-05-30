import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function DeleteTask({ tasks, deleteTask }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const task = useMemo(() => tasks.find((item) => item.id === id), [tasks, id])

  if (!task) {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Task not found</h2>
          <p className="mt-3 text-slate-600">The task you are trying to delete could not be found.</p>
          <button
            className="mt-6 inline-flex rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            onClick={() => navigate('/')}
          >
            Back to tasks
          </button>
        </div>
      </section>
    )
  }

  const handleConfirm = () => {
    deleteTask(id)
    navigate('/')
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Delete Task</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Confirm removal of this task from your list.</p>
      </div>
      <div className="rounded-3xl border border-rose-200 bg-rose-50/80 p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-rose-900">Delete task?</h2>
        <p className="mt-3 text-slate-700">
          <strong>{task.title}</strong> will be removed permanently. This action cannot be reversed.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="rounded-2xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
            onClick={handleConfirm}
          >
            Confirm delete
          </button>
          <button
            className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </div>
    </section>
  )
}
