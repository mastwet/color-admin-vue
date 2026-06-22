<script setup>
defineProps({
  title: String,
  noPadding: Boolean
})
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-3">
    <div v-if="title || $slots.title" class="px-6 py-4 border-b border-white/10 flex items-center justify-between">
      <h4 class="text-white font-medium text-sm">
        <slot name="title">{{ title }}</slot>
      </h4>
      <div v-if="$slots.actions" class="flex gap-1">
        <slot name="actions" />
      </div>
    </div>
    <div :class="noPadding ? '' : 'p-6'">
      <slot />
    </div>
  </div>
</template>
