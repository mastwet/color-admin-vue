<script setup>
import { ref } from 'vue'
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()

const orders = ref([
  { id: 1, table: 'Table 3', items: ['Classic Burger x2', 'Cola x2'], time: '5 min ago', status: 'preparing' },
  { id: 2, table: 'Table 7', items: ['Pepperoni Pizza', 'Orange Juice'], time: '12 min ago', status: 'preparing' },
  { id: 3, table: 'Table 1', items: ['Chicken Burger', 'Ice Cream'], time: '18 min ago', status: 'ready' },
  { id: 4, table: 'Table 5', items: ['Margherita Pizza x2', 'Cola x3'], time: '25 min ago', status: 'ready' },
  { id: 5, table: 'Table 2', items: ['BBQ Chicken Pizza', 'Chocolate Cake'], time: '30 min ago', status: 'served' },
  { id: 6, table: 'Table 9', items: ['Cheese Burger x3', 'Orange Juice x2'], time: '45 min ago', status: 'served' }
])

const statusColors = { preparing: 'border-yellow-500 bg-yellow-500/5', ready: 'border-green-500 bg-green-500/5', served: 'border-gray-500 bg-white/[0.02]' }
const statusText = { preparing: 'Preparing', ready: 'Ready', served: 'Served' }
const statusBtnColors = { preparing: 'bg-green-500 hover:bg-green-600', ready: 'bg-blue-500 hover:bg-blue-600', served: 'bg-white/10' }

function nextStatus(order) {
  if (order.status === 'preparing') order.status = 'ready'
  else if (order.status === 'ready') order.status = 'served'
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pos.kitchenOrder') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pos.kitchenOrder') }}</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="order in orders" :key="order.id"
        class="rounded-lg border-l-4 p-4 transition-colors" :class="statusColors[order.status]">
        <div class="flex items-center justify-between mb-2">
          <span class="text-white font-medium">{{ order.table }}</span>
          <span class="text-[10px] text-white/30">{{ order.time }}</span>
        </div>
        <div class="space-y-1 mb-3">
          <div v-for="item in order.items" :key="item" class="text-sm text-white/60">{{ item }}</div>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-xs px-2 py-0.5 rounded capitalize"
            :class="order.status === 'preparing' ? 'bg-yellow-500/20 text-yellow-400' : order.status === 'ready' ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/40'">
            {{ statusText[order.status] }}
          </span>
          <button v-if="order.status !== 'served'" @click="nextStatus(order)"
            class="px-3 py-1 text-xs text-white rounded transition-colors" :class="statusBtnColors[order.status]">
            {{ order.status === 'preparing' ? 'Mark Ready' : 'Mark Served' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
