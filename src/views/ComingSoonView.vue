<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'

const { t } = useI18n()
const email = ref('')
const targetDate = new Date('2026-03-01T00:00:00')
const timeLeft = ref({ days: 0, hours: 0, minutes: 0, seconds: 0 })
let timer = null

function updateTimer() {
  const now = new Date()
  const diff = Math.max(0, targetDate - now)
  timeLeft.value = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000)
  }
}

onMounted(() => { updateTimer(); timer = setInterval(updateTimer, 1000) })
onUnmounted(() => clearInterval(timer))

function pad(n) { return String(n).padStart(2, '0') }
</script>

<template>
  <div class="min-h-screen bg-[#1a1d23] flex items-center justify-center p-6">
    <div class="w-full max-w-lg text-center">
      <div class="flex justify-end mb-8"><LanguageSwitcher /></div>

      <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-teal/10 flex items-center justify-center">
        <i class="fa fa-rocket text-3xl text-teal"></i>
      </div>

      <h1 class="text-4xl font-bold text-white mb-3">{{ t('comingSoon.title') }}</h1>
      <p class="text-white/50 text-sm mb-10">{{ t('comingSoon.desc') }}</p>

      <!-- Countdown -->
      <div class="flex justify-center gap-4 mb-10">
        <div v-for="(val, key) in timeLeft" :key="key" class="bg-gray-800 rounded-lg w-20 py-4">
          <div class="text-3xl font-bold text-white">{{ pad(val) }}</div>
          <div class="text-xs text-white/40 uppercase">{{ t('comingSoon.' + key) }}</div>
        </div>
      </div>

      <!-- Subscribe -->
      <div class="flex gap-2 max-w-sm mx-auto">
        <input v-model="email" type="email" :placeholder="t('comingSoon.emailPlaceholder')"
          class="flex-1 h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal" />
        <button class="h-12 px-6 bg-teal text-white rounded-lg hover:bg-teal/90 transition-colors text-sm font-medium">
          {{ t('comingSoon.subscribe') }}
        </button>
      </div>
    </div>
  </div>
</template>
