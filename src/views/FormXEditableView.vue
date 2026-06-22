<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const users = ref([
  { id: 1, name: 'John Smith', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Olivia', email: 'olivia@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Alex Johnson', email: 'alex@example.com', role: 'Viewer', status: 'Inactive' },
  { id: 4, name: 'Maria Garcia', email: 'maria@example.com', role: 'Editor', status: 'Active' },
  { id: 5, name: 'David Lee', email: 'david@example.com', role: 'Admin', status: 'Active' }
])

const editingCell = ref(null)
const editValue = ref('')

const roleOptions = ['Admin', 'Editor', 'Viewer']
const statusOptions = ['Active', 'Inactive']

function startEdit(user, field) {
  editingCell.value = `${user.id}-${field}`
  editValue.value = user[field]
}

function saveEdit(user, field) {
  user[field] = editValue.value
  editingCell.value = null
}

function cancelEdit() {
  editingCell.value = null
}

function isEditing(user, field) {
  return editingCell.value === `${user.id}-${field}`
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('formXEditable.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('formXEditable.title') }}</h1>

    <Panel>
      <p class="text-white/50 text-sm mb-4">Click on any cell to edit it inline. Press Enter to save or Escape to cancel.</p>

      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Name</th>
              <th class="px-4 py-3">Email</th>
              <th class="px-4 py-3">Role</th>
              <th class="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" class="border-b border-white/5 hover:bg-white/[0.03]">
              <td class="px-4 py-3 text-white/40">{{ user.id }}</td>

              <!-- Name -->
              <td class="px-4 py-3">
                <input v-if="isEditing(user, 'name')" v-model="editValue" @keydown.enter="saveEdit(user, 'name')" @keydown.escape="cancelEdit" @blur="saveEdit(user, 'name')"
                  class="w-full h-8 px-2 bg-white/5 border border-teal rounded text-white text-sm focus:outline-none" ref="nameInput" />
                <span v-else @click="startEdit(user, 'name')" class="cursor-pointer hover:text-teal transition-colors border-b border-dashed border-white/20 hover:border-teal">{{ user.name }}</span>
              </td>

              <!-- Email -->
              <td class="px-4 py-3">
                <input v-if="isEditing(user, 'email')" v-model="editValue" @keydown.enter="saveEdit(user, 'email')" @keydown.escape="cancelEdit" @blur="saveEdit(user, 'email')"
                  class="w-full h-8 px-2 bg-white/5 border border-teal rounded text-white text-sm focus:outline-none" />
                <span v-else @click="startEdit(user, 'email')" class="cursor-pointer hover:text-teal transition-colors border-b border-dashed border-white/20 hover:border-teal text-white/70">{{ user.email }}</span>
              </td>

              <!-- Role -->
              <td class="px-4 py-3">
                <select v-if="isEditing(user, 'role')" v-model="editValue" @change="saveEdit(user, 'role')" @blur="cancelEdit"
                  class="h-8 px-2 bg-gray-800 border border-teal rounded text-white text-sm focus:outline-none">
                  <option v-for="opt in roleOptions" :key="opt" :value="opt">{{ opt }}</option>
                </select>
                <span v-else @click="startEdit(user, 'role')" class="cursor-pointer hover:text-teal transition-colors border-b border-dashed border-white/20 hover:border-teal text-white/70">{{ user.role }}</span>
              </td>

              <!-- Status -->
              <td class="px-4 py-3">
                <select v-if="isEditing(user, 'status')" v-model="editValue" @change="saveEdit(user, 'status')" @blur="cancelEdit"
                  class="h-8 px-2 bg-gray-800 border border-teal rounded text-white text-sm focus:outline-none">
                  <option v-for="opt in statusOptions" :key="opt" :value="opt">{{ opt }}</option>
                </select>
                <span v-else @click="startEdit(user, 'status')" class="cursor-pointer px-2 py-0.5 text-xs rounded"
                  :class="user.status === 'Active' ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'">
                  {{ user.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>
  </div>
</template>
