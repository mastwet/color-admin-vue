<script setup>
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const countries = [
  { name: 'United States', code: 'US', pct: 39.85 },
  { name: 'China', code: 'CN', pct: 14.23 },
  { name: 'Germany', code: 'DE', pct: 12.83 },
  { name: 'France', code: 'FR', pct: 11.14 },
  { name: 'Japan', code: 'JP', pct: 10.75 }
]

const pcts = countries.map(c => ({ ...c, anim: useAnimatedNumber(c.pct) }))
</script>

<template>
  <div class="bg-gray-800 rounded-lg p-5 mb-4">
    <div class="text-white/40 text-xs font-bold mb-3 flex items-center gap-2">
      {{ t('sessionLocation.title') }} <i class="fa fa-info-circle cursor-help"></i>
    </div>
    <div class="mb-3 rounded bg-gray-900/50 h-[200px] flex items-center justify-center overflow-hidden relative">
      <div class="absolute inset-0 flex items-center justify-center">
        <i class="fa fa-globe text-6xl text-white/10"></i>
      </div>
      <div class="absolute inset-0 grid grid-cols-3 gap-2 p-4 opacity-30">
        <div v-for="i in 6" :key="i" class="bg-teal/20 rounded animate-pulse" :style="{ animationDelay: i * 300 + 'ms' }"></div>
      </div>
    </div>
    <div class="space-y-2">
      <div v-for="c in pcts" :key="c.code" class="flex items-center gap-2">
        <div class="w-8 h-5 rounded bg-gray-700 flex items-center justify-center text-[10px] font-bold text-white/60 uppercase">
          {{ c.code }}
        </div>
        <div class="flex-1 text-sm text-white">{{ t('sessionLocation.countries.' + c.code) }}</div>
        <div class="text-sm text-white/40">{{ c.anim.value.toFixed(2) }}%</div>
      </div>
    </div>
  </div>
</template>
