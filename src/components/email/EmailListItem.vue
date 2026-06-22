<script setup>
import { computed } from 'vue'

const props = defineProps({
  email: Object,
  selected: Boolean
})

const emit = defineEmits(['toggle-select'])

const avatarColors = [
  'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-red-500', 'bg-teal'
]

const avatarColor = computed(() => {
  const idx = (props.email.sender?.charCodeAt(0) || 0) % avatarColors.length
  return avatarColors[idx]
})

const initial = computed(() => props.email.sender?.[0]?.toUpperCase() || '?')
</script>

<template>
  <div class="flex items-center gap-3 px-4 py-3 border-b border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer"
    :class="{ 'bg-teal/5': email.unread }">
    <input type="checkbox" :checked="selected" @change="emit('toggle-select')"
      class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal focus:ring-teal flex-shrink-0" />
    <div :class="[avatarColor, 'w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0']">
      {{ initial }}
    </div>
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2">
        <span class="text-sm truncate" :class="email.unread ? 'text-white font-semibold' : 'text-white/70'">{{ email.sender }}</span>
        <span class="text-[10px] text-white/30 flex-shrink-0 ml-auto">{{ email.time }}</span>
      </div>
      <div class="text-sm truncate" :class="email.unread ? 'text-white/80' : 'text-white/50'">{{ email.subject }}</div>
      <div class="text-xs text-white/30 truncate">{{ email.preview }}</div>
    </div>
  </div>
</template>
