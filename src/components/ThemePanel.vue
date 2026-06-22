<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import { useTheme } from '../composables/useTheme'

const { t } = useI18n()
const { isDark, primaryColor, colorMap, toggleDark, setPrimaryColor } = useTheme()
const expanded = ref(false)

const themeColors = [
  '#ef4444', '#ec4899', '#f97316', '#eab308', '#84cc16', '#22c55e',
  '#00aca0', '#06b6d4', '#3b82f6', '#a855f7', '#6561e4', '#6b7280'
]
</script>

<template>
  <div class="fixed right-0 top-1/2 -translate-y-1/2 z-50">
    <button
      class="text-white/60 hover:text-white w-10 h-10 flex items-center justify-center rounded-l-lg border border-r-0 border-white/10"
      style="background: var(--bg-card)"
      @click="expanded = !expanded"
    >
      <i class="fa fa-cog"></i>
    </button>
  </div>

  <Transition name="slide">
    <div
      v-if="expanded"
      class="fixed right-0 top-0 bottom-0 w-[300px] z-50 border-l overflow-y-auto"
      style="background: var(--bg-card); border-color: var(--border-color)"
    >
      <div class="p-4">
        <h5 class="text-sm font-semibold mb-3" style="color: var(--text-primary)">{{ t('theme.appSettings') }}</h5>

        <!-- Theme Colors -->
        <div class="flex flex-wrap gap-2 mb-4">
          <button
            v-for="color in themeColors" :key="color"
            class="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110"
            :style="{ backgroundColor: color, borderColor: primaryColor === color ? '#fff' : 'transparent' }"
            :title="colorMap[color]"
            @click="setPrimaryColor(color)"
          />
        </div>

        <div class="border-t pt-3 space-y-3" style="border-color: var(--border-color)">
          <!-- Dark Mode -->
          <div class="flex items-center justify-between">
            <span class="text-sm" style="color: var(--text-primary)">{{ t('theme.darkMode') }}</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="sr-only peer" :checked="isDark" @change="toggleDark" />
              <div class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal"></div>
            </label>
          </div>

          <!-- Header Fixed -->
          <div class="flex items-center justify-between">
            <span class="text-sm" style="color: var(--text-primary)">{{ t('theme.headerFixed') }}</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked class="sr-only peer" />
              <div class="w-9 h-5 bg-white/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal"></div>
            </label>
          </div>

          <!-- Sidebar Fixed -->
          <div class="flex items-center justify-between">
            <span class="text-sm" style="color: var(--text-primary)">{{ t('theme.sidebarFixed') }}</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked class="sr-only peer" />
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
