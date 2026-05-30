import { useEffect, useState } from 'react'

const STORAGE_KEY = 'taskmgmt.tasks'

const sampleTasks = [
  {
    id: '1',
    title: 'Design landing page',
    description: 'Create wireframes and review branding guidelines.',
    dueDate: '2026-06-12',
    priority: 'High',
    status: 'Todo',
    createdAt: '2026-05-24',
  },
  {
    id: '2',
    title: 'Write user stories',
    description: 'Capture the key flows for the new task manager.',
    dueDate: '2026-06-18',
    priority: 'Medium',
    status: 'In Progress',
    createdAt: '2026-05-25',
  },
  {
    id: '3',
    title: 'Implement search',
    description: 'Add task search and filtering to the task table.',
    dueDate: '2026-06-20',
    priority: 'Low',
    status: 'Done',
    createdAt: '2026-05-26',
  },
]

function parseTasks(value) {
  try {
    return JSON.parse(value) || []
  } catch (error) {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? parseTasks(stored) : sampleTasks
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    setTasks((current) => [task, ...current])
  }

  const updateTask = (task) => {
    setTasks((current) => current.map((item) => (item.id === task.id ? task : item)))
  }

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
  }
}
