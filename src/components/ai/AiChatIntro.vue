<script setup>
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()
const emit = defineEmits(['select-prompt'])

const suggestions = [
  { id: 1, icon: 'fa-plane', titleKey: 'aiChat.suggest1', descKey: 'aiChat.suggest1Desc' },
  { id: 2, icon: 'fa-paper-plane', titleKey: 'aiChat.suggest2', descKey: 'aiChat.suggest2Desc' },
  { id: 3, icon: 'fa-layer-group', titleKey: 'aiChat.suggest3', descKey: 'aiChat.suggest3Desc' },
  { id: 4, icon: 'fa-code', titleKey: 'aiChat.suggest4', descKey: 'aiChat.suggest4Desc' },
  { id: 5, icon: 'fa-lightbulb', titleKey: 'aiChat.suggest5', descKey: 'aiChat.suggest5Desc' },
  { id: 6, icon: 'fa-pen-fancy', titleKey: 'aiChat.suggest6', descKey: 'aiChat.suggest6Desc' }
]

function selectPrompt(suggestion) {
  emit('select-prompt', t(suggestion.titleKey))
}
</script>

<template>
  <div class="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
    <div class="max-w-5xl mx-auto">
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold mb-1">
        <span class="bg-gradient-to-r from-blue-500 to-teal bg-clip-text text-transparent">{{ t('aiChat.welcomeTitle') }}</span>
      </h1>
      <h2 class="text-xl sm:text-2xl font-bold text-white mb-6">{{ t('aiChat.welcomeSubtitle') }}</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        <button
          v-for="s in suggestions"
          :key="s.id"
          class="group text-left bg-white/[0.03] hover:bg-white/[0.06] border-0 rounded-2xl p-4 transition-all cursor-pointer"
          @click="selectPrompt(s)"
        >
          <div class="mb-3">
            <i :class="['fa', s.icon, 'text-2xl text-white/40']"></i>
          </div>
          <div class="text-sm font-semibold text-white/60 mb-1">{{ t(s.titleKey) }}</div>
          <div class="text-base font-bold text-white">{{ t(s.descKey) }}</div>
        </button>
      </div>
    </div>
  </div>
</template>
