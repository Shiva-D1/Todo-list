import { useState } from 'react'

const STORAGE_KEY = 'my_react_todos'

const FILTERS = ['All', 'Active', 'Completed']

export default function App() {
  
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [text, setText] = useState('')
  const [filter, setFilter] = useState('All')


  function updateTodos(newTodos) {
    setTodos(newTodos)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    updateTodos([...todos, { id: Date.now(), text: trimmed, completed: false }])
    setText('')
  }

  function toggleTodo(id) {
    updateTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    updateTodos(todos.filter((todo) => todo.id !== id))
  }

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'Active') return !todo.completed
    if (filter === 'Completed') return todo.completed
    return true
  })

  const remaining = todos.filter((todo) => !todo.completed).length

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/70 transition-shadow sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
          To-Do List
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {remaining} task{remaining === 1 ? '' : 's'} left
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new task..."
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 active:bg-indigo-800"
          >
            Add
          </button>
        </form>

        <div className="mt-5 flex gap-2">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                filter === option
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <ul className="mt-5 space-y-2">
          {visibleTodos.length === 0 && (
            <li className="rounded-lg border border-dashed border-slate-200 py-8 text-center text-sm text-slate-400">
              {todos.length === 0 ? 'No tasks yet.' : 'Nothing here.'}
            </li>
          )}

          {visibleTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <span
                onClick={() => toggleTodo(todo.id)}
                className={`min-w-0 flex-1 cursor-pointer break-words transition ${
                  todo.completed
                    ? 'text-slate-400 line-through'
                    : 'text-slate-700'
                }`}
              >
                {todo.text}
              </span>
              <button
                type="button"
                onClick={() => deleteTodo(todo.id)}
                className="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-slate-400 transition hover:bg-red-50 hover:text-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
