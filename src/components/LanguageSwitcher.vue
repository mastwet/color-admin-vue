<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const { setLocale, currentLocale } = useI18n()
const showDropdown = ref(false)

function switchLang(lang) {
  setLocale(lang)
  showDropdown.value = false
}
</script>

<template>
  <div class="relative">
    <button
      class="flex items-center gap-1 text-white/60 hover:text-white px-2 py-1 text-sm"
      @click="showDropdown = !showDropdown"
    >
      <i class="fa fa-globe"></i>
      <span class="hidden sm:inline">{{ currentLocale === 'en' ? 'EN' : '中文' }}</span>
    </button>
    <div
      v-if="showDropdown"
      class="absolute right-0 top-full mt-1 w-28 bg-[#272b30] rounded shadow-xl border border-white/10 z-50"
    >
      <button
        class="block w-full text-left px-4 py-2 text-sm hover:bg-white/5"
        :class="currentLocale === 'en' ? 'text-teal' : 'text-white/80'"
        @click="switchLang('en')"
      >
        English
      </button>
      <button
        class="block w-full text-left px-4 py-2 text-sm hover:bg-white/5"
        :class="currentLocale === 'zh' ? 'text-teal' : 'text-white/80'"
        @click="switchLang('zh')"
      >
        中文
      </button>
    </div>
  </div>
</template>
