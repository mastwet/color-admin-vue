<script setup>
import { useAnimatedNumber } from '../composables/useAnimatedNumber'

const total = useAnimatedNumber(55547.89)
const increase = useAnimatedNumber(45.76)

const sources = [
  { name: 'Apple Store', icon: 'fab fa-apple', bg: 'bg-indigo', value: 34840.17 },
  { name: 'Facebook', icon: 'fab fa-facebook-f', bg: 'bg-blue-500', value: 12502.67 },
  { name: 'Twitter', icon: 'fab fa-twitter', bg: 'bg-cyan-500', value: 4799.20 },
  { name: 'Google Adwords', icon: 'fab fa-google', bg: 'bg-red-500', value: 3405.85 },
  { name: 'Instagram', icon: 'fab fa-instagram', bg: 'bg-pink-500', value: 0 }
]

const animValues = sources.map(s => useAnimatedNumber(s.value))
</script>

<template>
  <div class="bg-gray-900 rounded-lg mb-4 overflow-hidden">
    <div class="p-5 relative">
      <div class="text-white/40 text-xs font-bold mb-3 flex items-center gap-2">
        SALES BY SOCIAL SOURCE <i class="fa fa-info-circle cursor-help"></i>
      </div>
      <h3 class="text-xl font-bold text-white mb-1">${{ total.toFixed(2) }}</h3>
      <div class="text-white/40 text-xs"><i class="fa fa-caret-up"></i> {{ increase.toFixed(2) }}% increased</div>
    </div>
    <div class="bg-[#272b30]">
      <div v-for="(s, i) in sources" :key="s.name" class="flex items-center gap-3 px-5 py-2.5 border-b border-white/5 last:border-0 hover:bg-white/[0.02] cursor-pointer">
        <div :class="[s.bg, 'w-8 h-8 rounded flex items-center justify-center']">
          <i :class="[s.icon, 'text-white text-sm']"></i>
        </div>
        <div class="flex-1 text-sm text-white">{{ s.name }}</div>
        <div class="text-sm text-white/40">${{ animValues[i].toFixed(2) }}</div>
      </div>
    </div>
  </div>
</template>
