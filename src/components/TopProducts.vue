<script setup>
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const products = [
  { name: 'Apple iPhone XR (2025)', price: '$799.00', sold: 195 },
  { name: 'Apple iPhone XS (2025)', price: '$1,199.00', sold: 185 },
  { name: 'Apple iPhone XS Max (2025)', price: '$3,399', sold: 129 },
  { name: 'Huawei Y5 (2025)', price: '$99.00', sold: 96 },
  { name: 'Huawei Nova 4 (2025)', price: '$499.00', sold: 55 }
]

const animSold = products.map(p => useAnimatedNumber(p.sold))
</script>

<template>
  <div class="bg-gray-800 rounded-lg p-5 mb-4">
    <div class="text-white/40 text-xs font-bold mb-4 flex items-center gap-2">
      {{ t('topProducts.title') }} <i class="fa fa-info-circle cursor-help"></i>
    </div>
    <div v-for="(p, i) in products" :key="p.name" class="flex items-center gap-3 mb-4 last:mb-0">
      <div class="w-8 h-8 rounded bg-white/10 flex items-center justify-center flex-shrink-0">
        <i class="fa fa-box text-white/30 text-xs"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-sm text-white truncate">{{ p.name }}</div>
        <div class="text-xs text-white/40">{{ p.price }}</div>
      </div>
      <div class="text-center">
        <div class="text-sm font-medium text-white">{{ Math.round(animSold[i].value) }}</div>
        <div class="text-[10px] text-white/40">{{ t('topProducts.sold') }}</div>
      </div>
    </div>
  </div>
</template>
