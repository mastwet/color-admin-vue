<script setup>
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const dateRange = '1 Jun 2025 - 7 Jun 2025'
const prevDate = '24 Mar-30 Apr 2025'
</script>

<template>
  <div class="flex flex-wrap items-center gap-2 mb-4">
    <button class="bg-[#272b30] text-white px-4 py-2 rounded flex items-center gap-2 text-sm hover:bg-[#2f3338] transition-colors">
      <i class="fa fa-calendar text-white/40"></i>
      <span>{{ dateRange }}</span>
      <i class="fa fa-caret-down text-white/40 text-xs ml-1"></i>
    </button>
    <div class="text-sm text-white/60 font-semibold mt-1 sm:mt-0">
      {{ t('dateRange.compared') }} <span>{{ prevDate }}</span>
    </div>
  </div>
</template>
