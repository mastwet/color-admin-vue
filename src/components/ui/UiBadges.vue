<script setup>
import CodeBlock from './CodeBlock.vue'

const badgeColors = [
  { name: 'Primary', class: 'bg-blue-500' },
  { name: 'Info', class: 'bg-cyan-500' },
  { name: 'Purple', class: 'bg-purple-500' },
  { name: 'Indigo', class: 'bg-indigo' },
  { name: 'Success', class: 'bg-green-500' },
  { name: 'Green', class: 'bg-emerald-500' },
  { name: 'Lime', class: 'bg-lime' },
  { name: 'Warning', class: 'bg-orange-500' },
  { name: 'Yellow', class: 'bg-yellow-500' },
  { name: 'Danger', class: 'bg-red-500' },
  { name: 'Pink', class: 'bg-pink-500' },
  { name: 'Dark', class: 'bg-gray-600' }
]

const badgeCode = `<template>
  <div class="flex flex-wrap gap-2">
    <span v-for="badge in badges" :key="badge.name"
      :class="[badge.class, 'px-2.5 py-1 text-xs font-semibold text-white rounded']">
      {{ badge.name }}
    </span>
  </div>
</template>

<script setup>
const badges = [
  { name: 'Primary', class: 'bg-blue-500' },
  { name: 'Success', class: 'bg-green-500' },
  { name: 'Danger', class: 'bg-red-500' },
]
<\/script>`
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
    <div class="flex items-center justify-between px-5 py-3 border-b border-white/5">
      <h4 class="text-sm font-semibold text-white flex items-center gap-2">
        Badges
        <span class="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-[10px] rounded font-semibold">NEW</span>
      </h4>
    </div>
    <div class="p-5 space-y-6">
      <!-- Default Badges -->
      <div>
        <div class="text-xs text-white/40 mb-3">Default</div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="badge in badgeColors"
            :key="badge.name"
            :class="[badge.class, 'px-2.5 py-1 text-xs font-semibold text-white rounded']"
          >
            {{ badge.name }}
          </span>
        </div>
      </div>

      <!-- Rounded Badges -->
      <div>
        <div class="text-xs text-white/40 mb-3">Rounded</div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="badge in badgeColors"
            :key="badge.name"
            :class="[badge.class, 'px-2.5 py-1 text-xs font-semibold text-white rounded-full']"
          >
            {{ badge.name }}
          </span>
        </div>
      </div>

      <!-- Pill Badges -->
      <div>
        <div class="text-xs text-white/40 mb-3">Pill</div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="badge in badgeColors"
            :key="badge.name"
            :class="[badge.class, 'px-3 py-1 text-xs font-semibold text-white rounded-full']"
          >
            {{ badge.name }}
          </span>
        </div>
      </div>

      <!-- Sizes -->
      <div>
        <div class="text-xs text-white/40 mb-3">Sizes</div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2 py-0.5 text-[10px] font-semibold text-white bg-teal rounded">Extra Small</span>
          <span class="px-2.5 py-1 text-xs font-semibold text-white bg-teal rounded">Small</span>
          <span class="px-3 py-1.5 text-sm font-semibold text-white bg-teal rounded">Medium</span>
          <span class="px-4 py-2 text-base font-semibold text-white bg-teal rounded">Large</span>
        </div>
      </div>
    </div>
    <CodeBlock title="Vue Code" :code="badgeCode" />
  </div>
</template>
