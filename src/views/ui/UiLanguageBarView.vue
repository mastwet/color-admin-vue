<template>
  <div class="min-h-screen bg-[#1a1d23] p-6">
    <div class="mb-6">
      <nav class="flex" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2 text-sm text-gray-400">
          <li>
            <router-link to="/" class="hover:text-white transition-colors">Home</router-link>
          </li>
          <li><span class="mx-2">/</span></li>
          <li>
            <span class="text-gray-500">UI Elements</span>
          </li>
          <li><span class="mx-2">/</span></li>
          <li class="text-white font-medium">Language Bar</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Language Bar</h1>
      <p class="text-gray-400 mt-1">Language selector bar with country flag icons and language switching support.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Language Flags Display -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Language Flags</h2>
        <div class="flex flex-wrap gap-4">
          <div v-for="lang in languages" :key="lang.code" class="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer">
            <span class="text-2xl">{{ lang.flag }}</span>
            <span class="text-gray-300 text-sm">{{ lang.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="languageFlagsCode" title="Language Flags" />
        </div>
      </div>

      <!-- Language Selector Bar -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Language Selector Bar</h2>
        <div class="flex items-center gap-2 bg-gray-900 rounded-lg p-2">
          <button
            v-for="lang in languages"
            :key="lang.code"
            @click="selectedLang = lang.code"
            :class="[
              'flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm',
              selectedLang === lang.code
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            ]"
          >
            <span class="text-lg">{{ lang.flag }}</span>
            <span>{{ lang.code.toUpperCase() }}</span>
          </button>
        </div>
        <div class="mt-4 p-4 bg-gray-900 rounded-lg">
          <p class="text-gray-400 text-sm">Selected: <span class="text-white font-medium">{{ selectedLanguageName }}</span></p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="selectorBarCode" title="Language Selector Bar" />
        </div>
      </div>

      <!-- Country Flag Icons Grid -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Country Flag Icons</h2>
        <div class="grid grid-cols-4 sm:grid-cols-6 gap-3">
          <div v-for="country in countries" :key="country.code" class="flex flex-col items-center gap-1 p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer group">
            <span class="text-3xl group-hover:scale-110 transition-transform">{{ country.flag }}</span>
            <span class="text-gray-400 text-xs">{{ country.code }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="countryFlagsCode" title="Country Flag Icons" />
        </div>
      </div>

      <!-- Language Dropdown -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Language Dropdown</h2>
        <div class="relative inline-block">
          <button @click="dropdownOpen = !dropdownOpen" class="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-white">
            <span class="text-xl">{{ currentFlag }}</span>
            <span>{{ selectedLang.toUpperCase() }}</span>
            <i class="fa fa-chevron-down text-xs ml-2 transition-transform" :class="{ 'rotate-180': dropdownOpen }"></i>
          </button>
          <div v-if="dropdownOpen" class="absolute top-full left-0 mt-2 w-48 bg-gray-700 rounded-lg shadow-xl border border-gray-600 overflow-hidden z-10">
            <button
              v-for="lang in languages"
              :key="lang.code"
              @click="selectLanguage(lang.code)"
              :class="[
                'w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors',
                selectedLang === lang.code
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-gray-300 hover:bg-gray-600'
              ]"
            >
              <span class="text-lg">{{ lang.flag }}</span>
              <span>{{ lang.name }}</span>
            </button>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="dropdownCode" title="Language Dropdown" />
        </div>
      </div>

      <!-- Inline Language Switcher -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Inline Language Switcher</h2>
        <div class="flex items-center gap-1 bg-gray-900 rounded-full p-1 w-fit">
          <button
            v-for="lang in languages.slice(0, 5)"
            :key="lang.code"
            @click="inlineLang = lang.code"
            :class="[
              'flex items-center gap-1 px-3 py-1.5 rounded-full text-xs transition-all',
              inlineLang === lang.code
                ? 'bg-white text-gray-900 font-medium'
                : 'text-gray-400 hover:text-white'
            ]"
          >
            <span>{{ lang.flag }}</span>
            <span>{{ lang.code.toUpperCase() }}</span>
          </button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="inlineSwitcherCode" title="Inline Language Switcher" />
        </div>
      </div>

      <!-- Language Bar with Labels -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Language Bar with Labels</h2>
        <div class="space-y-2">
          <button
            v-for="lang in languages"
            :key="lang.code"
            @click="labeledLang = lang.code"
            :class="[
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
              labeledLang === lang.code
                ? 'bg-blue-500/20 border border-blue-500/50 text-white'
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white'
            ]"
          >
            <span class="text-2xl">{{ lang.flag }}</span>
            <div class="flex-1 text-left">
              <p class="font-medium">{{ lang.name }}</p>
              <p class="text-xs text-gray-500">{{ lang.native }}</p>
            </div>
            <i v-if="labeledLang === lang.code" class="fa fa-check text-blue-400"></i>
          </button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="labeledBarCode" title="Language Bar with Labels" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

const languages = [
  { code: 'en', name: 'English', native: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', native: 'Русский', flag: '🇷🇺' },
  { code: 'zh', name: 'Chinese', native: '中文', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
]

const countries = [
  { code: 'US', flag: '🇺🇸' },
  { code: 'GB', flag: '🇬🇧' },
  { code: 'DE', flag: '🇩🇪' },
  { code: 'FR', flag: '🇫🇷' },
  { code: 'ES', flag: '🇪🇸' },
  { code: 'IT', flag: '🇮🇹' },
  { code: 'PT', flag: '🇵🇹' },
  { code: 'NL', flag: '🇳🇱' },
  { code: 'RU', flag: '🇷🇺' },
  { code: 'CN', flag: '🇨🇳' },
  { code: 'JP', flag: '🇯🇵' },
  { code: 'KR', flag: '🇰🇷' },
  { code: 'IN', flag: '🇮🇳' },
  { code: 'BR', flag: '🇧🇷' },
  { code: 'MX', flag: '🇲🇽' },
  { code: 'SA', flag: '🇸🇦' },
  { code: 'AU', flag: '🇦🇺' },
  { code: 'CA', flag: '🇨🇦' },
]

const selectedLang = ref('en')
const inlineLang = ref('en')
const labeledLang = ref('en')
const dropdownOpen = ref(false)

const selectedLanguageName = computed(() => {
  return languages.find(l => l.code === selectedLang.value)?.name || ''
})

const currentFlag = computed(() => {
  return languages.find(l => l.code === selectedLang.value)?.flag || ''
})

function selectLanguage(code: string) {
  selectedLang.value = code
  dropdownOpen.value = false
}

const languageFlagsCode = `<div class="flex flex-wrap gap-4">
  <div class="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-lg">
    <span class="text-2xl">🇺🇸</span>
    <span>English</span>
  </div>
  <div class="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-lg">
    <span class="text-2xl">🇪🇸</span>
    <span>Spanish</span>
  </div>
  <div class="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-lg">
    <span class="text-2xl">🇫🇷</span>
    <span>French</span>
  </div>
</div>`

const selectorBarCode = `<div class="flex items-center gap-2 bg-gray-900 rounded-lg p-2">
  <button class="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-500 text-white">
    <span class="text-lg">🇺🇸</span>
    <span>EN</span>
  </button>
  <button class="flex items-center gap-2 px-4 py-2 rounded-md text-gray-400 hover:text-white">
    <span class="text-lg">🇪🇸</span>
    <span>ES</span>
  </button>
  <button class="flex items-center gap-2 px-4 py-2 rounded-md text-gray-400 hover:text-white">
    <span class="text-lg">🇫🇷</span>
    <span>FR</span>
  </button>
</div>`

const countryFlagsCode = `<div class="grid grid-cols-4 sm:grid-cols-6 gap-3">
  <div class="flex flex-col items-center gap-1 p-2 bg-gray-700 rounded-lg">
    <span class="text-3xl">🇺🇸</span>
    <span class="text-xs">US</span>
  </div>
  <div class="flex flex-col items-center gap-1 p-2 bg-gray-700 rounded-lg">
    <span class="text-3xl">🇬🇧</span>
    <span class="text-xs">GB</span>
  </div>
  <div class="flex flex-col items-center gap-1 p-2 bg-gray-700 rounded-lg">
    <span class="text-3xl">🇩🇪</span>
    <span class="text-xs">DE</span>
  </div>
</div>`

const dropdownCode = `<div class="relative inline-block">
  <button class="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg text-white">
    <span class="text-xl">🇺🇸</span>
    <span>EN</span>
    <i class="fa fa-chevron-down text-xs ml-2"></i>
  </button>
  <div class="absolute top-full left-0 mt-2 w-48 bg-gray-700 rounded-lg shadow-xl">
    <button class="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-gray-600">
      <span class="text-lg">🇺🇸</span>
      <span>English</span>
    </button>
    <button class="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-gray-600">
      <span class="text-lg">🇪🇸</span>
      <span>Spanish</span>
    </button>
  </div>
</div>`

const inlineSwitcherCode = `<div class="flex items-center gap-1 bg-gray-900 rounded-full p-1 w-fit">
  <button class="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-gray-900 font-medium text-xs">
    <span>🇺🇸</span>
    <span>EN</span>
  </button>
  <button class="flex items-center gap-1 px-3 py-1.5 rounded-full text-gray-400 hover:text-white text-xs">
    <span>🇪🇸</span>
    <span>ES</span>
  </button>
  <button class="flex items-center gap-1 px-3 py-1.5 rounded-full text-gray-400 hover:text-white text-xs">
    <span>🇫🇷</span>
    <span>FR</span>
  </button>
</div>`

const labeledBarCode = `<div class="space-y-2">
  <button class="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-500/20 border border-blue-500/50 text-white">
    <span class="text-2xl">🇺🇸</span>
    <div class="flex-1 text-left">
      <p class="font-medium">English</p>
      <p class="text-xs text-gray-500">English</p>
    </div>
    <i class="fa fa-check text-blue-400"></i>
  </button>
  <button class="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-700 text-gray-400">
    <span class="text-2xl">🇪🇸</span>
    <div class="flex-1 text-left">
      <p class="font-medium">Spanish</p>
      <p class="text-xs text-gray-500">Español</p>
    </div>
  </button>
</div>`
</script>
