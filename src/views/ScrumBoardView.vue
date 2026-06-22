<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const columns = ref({
  todo: [
    { id: 1, title: 'Design new homepage', tag: 'Design', tagColor: 'bg-purple-500', avatar: 'S' },
    { id: 2, title: 'Write API documentation', tag: 'Docs', tagColor: 'bg-blue-500', avatar: 'J' },
    { id: 3, title: 'Fix login bug on mobile', tag: 'Bug', tagColor: 'bg-red-500', avatar: 'A' }
  ],
  inProgress: [
    { id: 4, title: 'Implement user dashboard', tag: 'Feature', tagColor: 'bg-green-500', avatar: 'S' },
    { id: 5, title: 'Database optimization', tag: 'Backend', tagColor: 'bg-yellow-500', avatar: 'M' }
  ],
  done: [
    { id: 6, title: 'Setup CI/CD pipeline', tag: 'DevOps', tagColor: 'bg-teal', avatar: 'D' },
    { id: 7, title: 'Code review PR #42', tag: 'Review', tagColor: 'bg-cyan-500', avatar: 'J' }
  ]
})

const columnNames = { todo: 'scrumBoard.todo', inProgress: 'scrumBoard.inProgress', done: 'scrumBoard.done' }
const columnColors = { todo: 'bg-blue-500', inProgress: 'bg-yellow-500', done: 'bg-green-500' }

let nextId = 8
const showAddModal = ref(false)
const addColumn = ref('todo')
const newTitle = ref('')

function openAdd(col) {
  addColumn.value = col
  newTitle.value = ''
  showAddModal.value = true
}

function addTask() {
  if (!newTitle.value.trim()) return
  columns.value[addColumn.value].push({
    id: nextId++, title: newTitle.value.trim(), tag: 'New', tagColor: 'bg-teal', avatar: 'S'
  })
  showAddModal.value = false
}

function removeTask(col, id) {
  columns.value[col] = columns.value[col].filter(t => t.id !== id)
}

let draggedTask = null
let draggedFrom = null

function onDragStart(task, col) {
  draggedTask = task
  draggedFrom = col
}

function onDragOver(e) { e.preventDefault() }

function onDrop(col) {
  if (!draggedTask || draggedFrom === col) return
  columns.value[draggedFrom] = columns.value[draggedFrom].filter(t => t.id !== draggedTask.id)
  columns.value[col].push(draggedTask)
  draggedTask = null
  draggedFrom = null
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('scrumBoard.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('scrumBoard.title') }}</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="(tasks, col) in columns" :key="col"
        class="bg-gray-800 rounded-lg overflow-hidden"
        @dragover="onDragOver" @drop="() => onDrop(col)">
        <!-- Column Header -->
        <div class="px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div :class="[columnColors[col], 'w-2.5 h-2.5 rounded-full']"></div>
            <span class="text-sm text-white font-medium">{{ t(columnNames[col]) }}</span>
            <span class="text-xs text-white/30 bg-white/10 px-1.5 py-0.5 rounded">{{ tasks.length }}</span>
          </div>
          <button @click="openAdd(col)" class="w-6 h-6 flex items-center justify-center rounded text-white/40 hover:text-white hover:bg-white/10">
            <i class="fa fa-plus text-xs"></i>
          </button>
        </div>

        <!-- Tasks -->
        <div class="p-3 space-y-2 min-h-[200px]">
          <div v-for="task in tasks" :key="task.id"
            draggable="true" @dragstart="onDragStart(task, col)"
            class="bg-white/5 rounded-lg p-3 cursor-grab hover:bg-white/10 transition-colors group">
            <div class="flex items-start justify-between mb-2">
              <span :class="[task.tagColor, 'px-2 py-0.5 text-[10px] text-white rounded']">{{ task.tag }}</span>
              <button @click="removeTask(col, task.id)" class="opacity-0 group-hover:opacity-100 text-white/30 hover:text-red-400 transition-all">
                <i class="fa fa-times text-xs"></i>
              </button>
            </div>
            <div class="text-sm text-white/80 mb-2">{{ task.title }}</div>
            <div class="flex items-center justify-between">
              <div class="w-6 h-6 rounded-full bg-teal/20 flex items-center justify-center text-teal text-[10px] font-bold">{{ task.avatar }}</div>
              <span class="text-[10px] text-white/30">#{{ task.id }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Task Modal -->
    <div v-if="showAddModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="showAddModal = false">
      <div class="bg-gray-800 rounded-lg w-full max-w-sm p-6">
        <h3 class="text-white font-medium mb-4">{{ t('scrumBoard.addTask') }}</h3>
        <input v-model="newTitle" @keydown.enter="addTask" type="text" placeholder="Task title..."
          class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal mb-4" />
        <div class="flex justify-end gap-2">
          <button @click="showAddModal = false" class="px-4 py-2 bg-white/10 text-white text-sm rounded hover:bg-white/20">Cancel</button>
          <button @click="addTask" class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90">Add</button>
        </div>
      </div>
    </div>
  </div>
</template>
