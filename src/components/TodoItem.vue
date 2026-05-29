<script setup>
import { ref } from 'vue'

const props = defineProps({
  todo: { type: Object, required: true }
})
const emit = defineEmits(['update', 'delete'])

const editing = ref(false)
const editTitle = ref('')
const updating = ref(false)

function startEdit() {
  editTitle.value = props.todo.title
  editing.value = true
}

function cancelEdit() {
  editing.value = false
  editTitle.value = ''
}

async function saveEdit() {
  const trimmed = editTitle.value.trim()
  if (!trimmed || updating.value) return
  updating.value = true
  emit('update', props.todo.id, { title: trimmed })
  editing.value = false
  editTitle.value = ''
  updating.value = false
}

async function toggleCompleted() {
  updating.value = true
  emit('update', props.todo.id, { completed: !props.todo.is_completed })
  updating.value = false
}

async function handleDelete() {
  if (updating.value) return
  updating.value = true
  emit('delete', props.todo.id)
}
</script>

<template>
  <li class="todo-item" :class="{ completed: todo.is_completed }">
    <button
      class="todo-check"
      :class="{ checked: todo.is_completed }"
      @click="toggleCompleted"
      :disabled="updating"
    >
      <svg v-if="todo.is_completed" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </button>

    <div class="todo-body">
      <template v-if="editing">
        <input
          v-model="editTitle"
          class="todo-edit-input"
          @keyup.enter="saveEdit"
          @keyup.escape="cancelEdit"
          @blur="saveEdit"
          ref="editInput"
          maxlength="200"
          autofocus
        />
      </template>
      <template v-else>
        <span class="todo-title" @dblclick="startEdit">{{ todo.title }}</span>
      </template>
    </div>

    <div class="todo-actions">
      <button
        v-if="!editing"
        class="todo-action-btn edit-btn"
        @click="startEdit"
        title="Edit"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      </button>
      <button
        class="todo-action-btn delete-btn"
        @click="handleDelete"
        :disabled="updating"
        title="Delete"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--surface-alt);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  transition: border-color 0.2s, opacity 0.3s;
}

.todo-item:hover {
  border-color: var(--border);
}

.todo-item.completed {
  opacity: 0.55;
}

.todo-check {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid var(--border);
  background: transparent;
  color: var(--success);
  flex-shrink: 0;
  transition: background 0.2s, border-color 0.2s;
}

.todo-check:hover:not(:disabled) {
  border-color: var(--success);
  background: rgba(74, 222, 128, 0.1);
}

.todo-check.checked {
  background: var(--success);
  border-color: var(--success);
  color: var(--surface-alt);
}

.todo-body {
  flex: 1;
  min-width: 0;
}

.todo-title {
  display: block;
  font-size: 15px;
  cursor: default;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: var(--text-muted);
}

.todo-edit-input {
  width: 100%;
  padding: 4px 8px;
  background: var(--surface);
  border: 1px solid var(--primary);
  border-radius: 4px;
  color: var(--text);
  font-size: 15px;
}

.todo-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.todo-action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  background: transparent;
  color: var(--text-muted);
  transition: background 0.2s, color 0.2s;
}

.todo-action-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.edit-btn:hover:not(:disabled) {
  background: rgba(124, 92, 252, 0.15);
  color: var(--primary);
}

.delete-btn:hover:not(:disabled) {
  background: rgba(248, 113, 113, 0.15);
  color: var(--danger);
}
</style>
