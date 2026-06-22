<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const hoveredCountry = ref(null)

const countries = [
  { id: 'us', name: 'United States', value: '31.2%', d: 'M 120 120 L 200 100 L 250 130 L 220 160 L 150 155 Z' },
  { id: 'ca', name: 'Canada', value: '12.8%', d: 'M 100 60 L 200 50 L 240 90 L 200 100 L 120 100 Z' },
  { id: 'br', name: 'Brazil', value: '8.5%', d: 'M 200 220 L 240 200 L 260 240 L 240 280 L 200 270 Z' },
  { id: 'uk', name: 'United Kingdom', value: '6.3%', d: 'M 300 80 L 320 75 L 325 95 L 310 100 L 300 95 Z' },
  { id: 'de', name: 'Germany', value: '5.7%', d: 'M 320 90 L 345 85 L 350 105 L 335 110 L 320 105 Z' },
  { id: 'fr', name: 'France', value: '4.9%', d: 'M 305 105 L 330 100 L 335 120 L 315 125 L 305 118 Z' },
  { id: 'jp', name: 'Japan', value: '4.2%', d: 'M 500 120 L 515 115 L 520 135 L 510 140 L 500 132 Z' },
  { id: 'au', name: 'Australia', value: '3.8%', d: 'M 480 260 L 520 250 L 530 280 L 510 290 L 480 275 Z' },
  { id: 'cn', name: 'China', value: '9.1%', d: 'M 430 110 L 470 100 L 480 130 L 460 145 L 430 135 Z' },
  { id: 'in', name: 'India', value: '7.4%', d: 'M 410 160 L 435 150 L 440 180 L 425 195 L 410 180 Z' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('mapVector.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('mapVector.title') }}</h1>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <!-- Map -->
      <div class="xl:col-span-2">
        <Panel title="World Map">
          <svg viewBox="0 0 600 320" class="w-full h-auto">
            <rect width="600" height="320" fill="transparent" />
            <g v-for="c in countries" :key="c.id">
              <path :d="c.d" :fill="hoveredCountry === c.id ? '#14b8a6' : 'rgba(255,255,255,0.1)'"
                stroke="rgba(255,255,255,0.2)" stroke-width="1"
                class="cursor-pointer transition-colors"
                @mouseenter="hoveredCountry = c.id" @mouseleave="hoveredCountry = null" />
            </g>
          </svg>
        </Panel>
      </div>

      <!-- Country List -->
      <Panel title="Top Countries">
        <div class="space-y-2">
          <div v-for="c in countries" :key="c.id"
            class="flex items-center justify-between py-2 px-3 rounded transition-colors cursor-pointer"
            :class="hoveredCountry === c.id ? 'bg-teal/10' : 'hover:bg-white/5'"
            @mouseenter="hoveredCountry = c.id" @mouseleave="hoveredCountry = null">
            <span class="text-sm text-white/70">{{ c.name }}</span>
            <span class="text-sm text-teal font-medium">{{ c.value }}</span>
          </div>
        </div>
      </Panel>
    </div>
  </div>
</template>
