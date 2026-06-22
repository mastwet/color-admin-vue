<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const allData = ref([
  { id: 1, name: 'John Smith', email: 'john@example.com', role: 'Admin', status: 'Active', date: '2025-06-20' },
  { id: 2, name: 'Olivia', email: 'olivia@example.com', role: 'Editor', status: 'Active', date: '2025-06-19' },
  { id: 3, name: 'Alex Johnson', email: 'alex@example.com', role: 'Viewer', status: 'Inactive', date: '2025-06-18' },
  { id: 4, name: 'Maria Garcia', email: 'maria@example.com', role: 'Editor', status: 'Active', date: '2025-06-17' },
  { id: 5, name: 'David Lee', email: 'david@example.com', role: 'Admin', status: 'Active', date: '2025-06-16' },
  { id: 6, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Viewer', status: 'Active', date: '2025-06-15' },
  { id: 7, name: 'James Brown', email: 'james@example.com', role: 'Editor', status: 'Inactive', date: '2025-06-14' },
  { id: 8, name: 'Emily Davis', email: 'emily@example.com', role: 'Admin', status: 'Active', date: '2025-06-13' },
  { id: 9, name: 'Michael Chen', email: 'michael@example.com', role: 'Viewer', status: 'Active', date: '2025-06-12' },
  { id: 10, name: 'Lisa Wang', email: 'lisa@example.com', role: 'Editor', status: 'Active', date: '2025-06-11' },
  { id: 11, name: 'Tom Harris', email: 'tom@example.com', role: 'Viewer', status: 'Inactive', date: '2025-06-10' },
  { id: 12, name: 'Anna Taylor', email: 'anna@example.com', role: 'Admin', status: 'Active', date: '2025-06-09' }
])

const search = ref('')
const sortKey = ref('id')
const sortDir = ref('asc')
const perPage = ref(5)
const currentPage = ref(1)

const filtered = computed(() => {
  let data = allData.value.filter(d =>
    d.name.toLowerCase().includes(search.value.toLowerCase()) ||
    d.email.toLowerCase().includes(search.value.toLowerCase()) ||
    d.role.toLowerCase().includes(search.value.toLowerCase())
  )
  data.sort((a, b) => {
    const va = a[sortKey.value], vb = b[sortKey.value]
    const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb))
    return sortDir.value === 'asc' ? cmp : -cmp
  })
  return data
})

const totalPages = computed(() => Math.ceil(filtered.value.length / perPage.value))
const paged = computed(() => {
  const start = (currentPage.value - 1) * perPage.value
  return filtered.value.slice(start, start + perPage.value)
})
const startEntry = computed(() => (currentPage.value - 1) * perPage.value + 1)
const endEntry = computed(() => Math.min(currentPage.value * perPage.value, filtered.value.length))

function sort(key) {
  if (sortKey.value === key) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  else { sortKey.value = key; sortDir.value = 'asc' }
  currentPage.value = 1
}

function sortIcon(key) {
  if (sortKey.value !== key) return 'fa-sort'
  return sortDir.value === 'asc' ? 'fa-sort-up' : 'fa-sort-down'
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('tableManaged.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('tableManaged.title') }}</h1>

    <Panel>
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center gap-3 mb-4">
        <div class="flex items-center gap-2">
          <span class="text-sm text-white/40">{{ t('tableManaged.show') }}</span>
          <select v-model.number="perPage" @change="currentPage = 1"
            class="h-8 px-2 bg-gray-800 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal">
            <option :value="5">5</option><option :value="10">10</option><option :value="25">25</option>
          </select>
          <span class="text-sm text-white/40">{{ t('tableManaged.entries') }}</span>
        </div>
        <input v-model="search" @input="currentPage = 1" type="text" :placeholder="t('tableManaged.search')"
          class="ml-auto h-8 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal w-48" />
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr>
              <th class="px-4 py-3 cursor-pointer hover:text-white" @click="sort('id')"># <i :class="['fa', sortIcon('id'), 'text-[10px]']"></i></th>
              <th class="px-4 py-3 cursor-pointer hover:text-white" @click="sort('name')">Name <i :class="['fa', sortIcon('name'), 'text-[10px]']"></i></th>
              <th class="px-4 py-3 cursor-pointer hover:text-white" @click="sort('email')">Email <i :class="['fa', sortIcon('email'), 'text-[10px]']"></i></th>
              <th class="px-4 py-3 cursor-pointer hover:text-white" @click="sort('role')">Role <i :class="['fa', sortIcon('role'), 'text-[10px]']"></i></th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 cursor-pointer hover:text-white" @click="sort('date')">Date <i :class="['fa', sortIcon('date'), 'text-[10px]']"></i></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="d in paged" :key="d.id" class="border-b border-white/5 hover:bg-white/[0.03]">
              <td class="px-4 py-3 text-white/40">{{ d.id }}</td>
              <td class="px-4 py-3 text-white">{{ d.name }}</td>
              <td class="px-4 py-3 text-white/70">{{ d.email }}</td>
              <td class="px-4 py-3 text-white/70">{{ d.role }}</td>
              <td class="px-4 py-3">
                <span class="px-2 py-0.5 text-xs rounded" :class="d.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'">{{ d.status }}</span>
              </td>
              <td class="px-4 py-3 text-white/40 text-xs">{{ d.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-between mt-4 text-sm text-white/40">
        <div>{{ t('tableManaged.showing') }} {{ startEntry }} {{ t('tableManaged.to') }} {{ endEntry }} {{ t('tableManaged.of') }} {{ filtered.length }} {{ t('tableManaged.entries2') }}</div>
        <div class="flex gap-1">
          <button @click="currentPage = Math.max(1, currentPage - 1)" :disabled="currentPage === 1"
            class="px-3 py-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed">Prev</button>
          <button v-for="p in totalPages" :key="p" @click="currentPage = p"
            class="w-8 h-8 rounded text-sm" :class="p === currentPage ? 'bg-teal text-white' : 'bg-white/5 hover:bg-white/10'">{{ p }}</button>
          <button @click="currentPage = Math.min(totalPages, currentPage + 1)" :disabled="currentPage === totalPages"
            class="px-3 py-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed">Next</button>
        </div>
      </div>
    </Panel>
  </div>
</template>
