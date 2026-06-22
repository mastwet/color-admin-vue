<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const prompt = ref('')
const selectedRatio = ref('Ratio')
const selectedStyle = ref('Style')
const generating = ref(false)
const generated = ref([])
const showResults = ref(false)

const ratioOptions = ['None', '1:1 (Square)', '16:9 (Widescreen)', '4:3 (Standard)', '3:2 (Classic)', '21:9 (Ultra Wide)', '9:16 (Portrait)']
const styleOptions = ['None', 'Realistic', 'Anime', 'Cyberpunk', 'Pixel Art', 'Cartoon', 'Sketch', 'Fantasy', 'Neon']

const tools = [
  { title: 'Text to Image', desc: 'Turn your words into stunning visuals with AI-generated artwork.', icon: 'fa-image', gradient: 'from-blue-600/80 to-purple-600/80' },
  { title: 'Text to PNG', desc: 'Create high-quality PNG images from text with transparency support.', icon: 'fa-layer-group', gradient: 'from-teal/80 to-cyan-600/80' },
  { title: 'Image Editor', desc: 'Enhance, modify, and perfect your images with powerful editing tools.', icon: 'fa-paint-brush', gradient: 'from-orange-500/80 to-red-500/80' },
  { title: 'Reimagine', desc: 'Transform and regenerate images with fresh, AI-powered creativity.', icon: 'fa-sync-alt', gradient: 'from-pink-500/80 to-purple-600/80' }
]

function generate() {
  if (!prompt.value.trim()) return
  generating.value = true
  showResults.value = true
  generated.value = []

  setTimeout(() => {
    generated.value = [
      { id: 1, prompt: prompt.value, style: selectedStyle.value !== 'None' ? selectedStyle.value : 'Default' },
      { id: 2, prompt: prompt.value, style: selectedStyle.value !== 'None' ? selectedStyle.value : 'Default' },
      { id: 3, prompt: prompt.value, style: selectedStyle.value !== 'None' ? selectedStyle.value : 'Default' },
      { id: 4, prompt: prompt.value, style: selectedStyle.value !== 'None' ? selectedStyle.value : 'Default' }
    ]
    generating.value = false
  }, 3000)
}
</script>

<template>
  <div>
    <!-- Hero Card -->
    <div class="relative rounded-2xl overflow-hidden mb-6">
      <!-- Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(20,184,166,0.15),transparent)]"></div>

      <!-- Content -->
      <div class="relative px-6 py-10 md:px-10 md:py-14">
        <!-- AI Badge -->
        <div class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 rounded-full text-xs font-bold text-white/70 mb-8">
          <span class="flex items-center gap-0.5">
            <span class="w-1.5 h-1.5 rounded-full bg-white/50"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-white/30"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-white/15"></span>
          </span>
          AI-Generator
        </div>

        <!-- Title -->
        <h1 class="text-center text-3xl md:text-4xl font-bold text-white mb-3">
          Describe your
          <span class="bg-gradient-to-r from-teal to-blue-400 bg-clip-text text-transparent">ideas</span>
          and generate
        </h1>
        <p class="text-center text-white/50 text-base md:text-lg mb-8 max-w-xl mx-auto">
          Transform your words into visual masterpieces: Leverage AI technology to craft breathtaking images.
        </p>

        <!-- Prompt Input -->
        <div class="relative max-w-xl mx-auto mb-4">
          <input v-model="prompt" @keydown.enter="generate" type="text"
            class="w-full h-14 pl-5 pr-32 bg-black/40 backdrop-blur-sm border-2 border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:border-teal/50 placeholder-white/30"
            placeholder="Write a prompt to generate" />
          <button @click="generate" :disabled="generating || !prompt.trim()"
            class="absolute right-2 top-2 bottom-2 px-5 bg-gradient-to-r from-blue-500 to-teal text-white rounded-xl text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2">
            <template v-if="generating">
              <i class="fa fa-spinner fa-spin"></i> Generating
            </template>
            <template v-else>
              Generate <i class="fa fa-arrow-right"></i>
            </template>
          </button>
        </div>

        <!-- Options -->
        <div class="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-xl mx-auto">
          <label class="inline-flex items-center gap-2 px-3 py-2 bg-black/30 backdrop-blur-sm rounded-xl text-xs font-bold text-white/70 cursor-pointer hover:bg-black/50 transition-colors">
            <i class="fa fa-plus"></i> Upload Image
            <input type="file" accept="image/*" class="hidden" />
          </label>

          <!-- Ratio Dropdown -->
          <div class="relative group">
            <button class="flex items-center gap-2 px-3 py-2 bg-black/30 backdrop-blur-sm rounded-xl text-xs font-bold text-white/70 hover:bg-black/50 transition-colors">
              <i class="fa fa-globe"></i> {{ selectedRatio }} <i class="fa fa-chevron-down opacity-50 text-[10px]"></i>
            </button>
            <div class="absolute top-full left-0 mt-1 w-44 bg-gray-800 border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              <button v-for="opt in ratioOptions" :key="opt" @click="selectedRatio = opt"
                class="block w-full text-left px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 first:rounded-t-lg last:rounded-b-lg">
                {{ opt }}
              </button>
            </div>
          </div>

          <!-- Style Dropdown -->
          <div class="relative group">
            <button class="flex items-center gap-2 px-3 py-2 bg-black/30 backdrop-blur-sm rounded-xl text-xs font-bold text-white/70 hover:bg-black/50 transition-colors">
              <i class="fa fa-palette"></i> {{ selectedStyle }} <i class="fa fa-chevron-down opacity-50 text-[10px]"></i>
            </button>
            <div class="absolute top-full right-0 mt-1 w-40 bg-gray-800 border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              <button v-for="opt in styleOptions" :key="opt" @click="selectedStyle = opt"
                class="block w-full text-left px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 first:rounded-t-lg last:rounded-b-lg">
                {{ opt }}
              </button>
            </div>
          </div>
        </div>

        <!-- Image Generation Tools -->
        <h4 class="text-white font-semibold mb-4">Image generation tools</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div v-for="tool in tools" :key="tool.title"
            class="relative rounded-xl overflow-hidden h-44 cursor-pointer group">
            <div class="absolute inset-0 bg-gradient-to-br" :class="tool.gradient"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div class="relative h-full flex flex-col justify-end p-4">
              <i :class="['fa', tool.icon, 'text-2xl text-white/80 mb-2']"></i>
              <div class="text-white font-bold text-base">{{ tool.title }}</div>
              <div class="text-white/60 text-xs mt-0.5">{{ tool.desc }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Generating State -->
    <div v-if="showResults && generating" class="mb-6">
      <h4 class="text-white font-semibold mb-2">Generating</h4>
      <div class="flex items-center gap-2 text-white/50 text-sm mb-4">
        <i class="fa fa-info-circle"></i>
        <span>This is a simulated AI-generated response. Please note that the image was not created by an actual AI model.</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="i in 4" :key="i" class="aspect-[3/2] rounded-xl overflow-hidden">
          <div class="w-full h-full bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse bg-[length:200%_100%]" style="animation: shimmer 1.5s infinite;"></div>
        </div>
      </div>
    </div>

    <!-- Generated Results -->
    <div v-if="showResults && !generating && generated.length" class="mb-6">
      <h4 class="text-white font-semibold mb-2">AI-Generated Result</h4>
      <div class="flex items-center gap-2 text-white/50 text-sm mb-4">
        <i class="fa fa-info-circle"></i>
        <span>This is a simulated AI-generated response. Please note that the image was not created by an actual AI model.</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="img in generated" :key="img.id"
          class="relative aspect-[3/2] rounded-xl overflow-hidden group cursor-pointer">
          <div class="absolute inset-0 bg-gradient-to-br from-teal/20 via-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <i class="fa fa-image text-4xl text-white/10"></i>
          </div>
          <!-- Hover Overlay -->
          <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button class="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <i class="fa fa-download text-sm"></i>
            </button>
            <button class="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <i class="fa fa-share text-sm"></i>
            </button>
            <button class="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <i class="fa fa-heart text-sm"></i>
            </button>
          </div>
          <!-- Info Bar -->
          <div class="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/80 to-transparent">
            <div class="text-white text-xs truncate">{{ img.prompt }}</div>
            <div class="text-white/40 text-[10px]">{{ img.style }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
