<script setup>
import { ref } from 'vue'

const emit = defineEmits(['create'])
const title = ref('')
const submitting = ref(false)

async function handleSubmit() {
  const trimmed = title.value.trim()
  if (!trimmed || submitting.value) return
  submitting.value = true
  await emit('create', trimmed)
  title.value = ''
  submitting.value = false
}
</script>

<template>
  <form class="todo-form" @submit.prevent="handleSubmit">
    <input
      v-model="title"
      class="todo-input"
      type="text"
      placeholder="What needs to be done?"
      maxlength="200"
    />
    <button
      class="todo-add-btn"
      :disabled="!title.trim() || submitting"
      type="submit"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    </button>
  </form>
</template>

<style scoped>
.todo-form {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.todo-input {
  flex: 1;
  padding: 12px 16px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-size: 15px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.todo-input::placeholder {
  color: var(--text-muted);
}

.todo-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-glow);
}

.todo-add-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: #fff;
  flex-shrink: 0;
  transition: background 0.2s, transform 0.1s;
}

.todo-add-btn:hover:not(:disabled) {
  background: #6a4ae0;
  transform: scale(1.05);
}

.todo-add-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.todo-add-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
