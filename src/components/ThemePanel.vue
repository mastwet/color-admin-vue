<script setup>
import { ref } from 'vue'

const expanded = ref(false)
const darkMode = ref(true)
const headerFixed = ref(true)
const sidebarFixed = ref(true)

const themeColors = [
  { name: 'Red', class: 'bg-red-500' },
  { name: 'Pink', class: 'bg-pink-500' },
  { name: 'Orange', class: 'bg-orange-500' },
  { name: 'Yellow', class: 'bg-yellow-500' },
  { name: 'Lime', class: 'bg-lime' },
  { name: 'Green', class: 'bg-green-500' },
  { name: 'Default', class: 'bg-teal', active: true },
  { name: 'Cyan', class: 'bg-cyan-500' },
  { name: 'Blue', class: 'bg-blue-500' },
  { name: 'Purple', class: 'bg-purple-500' },
  { name: 'Indigo', class: 'bg-indigo' },
  { name: 'Black', class: 'bg-gray-600' }
]
</script>

<template>
  <div class="fixed right-0 top-1/2 -translate-y-1/2 z-50">
    <button
      class="bg-[#272b30] text-white/60 hover:text-white w-10 h-10 flex items-center justify-center rounded-l-lg border border-r-0 border-white/10"
      @click="expanded = !expanded"
    >
      <i class="fa fa-cog"></i>
    </button>
  </div>

  <Transition name="slide">
    <div
      v-if="expanded"
      class="fixed right-0 top-0 bottom-0 w-[300px] bg-[#272b30] z-50 border-l border-white/10 overflow-y-auto"
    >
      <div class="p-4">
        <h5 class="text-white text-sm font-semibold mb-3">App Settings</h5>
        <div class="flex flex-wrap gap-2 mb-4">
          <button
            v-for="c in themeColors" :key="c.name"
            :class="[c.class, 'w-6 h-6 rounded-full border-2', c.active ? 'border-white' : 'border-transparent']"
            :title="c.name"
          />
        </div>
        <div class="border-t border-white/10 pt-3 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-white">Dark Mode</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="darkMode" type="checkbox" class="sr-only peer" />
              <div class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal"></div>
            </label>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-white">Header Fixed</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="headerFixed" type="checkbox" class="sr-only peer" />
              <div class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal"></div>
            </label>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-white">Sidebar Fixed</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="sidebarFixed" type="checkbox" class="sr-only peer" />
              <div class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.slide-enter-active, .slide-leave-active { transition: transform 0.3s ease; }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
</style>
