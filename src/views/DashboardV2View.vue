<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'
import VueApexCharts from 'vue3-apexcharts'

const { t } = useI18n()

const stats = [
  { label: 'Sales', value: '$45,231', change: '+20.1%', up: true, icon: 'fa-chart-line' },
  { label: 'Revenue', value: '$12,430', change: '+10.5%', up: true, icon: 'fa-wallet' },
  { label: 'Customers', value: '2,345', change: '+5.2%', up: true, icon: 'fa-user-friends' },
  { label: 'Growth', value: '12.5%', change: '-2.1%', up: false, icon: 'fa-chart-pie' }
]

const barOptions = computed(() => ({
  chart: { type: 'bar', background: 'transparent', toolbar: { show: false } },
  colors: ['#14b8a6', '#3b82f6'],
  plotOptions: { bar: { columnWidth: '55%', borderRadius: 4 } },
  xaxis: { categories: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], labels: { style: { colors: 'rgba(255,255,255,0.3)' } } },
  yaxis: { labels: { style: { colors: 'rgba(255,255,255,0.3)' } } },
  grid: { borderColor: 'rgba(255,255,255,0.05)' },
  legend: { labels: { colors: 'rgba(255,255,255,0.6)' } },
  theme: { mode: 'dark' }
}))
const barSeries = [
  { name: 'This Week', data: [44,55,41,67,22,43,21] },
  { name: 'Last Week', data: [13,23,20,8,13,27,21] }
]

const donutOptions = computed(() => ({
  chart: { type: 'donut', background: 'transparent' },
  colors: ['#14b8a6','#3b82f6','#f59e0b','#ef4444'],
  labels: ['Electronics','Clothing','Food','Other'],
  legend: { position: 'bottom', labels: { colors: 'rgba(255,255,255,0.6)' } },
  theme: { mode: 'dark' },
  plotOptions: { pie: { donut: { size: '65%' } } }
}))
const donutSeries = [44,25,18,13]

const activities = [
  { text: 'New order #ORD-006 placed', time: '5m ago', icon: 'fa-shopping-cart', color: 'text-teal' },
  { text: 'Payment received from John', time: '15m ago', icon: 'fa-check', color: 'text-green-400' },
  { text: 'New user registered', time: '1h ago', icon: 'fa-user-plus', color: 'text-blue-400' },
  { text: 'Server CPU at 90%', time: '2h ago', icon: 'fa-exclamation-triangle', color: 'text-yellow-400' },
  { text: 'Backup completed', time: '3h ago', icon: 'fa-database', color: 'text-purple-400' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('dashboardV2.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('dashboardV2.title') }}</h1>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      <div v-for="s in stats" :key="s.label" class="bg-gray-800 rounded-lg p-5 flex items-center gap-4">
        <div class="w-12 h-12 rounded-lg bg-teal/10 flex items-center justify-center">
          <i :class="['fa', s.icon, 'text-teal text-xl']"></i>
        </div>
        <div>
          <div class="text-xs text-white/40">{{ s.label }}</div>
          <div class="text-xl font-bold text-white">{{ s.value }}</div>
          <div class="text-[10px]" :class="s.up ? 'text-green-400' : 'text-red-400'">
            <i :class="['fa', s.up ? 'fa-caret-up' : 'fa-caret-down']"></i> {{ s.change }}
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
      <!-- Bar Chart -->
      <div class="xl:col-span-2">
        <Panel title="Weekly Sales">
          <apexchart type="bar" height="280" :options="barOptions" :series="barSeries" />
        </Panel>
      </div>

      <!-- Donut -->
      <Panel title="Sales by Category">
        <apexchart type="donut" height="280" :options="donutOptions" :series="donutSeries" />
      </Panel>
    </div>

    <!-- Activities -->
    <Panel title="Recent Activities">
      <div class="space-y-3">
        <div v-for="(a, i) in activities" :key="i" class="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
          <div class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
            <i :class="['fa', a.icon, a.color, 'text-xs']"></i>
          </div>
          <div class="flex-1 text-sm text-white/70">{{ a.text }}</div>
          <div class="text-xs text-white/30 flex-shrink-0">{{ a.time }}</div>
        </div>
      </div>
    </Panel>
  </div>
</template>
