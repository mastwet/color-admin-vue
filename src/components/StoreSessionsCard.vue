<script setup>
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const sessions = useAnimatedNumber(70719)
const percentage = useAnimatedNumber(9.5)
const mobilePct = useAnimatedNumber(25.7)
const mobileCount = useAnimatedNumber(53210)
const desktopPct = useAnimatedNumber(16.0)
const desktopCount = useAnimatedNumber(11959)
const tabletPct = useAnimatedNumber(7.9)
const tabletCount = useAnimatedNumber(5545)
</script>

<template>
  <div class="bg-gray-800 rounded-lg p-5 mb-4">
    <div class="text-white/40 text-xs font-bold mb-3 flex items-center gap-2">
      {{ t('storeSessions.title') }} <i class="fa fa-info-circle cursor-help"></i>
    </div>
    <div class="flex items-center gap-2 mb-1">
      <h2 class="text-2xl font-bold text-white m-0">{{ Math.round(sessions).toLocaleString() }}</h2>
      <div class="ml-auto">
        <svg width="60" height="24" class="text-teal">
          <polyline points="0,20 10,18 20,14 30,16 40,10 50,12 60,5" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
      </div>
    </div>
    <div class="text-white/40 text-xs mb-4">
      <i class="fa fa-caret-up text-teal"></i> {{ percentage.toFixed(1) }}% {{ t('storeSessions.compare') }}
    </div>
    <div class="space-y-2">
      <div class="flex items-center text-sm">
        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-teal"></span>{{ t('storeSessions.mobile') }}</div>
        <div class="ml-auto flex items-center gap-2">
          <span class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ mobilePct.toFixed(1) }}%</span>
          <span class="font-bold w-14 text-right">{{ Math.round(mobileCount).toLocaleString() }}</span>
        </div>
      </div>
      <div class="flex items-center text-sm">
        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-blue-500"></span>{{ t('storeSessions.desktop') }}</div>
        <div class="ml-auto flex items-center gap-2">
          <span class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ desktopPct.toFixed(1) }}%</span>
          <span class="font-bold w-14 text-right">{{ Math.round(desktopCount).toLocaleString() }}</span>
        </div>
      </div>
      <div class="flex items-center text-sm">
        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-cyan-500"></span>{{ t('storeSessions.tablet') }}</div>
        <div class="ml-auto flex items-center gap-2">
          <span class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ tabletPct.toFixed(1) }}%</span>
          <span class="font-bold w-14 text-right">{{ Math.round(tabletCount).toLocaleString() }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
