<script setup lang="ts">
import { ref, inject } from 'vue'
import type { TodoDataType } from '../types'

const emit = defineEmits<{ close: [] }>()

const createTodo = inject<(payload: TodoDataType) => Promise<TodoDataType>>('createTodo')!

const title = ref('')
const description = ref('')
const priority = ref<'LOW' | 'MEDIUM' | 'HIGH'>('LOW')

function selectPriority(p: 'LOW' | 'MEDIUM' | 'HIGH') {
  priority.value = p
}

async function handleCreation() {
  if (!title.value.trim()) return
  try {
    await createTodo({
      name: title.value,
      description: description.value,
      id: crypto.randomUUID(),
      start: null,
      end: null,
      duration: 0,
      priority: priority.value,
      status: 'IN_PROGRESS',
      archived: false,
      isDefault: false,
      parentId: null,
      children: '[]',
      owner: crypto.randomUUID(),
      tags: '',
      completedAt: null,
      createdAt: String(Date.now()),
      updatedAt: String(Date.now()),
    })
  } catch (error) {
    console.error(`Error: ${error}`)
  }
  emit('close')
}

function cancel() {
  title.value = ''
  description.value = ''
  priority.value = 'LOW'
  emit('close')
}
</script>

<template>
  <div class="modal container" id="creation-modal">
    <h2>Create New Todo</h2>

    <form id="creation-form" @submit.prevent="handleCreation">
      <input v-model="title" type="text" placeholder="Title" />
      <textarea v-model="description" placeholder="Description"></textarea>
    </form>

    <div id="priority-section">
      <h3>Priority</h3>
      <div id="priority-input">
        <div
          class="priority-btn"
          :class="{ selected: priority === 'LOW' }"
          @click="selectPriority('LOW')"
        >LOW</div>
        <div
          class="priority-btn"
          :class="{ selected: priority === 'MEDIUM' }"
          @click="selectPriority('MEDIUM')"
        >MEDIUM</div>
        <div
          class="priority-btn"
          :class="{ selected: priority === 'HIGH' }"
          @click="selectPriority('HIGH')"
        >HIGH</div>
      </div>
    </div>

    <section class="modal-btns operations-btns">
      <button type="button" @click="cancel">Cancel</button>
      <button type="submit" form="creation-form">Create</button>
    </section>
  </div>
</template>
