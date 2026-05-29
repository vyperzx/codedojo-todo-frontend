<script setup>
import { ref, onMounted } from 'vue'
import * as api from '../api/todoApi.js'
import TodoForm from './TodoForm.vue'
import TodoList from './TodoList.vue'

const todos = ref([])
const loading = ref(true)
const error = ref('')

const name = import.meta.env.VITE_USER_NAME

async function loadTodos() {
  loading.value = true
  error.value = ''
  try {
    todos.value = await api.fetchTodos()
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

async function handleCreate(title) {
  try {
    const todo = await api.createTodo(title)
    todos.value.unshift(todo)
  } catch (e) {
    error.value = e.message
  }
}

async function handleUpdate(id, fields) {
  try {
    const updated = await api.updateTodo(id, fields)
    const index = todos.value.findIndex(t => t.id === id)
    if (index !== -1) todos.value[index] = updated
  } catch (e) {
    error.value = e.message
  }
}

async function handleDelete(id) {
  try {
    await api.deleteTodo(id)
    todos.value = todos.value.filter(t => t.id !== id)
  } catch (e) {
    error.value = e.message
  }
}

onMounted(loadTodos)
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1 class="app-title">{{name}}'s todos</h1>
      <p class="app-subtitle">stay organized, stay cool</p>
    </header>

    <div class="app-card">
      <TodoForm @create="handleCreate" />

      <div v-if="loading" class="state-msg">Loading...</div>
      <div v-else-if="error" class="state-msg state-error">{{ error }}</div>
      <TodoList
        v-else
        :todos="todos"
        @update="handleUpdate"
        @delete="handleDelete"
      />
    </div>

    <footer class="app-footer">
      <span>{{ todos.length }} {{ todos.length === 1 ? 'item' : 'items' }}</span>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  width: 100%;
  max-width: 540px;
}

.app-header {
  text-align: center;
  margin-bottom: 32px;
}

.app-title {
  font-size: 48px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -1.5px;
}

.app-subtitle {
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 400;
  margin-top: 4px;
}

.app-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.app-footer {
  text-align: center;
  margin-top: 20px;
  color: var(--text-muted);
  font-size: 13px;
}

.state-msg {
  text-align: center;
  padding: 32px 0;
  color: var(--text-muted);
  font-size: 14px;
}

.state-error {
  color: var(--danger);
}
</style>
