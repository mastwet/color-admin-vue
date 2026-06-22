<script setup>
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const total = useAnimatedNumber(55547.89)
const increase = useAnimatedNumber(45.76)

const sources = [
  { nameKey: 'salesBySocial.sources.apple', icon: 'fab fa-apple', bg: 'bg-indigo', value: 34840.17 },
  { nameKey: 'salesBySocial.sources.facebook', icon: 'fab fa-facebook-f', bg: 'bg-blue-500', value: 12502.67 },
  { nameKey: 'salesBySocial.sources.twitter', icon: 'fab fa-twitter', bg: 'bg-cyan-500', value: 4799.20 },
  { nameKey: 'salesBySocial.sources.google', icon: 'fab fa-google', bg: 'bg-red-500', value: 3405.85 },
  { nameKey: 'salesBySocial.sources.instagram', icon: 'fab fa-instagram', bg: 'bg-pink-500', value: 0 }
]

const animValues = sources.map(s => useAnimatedNumber(s.value))
</script>

<template>
  <div class="bg-gray-900 rounded-lg mb-4 overflow-hidden">
    <div class="p-5 relative">
      <div class="text-white/40 text-xs font-bold mb-3 flex items-center gap-2">
        {{ t('salesBySocial.title') }} <i class="fa fa-info-circle cursor-help"></i>
      </div>
      <h3 class="text-xl font-bold text-white mb-1">${{ total.toFixed(2) }}</h3>
      <div class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ increase.toFixed(2) }}% {{ t('salesBySocial.increased') }}</div>
    </div>
    <div class="bg-[#272b30]">
      <div v-for="(s, i) in sources" :key="s.nameKey" class="flex items-center gap-3 px-5 py-2.5 border-b border-white/5 last:border-0 hover:bg-white/[0.02] cursor-pointer">
        <div :class="[s.bg, 'w-8 h-8 rounded flex items-center justify-center']">
          <i :class="[s.icon, 'text-white text-sm']"></i>
        </div>
        <div class="flex-1 text-sm text-white">{{ t(s.nameKey) }}</div>
        <div class="text-sm text-white/40">${{ animValues[i].value.toFixed(2) }}</div>
      </div>
    </div>
  </div>
</template>
