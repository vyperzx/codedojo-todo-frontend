const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'

export async function fetchTodos() {
  const res = await fetch(`${BASE_URL}/api/tasks`)
  if (!res.ok) throw new Error('Failed to fetch todos')
  const data = await res.json()
  return Array.isArray(data) ? data : unwrap(data)
}

function unwrap(data) {
  return data && typeof data === 'object' && 'data' in data ? data.data : data
}

export async function createTodo(title) {
  const res = await fetch(`${BASE_URL}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  if (!res.ok) throw new Error('Failed to create todo')
  return unwrap(await res.json())
}

export async function updateTodo(id, fields) {
  const body = {}
  if (fields?.title !== undefined) body.title = fields.title
  if (fields?.completed !== undefined) body.is_completed = fields.completed
  if (fields?.description !== undefined) body.description = fields.description

  const res = await fetch(`${BASE_URL}/api/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error('Failed to update todo')
  return unwrap(await res.json())
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/api/tasks/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Failed to delete todo')
}
