<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const images = [
  { id: 1, title: 'Mountain Landscape', category: 'Nature' },
  { id: 2, title: 'City Skyline', category: 'Urban' },
  { id: 3, title: 'Ocean Sunset', category: 'Nature' },
  { id: 4, title: 'Abstract Art', category: 'Art' },
  { id: 5, title: 'Forest Path', category: 'Nature' },
  { id: 6, title: 'Modern Architecture', category: 'Urban' },
  { id: 7, title: 'Desert Dunes', category: 'Nature' },
  { id: 8, title: 'Street Photography', category: 'Urban' },
  { id: 9, title: 'Floral Close-up', category: 'Nature' }
]

const categories = ['All', 'Nature', 'Urban', 'Art']
const activeCategory = ref('All')

const filteredImages = ref(images)

function filterByCategory(cat) {
  activeCategory.value = cat
  filteredImages.value = cat === 'All' ? images : images.filter(img => img.category === cat)
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('gallery.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('gallery.title') }}</h1>

    <!-- Category Filter -->
    <div class="flex gap-2 mb-6">
      <button v-for="cat in categories" :key="cat" @click="filterByCategory(cat)"
        class="px-3 py-1.5 text-sm rounded transition-colors"
        :class="activeCategory === cat ? 'bg-teal text-white' : 'bg-white/10 text-white/60 hover:bg-white/20'">
        {{ cat }}
      </button>
    </div>

    <!-- Image Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="img in filteredImages" :key="img.id"
        class="group relative bg-gray-800 rounded-lg overflow-hidden aspect-[4/3] cursor-pointer">
        <!-- Placeholder Image -->
        <div class="absolute inset-0 bg-gradient-to-br from-teal/20 to-blue-500/20 flex items-center justify-center">
          <i class="fa fa-image text-4xl text-white/20"></i>
        </div>

        <!-- Hover Overlay -->
        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div class="flex gap-3">
            <button class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <i class="fa fa-eye text-sm"></i>
            </button>
            <button class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <i class="fa fa-download text-sm"></i>
            </button>
            <button class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <i class="fa fa-share text-sm"></i>
            </button>
          </div>
        </div>

        <!-- Info Bar -->
        <div class="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
          <div class="text-white text-sm font-medium">{{ img.title }}</div>
          <div class="text-white/50 text-xs">{{ img.category }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
