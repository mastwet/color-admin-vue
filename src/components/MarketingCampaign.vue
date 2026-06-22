<script setup>
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const emailProgress = useAnimatedNumber(80)
const facebookProgress = useAnimatedNumber(60)
</script>

<template>
  <div class="bg-gray-800 rounded-lg p-5 mb-4">
    <div class="text-white/40 text-xs font-bold mb-4 flex items-center gap-2">
      {{ t('marketing.title') }} <i class="fa fa-info-circle cursor-help"></i>
    </div>

    <div class="flex items-center gap-4 mb-4">
      <div class="w-1/4 flex items-center justify-center">
        <svg viewBox="0 0 80 60" class="w-20 h-16 opacity-30 text-indigo">
          <rect x="10" y="10" width="60" height="40" rx="3" fill="none" stroke="currentColor" stroke-width="2" />
          <polyline points="10,10 40,30 70,10" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
      </div>
      <div class="flex-1">
        <div class="text-sm text-white truncate mb-0.5">{{ t('marketing.emailTitle') }}</div>
        <div class="text-xs text-white/40 mb-1">{{ t('marketing.emailDate') }}</div>
        <div class="flex items-center gap-2 mb-1">
          <div class="flex-1 h-1 bg-white/10 rounded-full">
            <div class="h-full bg-indigo rounded-full transition-all duration-1000" :style="{ width: emailProgress + '%' }"></div>
          </div>
          <span class="text-xs text-white/60 w-8 text-center">{{ Math.round(emailProgress) }}%</span>
        </div>
        <div class="text-xs text-white/40 mb-2 truncate">{{ t('marketing.emailDesc') }}</div>
        <a href="#" class="inline-block px-3 py-1 bg-indigo text-white text-[10px] rounded hover:bg-indigo/80">{{ t('marketing.viewCampaign') }}</a>
      </div>
    </div>

    <hr class="border-white/10 my-4" />

    <div class="flex items-center gap-4">
      <div class="w-1/4 flex items-center justify-center">
        <svg viewBox="0 0 80 60" class="w-20 h-16 opacity-30 text-yellow-500">
          <circle cx="40" cy="30" r="20" fill="none" stroke="currentColor" stroke-width="2" />
          <text x="40" y="35" text-anchor="middle" fill="currentColor" font-size="18" font-weight="bold">f</text>
        </svg>
      </div>
      <div class="flex-1">
        <div class="text-sm text-white truncate mb-0.5">{{ t('marketing.facebookTitle') }}</div>
        <div class="text-xs text-white/40 mb-1">{{ t('marketing.facebookDate') }}</div>
        <div class="flex items-center gap-2 mb-1">
          <div class="flex-1 h-1 bg-white/10 rounded-full">
            <div class="h-full bg-yellow-500 rounded-full transition-all duration-1000" :style="{ width: facebookProgress + '%' }"></div>
          </div>
          <span class="text-xs text-white/60 w-8 text-center">{{ Math.round(facebookProgress) }}%</span>
        </div>
        <div class="text-xs text-white/40 mb-2 truncate">{{ t('marketing.facebookDesc') }}</div>
        <a href="#" class="inline-block px-3 py-1 bg-yellow-500 text-white text-[10px] rounded hover:bg-yellow-500/80">{{ t('marketing.viewCampaign') }}</a>
      </div>
    </div>
  </div>
</template>
