<script setup lang="ts">
import { ref, provide, onMounted, watch } from 'vue'
import { RouterView } from 'vue-router'
import Loader from './components/Loader.vue'
import type { TodoDataType, TodoMeta } from './types'

// ── State ──────────────────────────────────────────────────────────────────
const loading = ref(true)
const todoData = ref<TodoDataType[]>([])
const todoMeta = ref<TodoMeta>({
  page: 1,
  totalPages: 1,
  hasNextPage: false,
  hasPreviousPage: false,
})
const pageNo = ref(1)
// Track which todo ids have been checked in the current session
const checkedIds = ref<Set<string>>(new Set())

// ── API ────────────────────────────────────────────────────────────────────
async function getPosts() {
  try {
    const response = await fetch(
      `https://api.oluwasetemi.dev/tasks?page=${pageNo.value}&limit=10`,
    )
    const { data, meta } = await response.json()
    todoData.value = data
    todoMeta.value = meta
  } catch (error) {
    console.error('Error fetching data:', error)
  } finally {
    loading.value = false
  }
}

async function createTodo(payload: Omit<TodoDataType, never>): Promise<TodoDataType> {
  const response = await fetch('https://api.oluwasetemi.dev/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data: TodoDataType = await response.json()
  // Prepend to list and keep max 10
  todoData.value = [data, ...todoData.value.slice(0, 9)]
  return data
}

// ── Watchers ───────────────────────────────────────────────────────────────
watch(pageNo, () => getPosts())

onMounted(() => getPosts())

// ── Provide (consumed by Home.vue, TodoDetails.vue, CreationModal.vue) ─────
provide('todoData', todoData)
provide('todoMeta', todoMeta)
provide('pageNo', pageNo)
provide('loading', loading)
provide('checkedIds', checkedIds)
provide('getPosts', getPosts)
provide('createTodo', createTodo)
provide('updatePageNo', (fn: (prev: number) => number) => {
  pageNo.value = fn(pageNo.value)
})
</script>

<template>
  <Loader v-if="loading" />
  <RouterView v-else />
</template>
