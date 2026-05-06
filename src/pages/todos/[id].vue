<script setup lang="ts">
import { computed, inject, type Ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { TodoDataType } from '../../types'

const route = useRoute()
const router = useRouter()

const todoData = inject<Ref<TodoDataType[]>>('todoData')!

const todo = computed(() =>
  todoData.value.find((t) => t.id === route.params.id) ?? null,
)

function convertTime(time: string | null) {
  if (!time) return '—'
  return new Date(time).toLocaleString()
}
</script>

<template>
  <section id="details-container" class="container">
    <header>
      <div id="navigate-back" @click="router.back()">
        <!-- ArrowLeft icon -->
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      </div>
      <h2>Todo details</h2>
      <span class="filler"></span>
    </header>

    <template v-if="todo">
      <section id="todo-details">
        <header id="main-details">
          <h2>{{ todo.name }}</h2>
          <p>{{ todo.description }}</p>
        </header>

        <section id="extra-details">
          <div class="details">
            <h3>PRIORITY</h3>
            <p>{{ todo.priority }}</p>
          </div>
          <div class="details">
            <h3>COMPLETED AT</h3>
            <p>{{ convertTime(todo.completedAt) }}</p>
          </div>
          <div class="details">
            <h3>CREATED AT</h3>
            <p>{{ convertTime(todo.createdAt) }}</p>
          </div>
          <div class="details">
            <h3>LAST UPDATED</h3>
            <p>{{ convertTime(todo.updatedAt) }}</p>
          </div>
        </section>
      </section>

      <section class="operations-btns">
        <button>Edit</button>
        <button>Delete</button>
      </section>
    </template>

    <p v-else>Todo not found.</p>
  </section>
</template>
