<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const images = [
  { id: 1, title: 'Mountain View', h: 280 }, { id: 2, title: 'City Night', h: 200 },
  { id: 3, title: 'Ocean Waves', h: 240 }, { id: 4, title: 'Forest Trail', h: 300 },
  { id: 5, title: 'Desert Sand', h: 180 }, { id: 6, title: 'Snow Peak', h: 260 },
  { id: 7, title: 'Sunset Glow', h: 220 }, { id: 8, title: 'River Bend', h: 280 },
  { id: 9, title: 'Wildflowers', h: 200 }, { id: 10, title: 'Starlight', h: 250 },
  { id: 11, title: 'Autumn Leaves', h: 230 }, { id: 12, title: 'Coastal Rocks', h: 270 }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('galleryV2.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('galleryV2.title') }}</h1>

    <!-- Masonry Grid -->
    <div class="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
      <div v-for="img in images" :key="img.id"
        class="break-inside-avoid group relative bg-gray-800 rounded-lg overflow-hidden cursor-pointer">
        <div class="bg-gradient-to-br from-teal/10 to-purple-500/10 flex items-center justify-center"
          :style="{ height: img.h + 'px' }">
          <i class="fa fa-image text-4xl text-white/15"></i>
        </div>
        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div class="text-center">
            <div class="text-white font-medium">{{ img.title }}</div>
            <div class="flex gap-2 justify-center mt-2">
              <button class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30"><i class="fa fa-expand text-xs"></i></button>
              <button class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30"><i class="fa fa-heart text-xs"></i></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
