<template>
  <div class="max-w-[600px] mx-auto my-8 p-8 bg-white rounded-lg shadow-md">
    <h1 class="text-2xl font-bold mb-6 text-gray-800">Todo List</h1>
    <div class="flex gap-4 mb-6">
      <el-input
        v-model="newTitle"
        placeholder="Add a new todo..."
        @keyup.enter="handleAdd"
        class="flex-1"
      />
      <el-button type="primary" @click="handleAdd">Add Todo</el-button>
    </div>

    <el-table :data="todos" style="width: 100%" class="mt-4">
      <el-table-column label="Completed" width="120">
        <template #default="{ row }">
          <el-checkbox
            :model-value="row.completed"
            @change="handleToggle(row as Todo)"
          />
        </template>
      </el-table-column>
      <el-table-column label="Title">
        <template #default="{ row }">
          <el-input
            v-if="editingId === row.id"
            v-model="editingTitle"
            @keyup.enter="handleSave(row.id)"
            class="w-full"
          />
          <span v-else @click="startEdit(row as Todo)" class="cursor-pointer">{{ row.title }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Actions" width="180">
        <template #default="{ row }">
          <el-button
            size="small"
            @click="editingId === row.id ? handleSave(row.id) : startEdit(row as Todo)"
          >{{ editingId === row.id ? 'Save' : 'Edit' }}</el-button>
          <el-button
            size="small"
            type="danger"
            @click="handleDelete(row.id)"
          >Delete</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Todo } from '~/types/todo'

const { data: todosData, refresh } = await useFetch<Todo[]>('/api/todos')
const todos = computed(() => todosData.value || [])

const newTitle = ref('')
const editingId = ref<number | null>(null)
const editingTitle = ref('')

const handleAdd = async () => {
  if (!newTitle.value.trim()) return
  await $fetch('/api/todos', {
    method: 'POST',
    body: { title: newTitle.value.trim() },
  })
  newTitle.value = ''
  await refresh()
}

const handleToggle = async (row: Todo) => {
  await $fetch('/api/todos', {
    method: 'PUT',
    body: { id: row.id, completed: !row.completed },
  })
  await refresh()
}

const startEdit = (row: Todo) => {
  editingId.value = row.id
  editingTitle.value = row.title
}

const handleSave = async (id: number) => {
  if (editingId.value !== id) return
  if (editingTitle.value.trim()) {
    await $fetch('/api/todos', {
      method: 'PUT',
      body: { id, title: editingTitle.value.trim() },
    })
  }
  editingId.value = null
  editingTitle.value = ''
  await refresh()
}

const handleDelete = async (id: number) => {
  await $fetch(`/api/todos?id=${id}`, {
    method: 'DELETE',
  })
  await refresh()
}
</script>

