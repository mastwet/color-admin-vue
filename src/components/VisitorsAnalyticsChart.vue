<script setup>
import { computed } from 'vue'
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'
import VueApexCharts from 'vue3-apexcharts'

const { t } = useI18n()
const newVisitors = useAnimatedNumber(127.1)
const returningVisitors = useAnimatedNumber(179.9)
const totalPageViews = useAnimatedNumber(766.8)

const chartOptions = computed(() => ({
  chart: { type: 'area', toolbar: { show: false }, background: 'transparent', fontFamily: 'inherit' },
  colors: ['#00aca0', '#6561e4', '#9bd02c'],
  stroke: { curve: 'smooth', width: 2 },
  grid: { borderColor: 'rgba(255,255,255,0.05)', xaxis: { lines: { show: false } } },
  xaxis: {
    categories: t('visitors.months'),
    labels: { style: { colors: 'rgba(255,255,255,0.4)' } },
    axisBorder: { show: false },
    axisTicks: { show: false }
  },
  yaxis: {
    labels: {
      style: { colors: 'rgba(255,255,255,0.4)' },
      formatter: (v) => (v / 1000).toFixed(0) + 'k'
    }
  },
  legend: { position: 'top', horizontalAlign: 'left', labels: { colors: 'rgba(255,255,255,0.6)' }, markers: { radius: 2 } },
  tooltip: { theme: 'dark' },
  dataLabels: { enabled: false },
  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.05, stops: [0, 100] } }
}))

const series = computed(() => [
  { name: t('visitors.newVisitors'), data: [28000, 35000, 32000, 45000, 42000, 55000, 58000, 48000, 52000, 60000, 55000, 65000] },
  { name: t('visitors.returningVisitors'), data: [35000, 42000, 48000, 52000, 58000, 62000, 65000, 55000, 60000, 68000, 72000, 78000] },
  { name: t('visitors.totalPageViews'), data: [80000, 95000, 88000, 110000, 105000, 125000, 130000, 115000, 120000, 140000, 135000, 150000] }
])
</script>

<template>
  <div class="bg-gray-800 rounded-lg mb-4">
    <div class="p-5 pb-0">
      <div class="text-white/40 text-xs font-bold mb-3 flex items-center gap-2">
        {{ t('visitors.title') }} <i class="fa fa-info-circle cursor-help"></i>
      </div>
      <div class="grid grid-cols-3 gap-4 mb-4">
        <div>
          <h3 class="text-lg font-bold text-white mb-0">{{ newVisitors.toFixed(1) }}K</h3>
          <div class="text-sm text-white/60">{{ t('visitors.newVisitors') }}</div>
          <div class="text-[11px] text-white/40 mt-0.5"><i class="fa fa-caret-up"></i> 25.50% {{ t('visitors.fromPrevious') }}</div>
        </div>
        <div>
          <h3 class="text-lg font-bold text-white mb-0">{{ returningVisitors.toFixed(1) }}K</h3>
          <div class="text-sm text-white/60">{{ t('visitors.returningVisitors') }}</div>
          <div class="text-[11px] text-white/40 mt-0.5"><i class="fa fa-caret-up"></i> 5.33% {{ t('visitors.fromPrevious') }}</div>
        </div>
        <div>
          <h3 class="text-lg font-bold text-white mb-0">{{ totalPageViews.toFixed(1) }}K</h3>
          <div class="text-sm text-white/60">{{ t('visitors.totalPageViews') }}</div>
          <div class="text-[11px] text-white/40 mt-0.5"><i class="fa fa-caret-up"></i> 0.32% {{ t('visitors.fromPrevious') }}</div>
        </div>
      </div>
    </div>
    <div class="px-2 pb-2">
      <VueApexCharts :options="chartOptions" :series="series" height="254" type="area" />
    </div>
  </div>
</template>
