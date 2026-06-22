<script setup>
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const rate = useAnimatedNumber(2.19)
const diff = useAnimatedNumber(0.50)
const cartRate = useAnimatedNumber(3.79)
const cartDiff = useAnimatedNumber(262)
const checkoutRate = useAnimatedNumber(3.85)
const checkoutDiff = useAnimatedNumber(11)
const convertedRate = useAnimatedNumber(2.19)
const convertedDiff = useAnimatedNumber(57)
</script>

<template>
  <div class="bg-gray-800 rounded-lg p-5 mb-4">
    <div class="text-white/40 text-xs font-bold mb-3 flex items-center gap-2">
      {{ t('conversionRate.title') }} <i class="fa fa-info-circle cursor-help"></i>
    </div>
    <div class="flex items-center gap-2 mb-1">
      <h2 class="text-2xl font-bold text-white m-0">{{ rate.toFixed(2) }}%</h2>
      <div class="ml-auto">
        <svg width="60" height="24" class="text-teal">
          <polyline points="0,20 10,15 20,18 30,10 40,14 50,8 60,5" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
      </div>
    </div>
    <div class="text-white/40 text-xs mb-4">
      <i class="fa fa-caret-down text-red-400"></i> {{ diff.toFixed(2) }}% {{ t('conversionRate.compare') }}
    </div>
    <div class="space-y-2">
      <div class="flex items-center text-sm">
        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-red-500"></span>{{ t('conversionRate.addedToCart') }}</div>
        <div class="ml-auto flex items-center gap-2">
          <span class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ Math.round(cartDiff) }}%</span>
          <span class="font-bold w-12 text-right">{{ cartRate.toFixed(2) }}%</span>
        </div>
      </div>
      <div class="flex items-center text-sm">
        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-yellow-500"></span>{{ t('conversionRate.reachedCheckout') }}</div>
        <div class="ml-auto flex items-center gap-2">
          <span class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ Math.round(checkoutDiff) }}%</span>
          <span class="font-bold w-12 text-right">{{ checkoutRate.toFixed(2) }}%</span>
        </div>
      </div>
      <div class="flex items-center text-sm">
        <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-lime"></span>{{ t('conversionRate.sessionsConverted') }}</div>
        <div class="ml-auto flex items-center gap-2">
          <span class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ Math.round(convertedDiff) }}%</span>
          <span class="font-bold w-12 text-right">{{ convertedRate.toFixed(2) }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>
