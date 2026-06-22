<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const orders = ref([
  { id: 'ORD-001', customer: 'John Smith', date: '2025-06-20', total: 234.50, status: 'completed' },
  { id: 'ORD-002', customer: 'Olivia', date: '2025-06-19', total: 89.00, status: 'pending' },
  { id: 'ORD-003', customer: 'Alex Johnson', date: '2025-06-18', total: 456.75, status: 'completed' },
  { id: 'ORD-004', customer: 'Maria Garcia', date: '2025-06-17', total: 123.00, status: 'cancelled' },
  { id: 'ORD-005', customer: 'David Lee', date: '2025-06-16', total: 678.90, status: 'processing' },
  { id: 'ORD-006', customer: 'Sarah Wilson', date: '2025-06-15', total: 345.25, status: 'completed' }
])

const statusColors = {
  completed: 'bg-green-500/20 text-green-400',
  pending: 'bg-yellow-500/20 text-yellow-400',
  cancelled: 'bg-red-500/20 text-red-400',
  processing: 'bg-blue-500/20 text-blue-400'
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('orders.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('orders.title') }}</h1>

    <div class="bg-gray-800 rounded-lg overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr>
              <th class="px-6 py-4">{{ t('orders.orderId') }}</th>
              <th class="px-6 py-4">{{ t('orders.customer') }}</th>
              <th class="px-6 py-4">{{ t('orders.date') }}</th>
              <th class="px-6 py-4 text-right">{{ t('orders.total') }}</th>
              <th class="px-6 py-4">{{ t('orders.status') }}</th>
              <th class="px-6 py-4">{{ t('dataManagement.actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id" class="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
              <td class="px-6 py-4 text-white font-medium">{{ order.id }}</td>
              <td class="px-6 py-4 text-white/70">{{ order.customer }}</td>
              <td class="px-6 py-4 text-white/70">{{ order.date }}</td>
              <td class="px-6 py-4 text-white text-right">${{ order.total.toFixed(2) }}</td>
              <td class="px-6 py-4">
                <span :class="[statusColors[order.status], 'px-2 py-0.5 text-xs rounded capitalize']">{{ t('orders.' + order.status) }}</span>
              </td>
              <td class="px-6 py-4">
                <router-link to="/order-details" class="text-teal hover:text-teal/80 text-xs">
                  <i class="fa fa-eye mr-1"></i> {{ t('dataManagement.edit') }}
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
