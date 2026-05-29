import * as mock from './mockTodoApi.js'

const USE_MOCK = true

// When USE_MOCK is false, replace the exports below with real fetch calls.
// Example:
//   export async function fetchTodos() {
//     const res = await fetch('/api/todos')
//     if (!res.ok) throw new Error('Failed to fetch todos')
//     return res.json()
//   }

export const fetchTodos = mock.fetchTodos
export const createTodo = mock.createTodo
export const updateTodo = mock.updateTodo
export const deleteTodo = mock.deleteTodo
