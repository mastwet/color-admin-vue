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
          <li class="text-white font-medium">Duotone Icons</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Duotone Icons</h1>
      <p class="text-gray-400 mt-1">Solar duotone icons with dual-tone rendering for a modern, layered look. Powered by Iconify.</p>
    </div>

    <div class="space-y-6">
      <!-- General Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">General Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in generalIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <iconify-icon :icon="icon.icon" class="text-3xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="generalIconsCode" title="General Icons" />
        </div>
      </div>

      <!-- Status Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Status Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in statusIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <iconify-icon :icon="icon.icon" class="text-3xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="statusIconsCode" title="Status Icons" />
        </div>
      </div>

      <!-- Communication Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Communication Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in communicationIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <iconify-icon :icon="icon.icon" class="text-3xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="communicationIconsCode" title="Communication Icons" />
        </div>
      </div>

      <!-- Media Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Media Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in mediaIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <iconify-icon :icon="icon.icon" class="text-3xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="mediaIconsCode" title="Media Icons" />
        </div>
      </div>

      <!-- Icon Sizes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Icon Sizes</h2>
        <div class="flex items-end gap-6 flex-wrap">
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-xs text-gray-300" />
            <span class="text-xs text-gray-400">xs</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-sm text-gray-300" />
            <span class="text-xs text-gray-400">sm</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-base text-gray-300" />
            <span class="text-xs text-gray-400">base</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-lg text-gray-300" />
            <span class="text-xs text-gray-400">lg</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-xl text-gray-300" />
            <span class="text-xs text-gray-400">xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-2xl text-gray-300" />
            <span class="text-xs text-gray-400">2xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-3xl text-gray-300" />
            <span class="text-xs text-gray-400">3xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="solar:home-bold-duotone" class="text-5xl text-gray-300" />
            <span class="text-xs text-gray-400">5xl</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconSizesCode" title="Icon Sizes" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../components/ui/CodeBlock.vue'

const generalIcons = [
  { name: 'home', icon: 'solar:home-bold-duotone' },
  { name: 'user', icon: 'solar:user-bold-duotone' },
  { name: 'settings', icon: 'solar:settings-bold-duotone' },
  { name: 'bell', icon: 'solar:bell-bold-duotone' },
  { name: 'letter', icon: 'solar:letter-bold-duotone' },
  { name: 'star', icon: 'solar:star-bold-duotone' },
  { name: 'heart', icon: 'solar:heart-bold-duotone' },
  { name: 'lock', icon: 'solar:lock-bold-duotone' },
  { name: 'magnifer', icon: 'solar:magnifer-bold-duotone' },
  { name: 'cart', icon: 'solar:cart-bold-duotone' },
  { name: 'calendar', icon: 'solar:calendar-bold-duotone' },
  { name: 'bookmark', icon: 'solar:bookmark-bold-duotone' },
  { name: 'folder', icon: 'solar:folder-bold-duotone' },
  { name: 'document', icon: 'solar:document-bold-duotone' },
  { name: 'trash', icon: 'solar:trash-bold-duotone' },
  { name: 'eye', icon: 'solar:eye-bold-duotone' },
  { name: 'map-point', icon: 'solar:map-point-bold-duotone' },
  { name: 'camera', icon: 'solar:camera-bold-duotone' },
]

const statusIcons = [
  { name: 'check-circle', icon: 'solar:check-circle-bold-duotone' },
  { name: 'close-circle', icon: 'solar:close-circle-bold-duotone' },
  { name: 'add-circle', icon: 'solar:add-circle-bold-duotone' },
  { name: 'danger-circle', icon: 'solar:danger-circle-bold-duotone' },
  { name: 'info-circle', icon: 'solar:info-circle-bold-duotone' },
  { name: 'question-circle', icon: 'solar:question-circle-bold-duotone' },
  { name: 'shield-check', icon: 'solar:shield-check-bold-duotone' },
  { name: 'danger-triangle', icon: 'solar:danger-triangle-bold-duotone' },
]

const communicationIcons = [
  { name: 'chat-round', icon: 'solar:chat-round-bold-duotone' },
  { name: 'chat-dots', icon: 'solar:chat-dots-bold-duotone' },
  { name: 'chat-line', icon: 'solar:chat-line-bold-duotone' },
  { name: 'inbox', icon: 'solar:inbox-bold-duotone' },
  { name: 'send', icon: 'solar:send-bold-duotone' },
  { name: 'phone', icon: 'solar:phone-bold-duotone' },
  { name: 'phone-calling', icon: 'solar:phone-calling-bold-duotone' },
  { name: 'megaphone', icon: 'solar:megaphone-bold-duotone' },
]

const mediaIcons = [
  { name: 'play', icon: 'solar:play-bold-duotone' },
  { name: 'pause', icon: 'solar:pause-bold-duotone' },
  { name: 'stop', icon: 'solar:stop-bold-duotone' },
  { name: 'skip-next', icon: 'solar:skip-next-bold-duotone' },
  { name: 'skip-previous', icon: 'solar:skip-previous-bold-duotone' },
  { name: 'volume', icon: 'solar:volume-bold-duotone' },
  { name: 'mute', icon: 'solar:mute-bold-duotone' },
  { name: 'microphone', icon: 'solar:microphone-bold-duotone' },
  { name: 'camera', icon: 'solar:videocamera-bold-duotone' },
  { name: 'gallery', icon: 'solar:gallery-bold-duotone' },
  { name: 'music-note', icon: 'solar:music-notes-bold-duotone' },
  { name: 'film', icon: 'solar:clapperboard-text-bold-duotone' },
]

const generalIconsCode = `<iconify-icon icon="solar:home-bold-duotone" />
<iconify-icon icon="solar:user-bold-duotone" />
<iconify-icon icon="solar:settings-bold-duotone" />
<iconify-icon icon="solar:bell-bold-duotone" />
<iconify-icon icon="solar:letter-bold-duotone" />
<iconify-icon icon="solar:star-bold-duotone" />
<iconify-icon icon="solar:heart-bold-duotone" />
<iconify-icon icon="solar:lock-bold-duotone" />`

const statusIconsCode = `<iconify-icon icon="solar:check-circle-bold-duotone" />
<iconify-icon icon="solar:close-circle-bold-duotone" />
<iconify-icon icon="solar:add-circle-bold-duotone" />
<iconify-icon icon="solar:danger-circle-bold-duotone" />
<iconify-icon icon="solar:info-circle-bold-duotone" />
<iconify-icon icon="solar:shield-check-bold-duotone" />`

const communicationIconsCode = `<iconify-icon icon="solar:chat-round-bold-duotone" />
<iconify-icon icon="solar:chat-dots-bold-duotone" />
<iconify-icon icon="solar:inbox-bold-duotone" />
<iconify-icon icon="solar:send-bold-duotone" />
<iconify-icon icon="solar:phone-bold-duotone" />
<iconify-icon icon="solar:megaphone-bold-duotone" />`

const mediaIconsCode = `<iconify-icon icon="solar:play-bold-duotone" />
<iconify-icon icon="solar:pause-bold-duotone" />
<iconify-icon icon="solar:stop-bold-duotone" />
<iconify-icon icon="solar:volume-bold-duotone" />
<iconify-icon icon="solar:microphone-bold-duotone" />
<iconify-icon icon="solar:gallery-bold-duotone" />`

const iconSizesCode = `<iconify-icon icon="solar:home-bold-duotone" class="text-xs" />
<iconify-icon icon="solar:home-bold-duotone" class="text-sm" />
<iconify-icon icon="solar:home-bold-duotone" class="text-base" />
<iconify-icon icon="solar:home-bold-duotone" class="text-lg" />
<iconify-icon icon="solar:home-bold-duotone" class="text-xl" />
<iconify-icon icon="solar:home-bold-duotone" class="text-2xl" />
<iconify-icon icon="solar:home-bold-duotone" class="text-3xl" />
<iconify-icon icon="solar:home-bold-duotone" class="text-5xl" />`
</script>
