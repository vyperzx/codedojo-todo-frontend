const STORAGE_KEY = 'todos'

let nextId = 1

function load() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  const todos = JSON.parse(raw)
  nextId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1
  return todos
}

function save(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export async function fetchTodos() {
  await delay()
  return load()
}

export async function createTodo(title) {
  await delay()
  const todos = load()
  const todo = { id: nextId++, title, completed: false, createdAt: new Date().toISOString() }
  todos.push(todo)
  save(todos)
  return todo
}

export async function updateTodo(id, fields) {
  await delay()
  const todos = load()
  const index = todos.findIndex(t => t.id === id)
  if (index === -1) throw new Error('Todo not found')
  todos[index] = { ...todos[index], ...fields }
  save(todos)
  return todos[index]
}

export async function deleteTodo(id) {
  await delay()
  const todos = load()
  const filtered = todos.filter(t => t.id !== id)
  if (filtered.length === todos.length) throw new Error('Todo not found')
  save(filtered)
}
