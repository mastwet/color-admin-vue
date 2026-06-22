<template>
  <div class="min-h-screen bg-[#1a1d23] p-6">
    <div class="mb-6">
      <nav class="flex" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2 text-sm text-gray-400">
          <li>
            <router-link to="/" class="hover:text-white transition-colors">Home</router-link>
          </li>
          <li><span class="mx-2">/</span></li>
          <li>
            <span class="text-gray-500">UI Elements</span>
          </li>
          <li><span class="mx-2">/</span></li>
          <li class="text-white font-medium">Ionicons</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Ionicons</h1>
      <p class="text-gray-400 mt-1">Premium open-source icon pack for web, iOS, Android, and desktop apps.</p>
    </div>

    <div class="space-y-6">
      <!-- Common Ionicons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Common Ionicons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in ionicons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <iconify-icon :icon="icon.icon" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="ioniconsCode" title="Common Ionicons" />
        </div>
      </div>

      <!-- Icon Sizes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Icon Sizes</h2>
        <div class="flex items-end gap-6 flex-wrap">
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-xs text-gray-300" />
            <span class="text-xs text-gray-400">xs</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-sm text-gray-300" />
            <span class="text-xs text-gray-400">sm</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-base text-gray-300" />
            <span class="text-xs text-gray-400">base</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-lg text-gray-300" />
            <span class="text-xs text-gray-400">lg</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-xl text-gray-300" />
            <span class="text-xs text-gray-400">xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-2xl text-gray-300" />
            <span class="text-xs text-gray-400">2xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-3xl text-gray-300" />
            <span class="text-xs text-gray-400">3xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="ion:home" class="text-5xl text-gray-300" />
            <span class="text-xs text-gray-400">5xl</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconSizesCode" title="Icon Sizes" />
        </div>
      </div>

      <!-- Icon Colors -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Icon Colors</h2>
        <div class="flex gap-6 flex-wrap">
          <iconify-icon icon="ion:heart" class="text-2xl text-red-500" />
          <iconify-icon icon="ion:star" class="text-2xl text-yellow-500" />
          <iconify-icon icon="ion:checkmark-circle" class="text-2xl text-green-500" />
          <iconify-icon icon="ion:information-circle" class="text-2xl text-blue-500" />
          <iconify-icon icon="ion:warning" class="text-2xl text-orange-500" />
          <iconify-icon icon="ion:notifications" class="text-2xl text-purple-500" />
          <iconify-icon icon="ion:chatbubble" class="text-2xl text-cyan-500" />
          <iconify-icon icon="ion:diamond" class="text-2xl text-pink-500" />
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconColorsCode" title="Icon Colors" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../components/ui/CodeBlock.vue'

const ionicons = [
  { name: 'home', icon: 'ion:home' },
  { name: 'person', icon: 'ion:person' },
  { name: 'settings', icon: 'ion:settings' },
  { name: 'notifications', icon: 'ion:notifications' },
  { name: 'mail', icon: 'ion:mail' },
  { name: 'star', icon: 'ion:star' },
  { name: 'heart', icon: 'ion:heart' },
  { name: 'lock-closed', icon: 'ion:lock-closed' },
  { name: 'checkmark', icon: 'ion:checkmark' },
  { name: 'close', icon: 'ion:close' },
  { name: 'add', icon: 'ion:add' },
  { name: 'arrow-back', icon: 'ion:arrow-back' },
  { name: 'arrow-forward', icon: 'ion:arrow-forward' },
  { name: 'download', icon: 'ion:download' },
  { name: 'upload', icon: 'ion:upload' },
  { name: 'trash', icon: 'ion:trash' },
  { name: 'create', icon: 'ion:create' },
  { name: 'eye', icon: 'ion:eye' },
  { name: 'search', icon: 'ion:search' },
  { name: 'menu', icon: 'ion:menu' },
  { name: 'chevron-down', icon: 'ion:chevron-down' },
  { name: 'chevron-up', icon: 'ion:chevron-up' },
]

const ioniconsCode = `<iconify-icon icon="ion:home" />
<iconify-icon icon="ion:person" />
<iconify-icon icon="ion:settings" />
<iconify-icon icon="ion:notifications" />
<iconify-icon icon="ion:mail" />
<iconify-icon icon="ion:star" />
<iconify-icon icon="ion:heart" />
<iconify-icon icon="ion:lock-closed" />
<iconify-icon icon="ion:checkmark" />
<iconify-icon icon="ion:close" />
<iconify-icon icon="ion:add" />
<iconify-icon icon="ion:arrow-back" />
<iconify-icon icon="ion:arrow-forward" />
<iconify-icon icon="ion:download" />
<iconify-icon icon="ion:upload" />
<iconify-icon icon="ion:trash" />
<iconify-icon icon="ion:create" />
<iconify-icon icon="ion:eye" />
<iconify-icon icon="ion:search" />
<iconify-icon icon="ion:menu" />
<iconify-icon icon="ion:chevron-down" />
<iconify-icon icon="ion:chevron-up" />`

const iconSizesCode = `<iconify-icon icon="ion:home" class="text-xs" />
<iconify-icon icon="ion:home" class="text-sm" />
<iconify-icon icon="ion:home" class="text-base" />
<iconify-icon icon="ion:home" class="text-lg" />
<iconify-icon icon="ion:home" class="text-xl" />
<iconify-icon icon="ion:home" class="text-2xl" />
<iconify-icon icon="ion:home" class="text-3xl" />
<iconify-icon icon="ion:home" class="text-5xl" />`

const iconColorsCode = `<iconify-icon icon="ion:heart" class="text-red-500" />
<iconify-icon icon="ion:star" class="text-yellow-500" />
<iconify-icon icon="ion:checkmark-circle" class="text-green-500" />
<iconify-icon icon="ion:information-circle" class="text-blue-500" />
<iconify-icon icon="ion:warning" class="text-orange-500" />
<iconify-icon icon="ion:notifications" class="text-purple-500" />
<iconify-icon icon="ion:chatbubble" class="text-cyan-500" />
<iconify-icon icon="ion:diamond" class="text-pink-500" />`
</script>
