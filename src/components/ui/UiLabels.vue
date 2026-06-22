<script setup>
import CodeBlock from './CodeBlock.vue'

const labelColors = [
  { name: 'Default', class: 'bg-gray-500' },
  { name: 'Primary', class: 'bg-blue-500' },
  { name: 'Success', class: 'bg-green-500' },
  { name: 'Info', class: 'bg-cyan-500' },
  { name: 'Warning', class: 'bg-orange-500' },
  { name: 'Danger', class: 'bg-red-500' },
  { name: 'Pink', class: 'bg-pink-500' },
  { name: 'Purple', class: 'bg-purple-500' },
  { name: 'Indigo', class: 'bg-indigo' },
  { name: 'Lime', class: 'bg-lime' },
  { name: 'Yellow', class: 'bg-yellow-500' },
  { name: 'Teal', class: 'bg-teal' }
]

const labelCode = `<template>
  <div class="flex flex-wrap gap-2">
    <span v-for="label in labels" :key="label.name"
      :class="[label.class, 'px-2 py-0.5 text-xs font-semibold text-white rounded']">
      {{ label.name }}
    </span>
  </div>
</template>`
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
    <div class="flex items-center justify-between px-5 py-3 border-b border-white/5">
      <h4 class="text-sm font-semibold text-white">Labels</h4>
    </div>
    <div class="p-5">
      <div class="flex flex-wrap gap-2">
        <span
          v-for="label in labelColors"
          :key="label.name"
          :class="[label.class, 'px-2 py-0.5 text-xs font-semibold text-white rounded']"
        >
          {{ label.name }}
        </span>
      </div>
    </div>
    <CodeBlock title="Vue Code" :code="labelCode" />
  </div>
</template>
