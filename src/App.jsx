import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import { useTasks } from './hooks/useTasks'
import Home from './pages/Home'
import TaskForm from './pages/TaskForm'
import DeleteTask from './pages/DeleteTask'
import NotFound from './pages/NotFound'

function App() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks()

  return (
    <BrowserRouter>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Task Management App
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Manage tasks with routing, forms, tables, search, and pagination.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'border-slate-300 bg-slate-100 text-slate-900'
                    : 'border-transparent text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/create"
              className={({ isActive }) =>
                `rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'border-slate-300 bg-slate-100 text-slate-900'
                    : 'border-transparent text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              Create
            </NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home tasks={tasks} />} />
            <Route path="/create" element={<TaskForm onSubmit={addTask} />} />
            <Route path="/edit/:id" element={<TaskForm tasks={tasks} onSubmit={updateTask} />} />
            <Route path="/delete/:id" element={<DeleteTask tasks={tasks} deleteTask={deleteTask} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
