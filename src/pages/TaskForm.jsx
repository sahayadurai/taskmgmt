import { useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from '../hooks/useForm'

const priorities = ['High', 'Medium', 'Low']
const statuses = ['Todo', 'In Progress', 'Done']

const validateTask = (values) => {
  const errors = {}

  if (!values.title.trim()) {
    errors.title = 'Title is required.'
  } else if (values.title.length < 5) {
    errors.title = 'Title must be at least 5 characters.'
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.'
  } else if (values.description.length < 10) {
    errors.description = 'Description must be at least 10 characters.'
  }

  if (!values.dueDate) {
    errors.dueDate = 'Due date is required.'
  }

  if (!values.priority) {
    errors.priority = 'Priority is required.'
  }

  if (!values.status) {
    errors.status = 'Status is required.'
  }

  return errors
}

export default function TaskForm({ tasks = [], onSubmit }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const editing = Boolean(id)
  const task = tasks.find((item) => item.id === id)

  const initialValues = useMemo(
    () => ({
      title: task?.title || '',
      description: task?.description || '',
      dueDate: task?.dueDate || '',
      priority: task?.priority || 'Medium',
      status: task?.status || 'Todo',
    }),
    [task],
  )

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, resetForm } =
    useForm(initialValues, validateTask, (submittedValues) => {
      const preparedTask = {
        ...submittedValues,
        id: editing ? id : crypto.randomUUID?.() || String(Date.now()),
        createdAt: task?.createdAt || new Date().toISOString().slice(0, 10),
      }
      onSubmit(preparedTask)
      navigate('/')
    })

  useEffect(() => {
    if (editing && task) {
      resetForm(initialValues)
    }
  }, [editing, task, initialValues, resetForm])

  if (editing && !task) {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Task not found</h2>
          <p className="mt-3 text-slate-600">The task you are trying to edit does not exist.</p>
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

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">{editing ? 'Edit Task' : 'Create Task'}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {editing ? 'Update the task details and save your changes.' : 'Fill out the form to create a new task.'}
        </p>
      </div>

      <form className="space-y-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-6 lg:grid-cols-2">
          <label className="space-y-3 text-sm font-semibold text-slate-700">
            <span>Title</span>
            <input
              name="title"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Task title"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
            />
            {touched.title && errors.title && (
              <span className="text-sm text-rose-600">{errors.title}</span>
            )}
          </label>

          <label className="space-y-3 text-sm font-semibold text-slate-700">
            <span>Due date</span>
            <input
              type="date"
              name="dueDate"
              value={values.dueDate}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
            />
            {touched.dueDate && errors.dueDate && (
              <span className="text-sm text-rose-600">{errors.dueDate}</span>
            )}
          </label>

          <label className="space-y-3 text-sm font-semibold text-slate-700">
            <span>Priority</span>
            <select
              name="priority"
              value={values.priority}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
            >
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
            {touched.priority && errors.priority && (
              <span className="text-sm text-rose-600">{errors.priority}</span>
            )}
          </label>

          <label className="space-y-3 text-sm font-semibold text-slate-700">
            <span>Status</span>
            <select
              name="status"
              value={values.status}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {touched.status && errors.status && (
              <span className="text-sm text-rose-600">{errors.status}</span>
            )}
          </label>

          <label className="col-span-full space-y-3 text-sm font-semibold text-slate-700">
            <span>Description</span>
            <textarea
              name="description"
              rows="5"
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="What needs to be done?"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
            />
            {touched.description && errors.description && (
              <span className="text-sm text-rose-600">{errors.description}</span>
            )}
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800" type="submit">
            {editing ? 'Save changes' : 'Create task'}
          </button>
          <button
            type="button"
            className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}
