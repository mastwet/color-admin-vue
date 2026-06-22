<script setup>
defineProps({
  items: {
    type: Array,
    required: true
    // [{ label: 'Home', href: '/' }, { label: 'Dashboard' }]
  }
})
</script>

<template>
  <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
    <template v-for="(item, i) in items" :key="i">
      <li v-if="i > 0" class="text-white/20">/</li>
      <li>
        <router-link v-if="item.href" :to="item.href" class="hover:text-white transition-colors">{{ item.label }}</router-link>
        <span v-else class="text-white/60">{{ item.label }}</span>
      </li>
    </template>
  </ol>
</template>
