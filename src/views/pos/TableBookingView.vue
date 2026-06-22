<script setup>
import { ref } from 'vue'
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()

const tables = ref([
  { id: 1, name: 'Table 1', seats: 2, status: 'available' },
  { id: 2, name: 'Table 2', seats: 4, status: 'available' },
  { id: 3, name: 'Table 3', seats: 4, status: 'reserved' },
  { id: 4, name: 'Table 4', seats: 6, status: 'available' },
  { id: 5, name: 'Table 5', seats: 2, status: 'occupied' },
  { id: 6, name: 'Table 6', seats: 4, status: 'available' },
  { id: 7, name: 'Table 7', seats: 8, status: 'reserved' },
  { id: 8, name: 'Table 8', seats: 6, status: 'available' },
  { id: 9, name: 'Table 9', seats: 2, status: 'occupied' },
  { id: 10, name: 'Table 10', seats: 4, status: 'available' }
])

const selectedTable = ref(null)
const bookingForm = ref({ name: '', phone: '', date: '', time: '', guests: 2 })

const statusColors = { available: 'bg-green-500/20 border-green-500 text-green-400', reserved: 'bg-yellow-500/20 border-yellow-500 text-yellow-400', occupied: 'bg-red-500/20 border-red-500 text-red-400' }

function selectTable(table) {
  if (table.status === 'occupied') return
  selectedTable.value = table
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pos.tableBooking') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pos.tableBooking') }}</h1>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Table Layout -->
      <div class="lg:col-span-2">
        <Panel title="Floor Plan">
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            <button v-for="table in tables" :key="table.id" @click="selectTable(table)"
              class="border-2 rounded-lg p-4 text-center transition-all cursor-pointer"
              :class="[statusColors[table.status], selectedTable?.id === table.id ? 'ring-2 ring-teal scale-105' : '']">
              <div class="text-lg font-bold">{{ table.name }}</div>
              <div class="text-xs opacity-70">{{ table.seats }} seats</div>
            </button>
          </div>
          <div class="flex gap-4 mt-4 text-xs text-white/40">
            <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-green-500/30 border border-green-500"></span> Available</span>
            <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-yellow-500/30 border border-yellow-500"></span> Reserved</span>
            <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-red-500/30 border border-red-500"></span> Occupied</span>
          </div>
        </Panel>
      </div>

      <!-- Booking Form -->
      <Panel :title="selectedTable ? 'Book ' + selectedTable.name : 'Select a Table'">
        <div v-if="selectedTable" class="space-y-3">
          <div class="text-sm text-white/40 mb-2">{{ selectedTable.seats }} seats available</div>
          <div>
            <label class="block text-xs text-white/40 mb-1">Name</label>
            <input v-model="bookingForm.name" class="w-full h-9 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
          </div>
          <div>
            <label class="block text-xs text-white/40 mb-1">Phone</label>
            <input v-model="bookingForm.phone" class="w-full h-9 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block text-xs text-white/40 mb-1">Date</label>
              <input v-model="bookingForm.date" type="date" class="w-full h-9 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal [color-scheme:dark]" />
            </div>
            <div>
              <label class="block text-xs text-white/40 mb-1">Time</label>
              <input v-model="bookingForm.time" type="time" class="w-full h-9 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal [color-scheme:dark]" />
            </div>
          </div>
          <div>
            <label class="block text-xs text-white/40 mb-1">Guests</label>
            <input v-model.number="bookingForm.guests" type="number" :min="1" :max="selectedTable.seats" class="w-full h-9 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
          </div>
          <button class="w-full py-2.5 bg-teal text-white rounded text-sm font-medium hover:bg-teal/90">Book Table</button>
        </div>
        <div v-else class="text-center text-white/30 text-sm py-8">Click a table to book</div>
      </Panel>
    </div>
  </div>
</template>
