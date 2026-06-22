<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'
import { Line, Bar, Doughnut, Radar } from 'vue-chartjs'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, RadialLinearScale, Filler, Tooltip, Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Filler, Tooltip, Legend)

const { t } = useI18n()

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const lineData = computed(() => ({
  labels: months,
  datasets: [
    { label: 'Series A', data: [31, 40, 28, 51, 42, 109, 100, 80, 90, 70, 110, 95], borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.1)', tension: 0.4, fill: true },
    { label: 'Series B', data: [11, 32, 45, 32, 34, 52, 41, 60, 45, 80, 65, 78], borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)', tension: 0.4, fill: true }
  ]
}))

const barData = computed(() => ({
  labels: months,
  datasets: [
    { label: 'Revenue', data: [44, 55, 57, 56, 61, 58, 63, 60, 66, 70, 75, 80], backgroundColor: '#14b8a6' },
    { label: 'Expenses', data: [35, 41, 36, 26, 45, 48, 52, 53, 41, 55, 60, 65], backgroundColor: '#f59e0b' }
  ]
}))

const doughnutData = computed(() => ({
  labels: ['Direct', 'Social', 'Referral', 'Organic', 'Email'],
  datasets: [{ data: [44, 55, 13, 33, 22], backgroundColor: ['#14b8a6', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'] }]
}))

const radarData = computed(() => ({
  labels: ['Speed', 'Reliability', 'Comfort', 'Safety', 'Efficiency', 'Design'],
  datasets: [
    { label: 'Product A', data: [85, 90, 70, 80, 75, 90], borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.2)' },
    { label: 'Product B', data: [70, 80, 90, 85, 80, 75], borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.2)' }
  ]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: 'rgba(255,255,255,0.6)' } } },
  scales: {
    x: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.05)' } },
    y: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.05)' } }
  }
}

const radarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: 'rgba(255,255,255,0.6)' } } },
  scales: {
    r: {
      ticks: { color: 'rgba(255,255,255,0.4)', backdropColor: 'transparent' },
      grid: { color: 'rgba(255,255,255,0.1)' },
      pointLabels: { color: 'rgba(255,255,255,0.6)' }
    }
  }
}

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: 'bottom', labels: { color: 'rgba(255,255,255,0.6)', padding: 16 } } }
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('chartJs.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('chartJs.title') }}</h1>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Panel title="Line Chart">
        <div class="h-[300px]"><Line :data="lineData" :options="chartOptions" /></div>
      </Panel>
      <Panel title="Bar Chart">
        <div class="h-[300px]"><Bar :data="barData" :options="chartOptions" /></div>
      </Panel>
      <Panel title="Doughnut Chart">
        <div class="h-[300px]"><Doughnut :data="doughnutData" :options="doughnutOptions" /></div>
      </Panel>
      <Panel title="Radar Chart">
        <div class="h-[300px]"><Radar :data="radarData" :options="radarOptions" /></div>
      </Panel>
    </div>
  </div>
</template>
