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
          <li class="text-white font-medium">Bootstrap Icons</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Bootstrap Icons</h1>
      <p class="text-gray-400 mt-1">Free, high quality, open source icon library with over 2,000 icons. Use them in your digital products for web, iOS, and Android.</p>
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
            <iconify-icon :icon="icon.icon" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="generalIconsCode" title="General Icons" />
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
            <iconify-icon :icon="icon.icon" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="communicationIconsCode" title="Communication Icons" />
        </div>
      </div>

      <!-- File & Folder Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">File & Folder Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in fileIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <iconify-icon :icon="icon.icon" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="fileIconsCode" title="File & Folder Icons" />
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
            <iconify-icon :icon="icon.icon" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors" />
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
            <iconify-icon icon="bi:house" class="text-xs text-gray-300" />
            <span class="text-xs text-gray-400">xs</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="bi:house" class="text-sm text-gray-300" />
            <span class="text-xs text-gray-400">sm</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="bi:house" class="text-base text-gray-300" />
            <span class="text-xs text-gray-400">base</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="bi:house" class="text-lg text-gray-300" />
            <span class="text-xs text-gray-400">lg</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="bi:house" class="text-xl text-gray-300" />
            <span class="text-xs text-gray-400">xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="bi:house" class="text-2xl text-gray-300" />
            <span class="text-xs text-gray-400">2xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="bi:house" class="text-3xl text-gray-300" />
            <span class="text-xs text-gray-400">3xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="bi:house" class="text-5xl text-gray-300" />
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
          <iconify-icon icon="bi:heart-fill" class="text-2xl text-red-500" />
          <iconify-icon icon="bi:star-fill" class="text-2xl text-yellow-500" />
          <iconify-icon icon="bi:check-circle-fill" class="text-2xl text-green-500" />
          <iconify-icon icon="bi:info-circle-fill" class="text-2xl text-blue-500" />
          <iconify-icon icon="bi:exclamation-triangle-fill" class="text-2xl text-orange-500" />
          <iconify-icon icon="bi:bell-fill" class="text-2xl text-purple-500" />
          <iconify-icon icon="bi:chat-fill" class="text-2xl text-cyan-500" />
          <iconify-icon icon="bi:gem" class="text-2xl text-pink-500" />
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

const generalIcons = [
  { name: 'house', icon: 'bi:house' },
  { name: 'person', icon: 'bi:person' },
  { name: 'gear', icon: 'bi:gear' },
  { name: 'search', icon: 'bi:search' },
  { name: 'bell', icon: 'bi:bell' },
  { name: 'envelope', icon: 'bi:envelope' },
  { name: 'star', icon: 'bi:star' },
  { name: 'heart', icon: 'bi:heart' },
  { name: 'lock', icon: 'bi:lock' },
  { name: 'check', icon: 'bi:check' },
  { name: 'x', icon: 'bi:x' },
  { name: 'plus', icon: 'bi:plus' },
  { name: 'dash', icon: 'bi:dash' },
  { name: 'arrow-left', icon: 'bi:arrow-left' },
  { name: 'arrow-right', icon: 'bi:arrow-right' },
  { name: 'download', icon: 'bi:download' },
  { name: 'upload', icon: 'bi:upload' },
  { name: 'trash', icon: 'bi:trash' },
  { name: 'pencil', icon: 'bi:pencil' },
  { name: 'eye', icon: 'bi:eye' },
  { name: 'calendar', icon: 'bi:calendar' },
  { name: 'clock', icon: 'bi:clock' },
  { name: 'geo-alt', icon: 'bi:geo-alt' },
  { name: 'telephone', icon: 'bi:telephone' },
  { name: 'camera', icon: 'bi:camera' },
  { name: 'image', icon: 'bi:image' },
  { name: 'file', icon: 'bi:file' },
  { name: 'folder', icon: 'bi:folder' },
  { name: 'bar-chart', icon: 'bi:bar-chart' },
  { name: 'people', icon: 'bi:people' },
  { name: 'cart', icon: 'bi:cart' },
  { name: 'tags', icon: 'bi:tags' },
  { name: 'filter', icon: 'bi:filter' },
  { name: 'bookmark', icon: 'bi:bookmark' },
  { name: 'share', icon: 'bi:share' },
  { name: 'printer', icon: 'bi:printer' },
]

const communicationIcons = [
  { name: 'chat', icon: 'bi:chat' },
  { name: 'chat-dots', icon: 'bi:chat-dots' },
  { name: 'chat-left', icon: 'bi:chat-left' },
  { name: 'envelope-open', icon: 'bi:envelope-open' },
  { name: 'envelope-paper', icon: 'bi:envelope-paper' },
  { name: 'reply', icon: 'bi:reply' },
  { name: 'forward', icon: 'bi:forward' },
  { name: 'send', icon: 'bi:send' },
  { name: 'mailbox', icon: 'bi:mailbox' },
  { name: 'megaphone', icon: 'bi:megaphone' },
  { name: 'telephone-fill', icon: 'bi:telephone-fill' },
  { name: 'phone-vibrate', icon: 'bi:phone-vibrate' },
]

const fileIcons = [
  { name: 'file-text', icon: 'bi:file-text' },
  { name: 'file-earmark', icon: 'bi:file-earmark' },
  { name: 'file-pdf', icon: 'bi:file-pdf' },
  { name: 'file-word', icon: 'bi:file-word' },
  { name: 'file-excel', icon: 'bi:file-excel' },
  { name: 'file-image', icon: 'bi:file-image' },
  { name: 'file-zip', icon: 'bi:file-zip' },
  { name: 'folder-open', icon: 'bi:folder-open' },
  { name: 'folder-plus', icon: 'bi:folder-plus' },
  { name: 'cloud', icon: 'bi:cloud' },
  { name: 'cloud-upload', icon: 'bi:cloud-upload' },
  { name: 'cloud-download', icon: 'bi:cloud-download' },
]

const mediaIcons = [
  { name: 'play', icon: 'bi:play' },
  { name: 'pause', icon: 'bi:pause' },
  { name: 'stop', icon: 'bi:stop' },
  { name: 'skip-start', icon: 'bi:skip-start' },
  { name: 'skip-end', icon: 'bi:skip-end' },
  { name: 'volume-up', icon: 'bi:volume-up' },
  { name: 'volume-mute', icon: 'bi:volume-mute' },
  { name: 'mic', icon: 'bi:mic' },
  { name: 'camera-video', icon: 'bi:camera-video' },
  { name: 'film', icon: 'bi:film' },
  { name: 'music-note', icon: 'bi:music-note' },
  { name: 'image-alt', icon: 'bi:image-alt' },
]

const generalIconsCode = `<iconify-icon icon="bi:house" />
<iconify-icon icon="bi:person" />
<iconify-icon icon="bi:gear" />
<iconify-icon icon="bi:search" />
<iconify-icon icon="bi:bell" />
<iconify-icon icon="bi:envelope" />
<iconify-icon icon="bi:star" />
<iconify-icon icon="bi:heart" />
<iconify-icon icon="bi:lock" />
<iconify-icon icon="bi:check" />
<iconify-icon icon="bi:x" />
<iconify-icon icon="bi:plus" />`

const communicationIconsCode = `<iconify-icon icon="bi:chat" />
<iconify-icon icon="bi:chat-dots" />
<iconify-icon icon="bi:envelope-open" />
<iconify-icon icon="bi:reply" />
<iconify-icon icon="bi:forward" />
<iconify-icon icon="bi:send" />
<iconify-icon icon="bi:megaphone" />
<iconify-icon icon="bi:telephone-fill" />`

const fileIconsCode = `<iconify-icon icon="bi:file-text" />
<iconify-icon icon="bi:file-pdf" />
<iconify-icon icon="bi:file-word" />
<iconify-icon icon="bi:file-excel" />
<iconify-icon icon="bi:folder-open" />
<iconify-icon icon="bi:cloud-upload" />
<iconify-icon icon="bi:cloud-download" />`

const mediaIconsCode = `<iconify-icon icon="bi:play" />
<iconify-icon icon="bi:pause" />
<iconify-icon icon="bi:stop" />
<iconify-icon icon="bi:volume-up" />
<iconify-icon icon="bi:mic" />
<iconify-icon icon="bi:camera-video" />
<iconify-icon icon="bi:film" />
<iconify-icon icon="bi:music-note" />`

const iconSizesCode = `<iconify-icon icon="bi:house" class="text-xs" />
<iconify-icon icon="bi:house" class="text-sm" />
<iconify-icon icon="bi:house" class="text-base" />
<iconify-icon icon="bi:house" class="text-lg" />
<iconify-icon icon="bi:house" class="text-xl" />
<iconify-icon icon="bi:house" class="text-2xl" />
<iconify-icon icon="bi:house" class="text-3xl" />
<iconify-icon icon="bi:house" class="text-5xl" />`

const iconColorsCode = `<iconify-icon icon="bi:heart-fill" class="text-red-500" />
<iconify-icon icon="bi:star-fill" class="text-yellow-500" />
<iconify-icon icon="bi:check-circle-fill" class="text-green-500" />
<iconify-icon icon="bi:info-circle-fill" class="text-blue-500" />
<iconify-icon icon="bi:exclamation-triangle-fill" class="text-orange-500" />
<iconify-icon icon="bi:bell-fill" class="text-purple-500" />
<iconify-icon icon="bi:chat-fill" class="text-cyan-500" />
<iconify-icon icon="bi:gem" class="text-pink-500" />`
</script>
