<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'
import VueApexCharts from 'vue3-apexcharts'

const { t } = useI18n()

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const lineOptions = computed(() => ({
  chart: { type: 'line', background: 'transparent', toolbar: { show: false } },
  colors: ['#14b8a6', '#3b82f6'],
  stroke: { curve: 'smooth', width: 3 },
  xaxis: { categories: months, labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
  yaxis: { labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
  grid: { borderColor: 'rgba(255,255,255,0.05)' },
  legend: { labels: { colors: 'rgba(255,255,255,0.6)' } },
  theme: { mode: 'dark' }
}))
const lineSeries = [
  { name: 'Series A', data: [31, 40, 28, 51, 42, 109, 100, 80, 90, 70, 110, 95] },
  { name: 'Series B', data: [11, 32, 45, 32, 34, 52, 41, 60, 45, 80, 65, 78] }
]

const barOptions = computed(() => ({
  chart: { type: 'bar', background: 'transparent', toolbar: { show: false } },
  colors: ['#14b8a6', '#f59e0b'],
  plotOptions: { bar: { horizontal: false, columnWidth: '55%' } },
  xaxis: { categories: months, labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
  yaxis: { labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
  grid: { borderColor: 'rgba(255,255,255,0.05)' },
  legend: { labels: { colors: 'rgba(255,255,255,0.6)' } },
  theme: { mode: 'dark' }
}))
const barSeries = [
  { name: 'Revenue', data: [44, 55, 57, 56, 61, 58, 63, 60, 66, 70, 75, 80] },
  { name: 'Expenses', data: [35, 41, 36, 26, 45, 48, 52, 53, 41, 55, 60, 65] }
]

const areaOptions = computed(() => ({
  chart: { type: 'area', background: 'transparent', toolbar: { show: false } },
  colors: ['#8b5cf6', '#ec4899'],
  stroke: { curve: 'smooth', width: 2 },
  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.1 } },
  xaxis: { categories: months, labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
  yaxis: { labels: { style: { colors: 'rgba(255,255,255,0.4)' } } },
  grid: { borderColor: 'rgba(255,255,255,0.05)' },
  legend: { labels: { colors: 'rgba(255,255,255,0.6)' } },
  theme: { mode: 'dark' }
}))
const areaSeries = [
  { name: 'Users', data: [31, 40, 28, 51, 42, 109, 100, 80, 90, 70, 110, 95] },
  { name: 'Sessions', data: [11, 32, 45, 32, 34, 52, 41, 60, 45, 80, 65, 78] }
]

const donutOptions = computed(() => ({
  chart: { type: 'donut', background: 'transparent' },
  colors: ['#14b8a6', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'],
  labels: ['Direct', 'Social', 'Referral', 'Organic', 'Email'],
  legend: { position: 'bottom', labels: { colors: 'rgba(255,255,255,0.6)' } },
  theme: { mode: 'dark' },
  plotOptions: { pie: { donut: { size: '65%' } } }
}))
const donutSeries = [44, 55, 13, 33, 22]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('chartApex.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('chartApex.title') }}</h1>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Panel title="Line Chart">
        <apexchart type="line" height="300" :options="lineOptions" :series="lineSeries" />
      </Panel>
      <Panel title="Bar Chart">
        <apexchart type="bar" height="300" :options="barOptions" :series="barSeries" />
      </Panel>
      <Panel title="Area Chart">
        <apexchart type="area" height="300" :options="areaOptions" :series="areaSeries" />
      </Panel>
      <Panel title="Donut Chart">
        <apexchart type="donut" height="300" :options="donutOptions" :series="donutSeries" />
      </Panel>
    </div>
  </div>
</template>
