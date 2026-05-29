<script setup>
import TodoItem from './TodoItem.vue'

defineProps({ todos: { type: Array, required: true } })
const emit = defineEmits(['update', 'delete'])
</script>

<template>
  <ul v-if="todos.length" class="todo-list">
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @update="emit('update', $event.id, $event.fields)"
      @delete="emit('delete', $event)"
    />
  </ul>
  <div v-else class="empty-state">
    <p>No todos yet. Add one above!</p>
  </div>
</template>

<style scoped>
.todo-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.empty-state {
  text-align: center;
  padding: 32px 0;
  color: var(--text-muted);
  font-size: 14px;
}
</style>
