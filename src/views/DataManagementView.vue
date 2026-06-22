<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const items = ref([
  { id: 1, name: 'John Smith', email: 'john@example.com', role: 'Admin', status: 'active' },
  { id: 2, name: 'Olivia', email: 'olivia@example.com', role: 'Editor', status: 'active' },
  { id: 3, name: 'Alex Johnson', email: 'alex@example.com', role: 'Viewer', status: 'inactive' },
  { id: 4, name: 'Maria Garcia', email: 'maria@example.com', role: 'Editor', status: 'active' },
  { id: 5, name: 'David Lee', email: 'david@example.com', role: 'Admin', status: 'active' }
])

const search = ref('')
const showModal = ref(false)
const editingItem = ref(null)
const form = ref({ name: '', email: '', role: 'Viewer', status: 'active' })

const filtered = computed(() => items.value.filter(i =>
  i.name.toLowerCase().includes(search.value.toLowerCase()) ||
  i.email.toLowerCase().includes(search.value.toLowerCase())
))

function openAdd() {
  editingItem.value = null
  form.value = { name: '', email: '', role: 'Viewer', status: 'active' }
  showModal.value = true
}

function openEdit(item) {
  editingItem.value = item
  form.value = { ...item }
  showModal.value = true
}

function save() {
  if (editingItem.value) {
    Object.assign(editingItem.value, form.value)
  } else {
    items.value.push({ id: Date.now(), ...form.value })
  }
  showModal.value = false
}

function deleteItem(item) {
  if (confirm(t('dataManagement.confirmDelete'))) {
    items.value = items.value.filter(i => i.id !== item.id)
  }
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('dataManagement.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('dataManagement.title') }}</h1>

    <Panel>
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center gap-3 mb-4">
        <input v-model="search" type="text" :placeholder="t('dataManagement.search')"
          class="h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal w-64" />
        <button @click="openAdd" class="ml-auto px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90 transition-colors">
          <i class="fa fa-plus mr-1"></i> {{ t('dataManagement.add') }}
        </button>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">{{ t('dataManagement.name') }}</th>
              <th class="px-4 py-3">{{ t('dataManagement.email') }}</th>
              <th class="px-4 py-3">{{ t('dataManagement.role') }}</th>
              <th class="px-4 py-3">{{ t('dataManagement.status') }}</th>
              <th class="px-4 py-3">{{ t('dataManagement.actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, i) in filtered" :key="item.id" class="border-b border-white/5 hover:bg-white/[0.03]">
              <td class="px-4 py-3 text-white/40">{{ i + 1 }}</td>
              <td class="px-4 py-3 text-white">{{ item.name }}</td>
              <td class="px-4 py-3 text-white/70">{{ item.email }}</td>
              <td class="px-4 py-3 text-white/70">{{ item.role }}</td>
              <td class="px-4 py-3">
                <span class="px-2 py-0.5 text-xs rounded" :class="item.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'">
                  {{ item.status }}
                </span>
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-2">
                  <button @click="openEdit(item)" class="text-blue-400 hover:text-blue-300 text-xs"><i class="fa fa-edit"></i></button>
                  <button @click="deleteItem(item)" class="text-red-400 hover:text-red-300 text-xs"><i class="fa fa-trash"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="showModal = false">
      <div class="bg-gray-800 rounded-lg w-full max-w-md p-6">
        <h3 class="text-white font-medium text-lg mb-4">{{ editingItem ? t('dataManagement.edit') : t('dataManagement.add') }}</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('dataManagement.name') }}</label>
            <input v-model="form.name" class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('dataManagement.email') }}</label>
            <input v-model="form.email" class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('dataManagement.role') }}</label>
            <select v-model="form.role" class="w-full h-10 px-3 bg-gray-800 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal">
              <option>Admin</option><option>Editor</option><option>Viewer</option>
            </select>
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('dataManagement.status') }}</label>
            <select v-model="form.status" class="w-full h-10 px-3 bg-gray-800 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal">
              <option value="active">Active</option><option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 mt-6">
          <button @click="showModal = false" class="px-4 py-2 bg-white/10 text-white text-sm rounded hover:bg-white/20">{{ t('dataManagement.cancel') }}</button>
          <button @click="save" class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90">{{ t('dataManagement.save') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>
