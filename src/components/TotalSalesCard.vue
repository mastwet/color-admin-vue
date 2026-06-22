<script setup>
import { computed } from 'vue'
import { useAnimatedNumber } from '../composables/useAnimatedNumber'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const totalSales = useAnimatedNumber(64559.25)
const percentage = useAnimatedNumber(33.21)
const totalOrders = useAnimatedNumber(1568)
const avgPerOrder = useAnimatedNumber(41.20)

const formattedSales = computed(() => totalSales.value.toFixed(2))
const formattedPercentage = computed(() => percentage.value.toFixed(2))
const formattedAvg = computed(() => avgPerOrder.value.toFixed(2))
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-4">
    <div class="p-5">
      <div class="flex flex-col xl:flex-row gap-4">
        <div class="flex-1">
          <div class="text-white/40 text-xs font-bold mb-3 flex items-center gap-2">
            {{ t('totalSales.title') }} <i class="fa fa-info-circle cursor-help"></i>
          </div>
          <div class="flex items-center gap-4 mb-2">
            <h2 class="text-2xl font-bold text-white m-0">${{ formattedSales }}</h2>
            <div class="ml-auto">
              <svg width="80" height="30" class="text-teal">
                <polyline points="0,25 10,20 20,22 30,15 40,18 50,10 60,12 70,5 80,8" fill="none" stroke="currentColor" stroke-width="2" />
              </svg>
            </div>
          </div>
          <div class="text-white/40 text-xs mb-3">
            <i class="fa fa-caret-up text-teal"></i> {{ formattedPercentage }}% {{ t('totalSales.compare') }}
          </div>
          <hr class="border-white/10 mb-3" />
          <div class="grid grid-cols-2 gap-4">
            <div>
              <div class="text-white/40 text-xs">{{ t('totalSales.orderLabel') }}</div>
              <div class="text-lg font-bold text-white">{{ Math.round(totalOrders) }}</div>
              <div class="h-1 bg-gray-900 rounded-full mt-1">
                <div class="h-full bg-teal rounded-full" style="width: 55%"></div>
              </div>
            </div>
            <div>
              <div class="text-white/40 text-xs">{{ t('totalSales.avgLabel') }}</div>
              <div class="text-lg font-bold text-white">${{ formattedAvg }}</div>
              <div class="h-1 bg-gray-900 rounded-full mt-1">
                <div class="h-full bg-teal/70 rounded-full" style="width: 55%"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="hidden lg:flex items-center justify-center xl:w-5/12">
          <svg viewBox="0 0 200 150" class="w-full max-w-[200px]">
            <circle cx="100" cy="60" r="40" fill="rgba(0,172,160,0.15)" />
            <rect x="60" y="100" width="80" height="30" rx="5" fill="rgba(0,172,160,0.15)" />
            <circle cx="80" cy="50" r="8" fill="rgba(0,172,160,0.3)" />
            <circle cx="120" cy="50" r="8" fill="rgba(0,172,160,0.3)" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>
