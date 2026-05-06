<script setup lang="ts">
import { ref, computed, inject, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import CreationModal from '../components/CreationModal.vue'
import type { TodoDataType, TodoMeta } from '../types'

const router = useRouter()

// ── Injected state from App.vue ────────────────────────────────────────────
const todoData    = inject<Ref<TodoDataType[]>>('todoData')!
const todoMeta    = inject<Ref<TodoMeta>>('todoMeta')!
const pageNo      = inject<Ref<number>>('pageNo')!
const checkedIds  = inject<Ref<Set<string>>>('checkedIds')!
const updatePageNo = inject<(fn: (prev: number) => number) => void>('updatePageNo')!

// ── Local state ────────────────────────────────────────────────────────────
const showCreationModal = ref(false)
const searchQuery       = ref('')
const filterMode        = ref<'all' | 'completed'>('all')

// ── Computed filtered list ─────────────────────────────────────────────────
const filteredTodos = computed(() =>
  todoData.value.filter((todo) => {
    const matchesSearch = todo.name
      .toUpperCase()
      .includes(searchQuery.value.toUpperCase())
    const isCompleted =
      todo.status === 'DONE' || checkedIds.value.has(todo.id)
    return filterMode.value === 'completed'
      ? matchesSearch && isCompleted
      : matchesSearch
  }),
)

// ── Handlers ───────────────────────────────────────────────────────────────
function toggleCheck(e: Event, id: string) {
  e.stopPropagation()
  const next = new Set(checkedIds.value)
  next.has(id) ? next.delete(id) : next.add(id)
  checkedIds.value = next
}

function handlePagination(direction: 'prev' | 'next') {
  if (direction === 'prev' && todoMeta.value.hasPreviousPage) {
    updatePageNo((p) => p - 1)
  } else if (direction === 'next' && todoMeta.value.hasNextPage) {
    updatePageNo((p) => p + 1)
  }
}
</script>

<template>
  <!-- Backdrop + modal -->
  <div v-if="showCreationModal" class="backdrop" @click.self="showCreationModal = false">
    <CreationModal @close="showCreationModal = false" />
  </div>

  <section id="todo-app" class="container">
    <!-- Header -->
    <header id="app-header">
      <header id="nested-app-header">
        <h2>Todo List</h2>
        <span id="plus-icon" class="icon" @click="showCreationModal = true">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </header>

      <nav>
        <div id="search-bar">
          <span id="search-icon" class="icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input v-model="searchQuery" type="text" placeholder="Search todo" />
        </div>

        <div id="filter">
          <button
            id="all"
            class="filter-btn"
            :class="{ active: filterMode === 'all' }"
            @click="filterMode = 'all'"
          >All</button>
          <button
            id="completed"
            class="filter-btn"
            :class="{ active: filterMode === 'completed' }"
            @click="filterMode = 'completed'"
          >Completed</button>
        </div>
      </nav>
    </header>

    <!-- Todo list -->
    <section id="todo-list">
      <div
        v-for="todo in filteredTodos"
        :key="todo.id"
        class="todo"
        :data-id="todo.id"
        @click="router.push(`/todos/${todo.id}`)"
      >
        <label @click.stop>
          <input
            type="checkbox"
            :checked="todo.status === 'DONE' || checkedIds.has(todo.id)"
            @click="(e) => toggleCheck(e, todo.id)"
          />
          <span class="todo-title">{{ todo.name }}</span>
        </label>

        <span class="icon">
          <!-- Trash icon -->
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6" /><path d="M14 11v6" />
            <path d="M9 6V4h6v2" />
          </svg>
        </span>
      </div>
    </section>

    <!-- Pagination -->
    <section id="pagination-controls">
      <div id="page-tracker">
        Page {{ pageNo }} of {{ todoMeta.totalPages }}
      </div>

      <div id="page-navigator">
        <span class="navigators" @click="handlePagination('prev')">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </span>
        <span id="page-number">{{ todoMeta.page }}</span>
        <span class="navigators" @click="handlePagination('next')">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </span>
      </div>
    </section>
  </section>
</template>
