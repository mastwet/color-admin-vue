<script setup>
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'
import VueApexCharts from 'vue3-apexcharts'
import { computed } from 'vue'

const { t } = useI18n()

const stats = [
  { label: 'Total Revenue', value: '$64,559', change: '+12.5%', up: true, icon: 'fa-dollar-sign', color: 'text-teal' },
  { label: 'Total Orders', value: '1,568', change: '+8.2%', up: true, icon: 'fa-shopping-cart', color: 'text-blue-400' },
  { label: 'Total Visitors', value: '70,719', change: '+15.3%', up: true, icon: 'fa-users', color: 'text-purple-400' },
  { label: 'Conversion Rate', value: '2.19%', change: '-0.5%', up: false, icon: 'fa-percentage', color: 'text-yellow-400' }
]

const chartOptions = computed(() => ({
  chart: { type: 'area', background: 'transparent', toolbar: { show: false } },
  colors: ['#14b8a6'],
  stroke: { curve: 'smooth', width: 2 },
  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05 } },
  xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], labels: { style: { colors: 'rgba(255,255,255,0.3)' } } },
  yaxis: { labels: { style: { colors: 'rgba(255,255,255,0.3)' } } },
  grid: { borderColor: 'rgba(255,255,255,0.05)' },
  theme: { mode: 'dark' }
}))

const chartSeries = [{ name: 'Revenue', data: [31,40,28,51,42,109,100,80,90,70,110,95] }]

const recentOrders = [
  { id: 'ORD-001', customer: 'John Smith', total: 234.50, status: 'completed' },
  { id: 'ORD-002', customer: 'Olivia', total: 89.00, status: 'pending' },
  { id: 'ORD-003', customer: 'Alex Johnson', total: 456.75, status: 'completed' },
  { id: 'ORD-004', customer: 'Maria Garcia', total: 123.00, status: 'cancelled' },
  { id: 'ORD-005', customer: 'David Lee', total: 678.90, status: 'processing' }
]

const statusColors = { completed: 'bg-green-500/20 text-green-400', pending: 'bg-yellow-500/20 text-yellow-400', cancelled: 'bg-red-500/20 text-red-400', processing: 'bg-blue-500/20 text-blue-400' }
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('dashboardV1.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('dashboardV1.title') }}</h1>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      <div v-for="s in stats" :key="s.label" class="bg-gray-800 rounded-lg p-5">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs text-white/40 uppercase">{{ s.label }}</span>
          <i :class="['fa', s.icon, s.color, 'text-lg']"></i>
        </div>
        <div class="text-2xl font-bold text-white mb-1">{{ s.value }}</div>
        <div class="text-xs" :class="s.up ? 'text-green-400' : 'text-red-400'">
          <i :class="['fa', s.up ? 'fa-caret-up' : 'fa-caret-down']"></i> {{ s.change }} vs last week
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <!-- Chart -->
      <div class="xl:col-span-2">
        <Panel title="Revenue Overview">
          <apexchart type="area" height="300" :options="chartOptions" :series="chartSeries" />
        </Panel>
      </div>

      <!-- Recent Orders -->
      <Panel title="Recent Orders">
        <div class="space-y-3">
          <div v-for="o in recentOrders" :key="o.id" class="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
            <div>
              <div class="text-sm text-white font-medium">{{ o.id }}</div>
              <div class="text-xs text-white/40">{{ o.customer }}</div>
            </div>
            <div class="text-right">
              <div class="text-sm text-white">${{ o.total.toFixed(2) }}</div>
              <span :class="[statusColors[o.status], 'text-[10px] px-1.5 py-0.5 rounded capitalize']">{{ o.status }}</span>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  </div>
</template>
