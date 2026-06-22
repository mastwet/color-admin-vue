<script setup>
import { ref } from 'vue'

defineProps({
  title: String,
  code: String
})

const expanded = ref(false)
</script>

<template>
  <div class="mt-4 border-t border-white/5">
    <button
      class="w-full flex items-center justify-between px-4 py-2 text-xs text-white/40 hover:text-white/60 transition-colors"
      @click="expanded = !expanded"
    >
      <span><i class="fa fa-code mr-1"></i> {{ title || 'Vue Code' }}</span>
      <i class="fa fa-chevron-down text-[10px] transition-transform" :class="{ 'rotate-180': expanded }"></i>
    </button>
    <div v-if="expanded" class="px-4 pb-4">
      <pre class="bg-gray-900 rounded-lg p-4 overflow-x-auto text-xs text-green-400 font-mono"><code>{{ code }}</code></pre>
    </div>
  </div>
</template>
