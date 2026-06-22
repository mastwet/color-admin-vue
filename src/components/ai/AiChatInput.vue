<script setup>
import { ref } from 'vue'
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()
const emit = defineEmits(['send'])
const message = ref('')

function send() {
  const text = message.value.trim()
  if (!text) return
  emit('send', text)
  message.value = ''
}

function onKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    send()
  }
}
</script>

<template>
  <div class="px-4 lg:px-6 pb-4">
    <div class="relative">
      <!-- Left buttons -->
      <div class="absolute left-3 bottom-3 flex items-center gap-0.5">
        <button class="w-8 h-8 flex items-center justify-center text-white/30 hover:text-white/60 rounded-lg hover:bg-white/5 transition-colors">
          <i class="fa fa-plus"></i>
        </button>
        <button class="w-8 h-8 flex items-center justify-center text-white/30 hover:text-white/60 rounded-lg hover:bg-white/5 transition-colors">
          <i class="fa fa-globe"></i>
        </button>
        <button class="w-8 h-8 flex items-center justify-center text-white/30 hover:text-white/60 rounded-lg hover:bg-white/5 transition-colors">
          <i class="fa fa-microphone"></i>
        </button>
      </div>

      <!-- Input -->
      <input
        v-model="message"
        type="text"
        :placeholder="t('aiChat.sendPlaceholder')"
        class="w-full bg-white/5 border-0 rounded-2xl px-4 pt-3 pb-12 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-white/10 transition-shadow"
        @keydown="onKeydown"
      />

      <!-- Send button -->
      <div class="absolute right-3 bottom-3">
        <button
          class="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal text-white rounded-xl flex items-center justify-center transition-all hover:shadow-lg hover:shadow-teal/20 disabled:opacity-30 disabled:cursor-not-allowed"
          :disabled="!message.trim()"
          @click="send"
        >
          <i class="fa fa-arrow-right text-sm"></i>
        </button>
      </div>
    </div>
  </div>
</template>
