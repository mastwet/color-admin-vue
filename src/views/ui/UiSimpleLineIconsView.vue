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
          <li class="text-white font-medium">Simple Line Icons</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Simple Line Icons</h1>
      <p class="text-gray-400 mt-1">Simple Line Icons is a set of 180+ beautifully crafted open source icons with outline styling.</p>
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

      <!-- Arrows & Navigation -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Arrows & Navigation</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in arrowIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <iconify-icon :icon="icon.icon" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors" />
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="arrowIconsCode" title="Arrows & Navigation" />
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
            <iconify-icon icon="simple-line-icons:home" class="text-xs text-gray-300" />
            <span class="text-xs text-gray-400">xs</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="simple-line-icons:home" class="text-sm text-gray-300" />
            <span class="text-xs text-gray-400">sm</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="simple-line-icons:home" class="text-base text-gray-300" />
            <span class="text-xs text-gray-400">base</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="simple-line-icons:home" class="text-lg text-gray-300" />
            <span class="text-xs text-gray-400">lg</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="simple-line-icons:home" class="text-xl text-gray-300" />
            <span class="text-xs text-gray-400">xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="simple-line-icons:home" class="text-2xl text-gray-300" />
            <span class="text-xs text-gray-400">2xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="simple-line-icons:home" class="text-3xl text-gray-300" />
            <span class="text-xs text-gray-400">3xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <iconify-icon icon="simple-line-icons:home" class="text-5xl text-gray-300" />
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
          <iconify-icon icon="simple-line-icons:heart" class="text-2xl text-red-500" />
          <iconify-icon icon="simple-line-icons:star" class="text-2xl text-yellow-500" />
          <iconify-icon icon="simple-line-icons:check" class="text-2xl text-green-500" />
          <iconify-icon icon="simple-line-icons:info" class="text-2xl text-blue-500" />
          <iconify-icon icon="simple-line-icons:exclamation" class="text-2xl text-orange-500" />
          <iconify-icon icon="simple-line-icons:bell" class="text-2xl text-purple-500" />
          <iconify-icon icon="simple-line-icons:speech" class="text-2xl text-cyan-500" />
          <iconify-icon icon="simple-line-icons:diamond" class="text-2xl text-pink-500" />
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
  { name: 'home', icon: 'simple-line-icons:home' },
  { name: 'user', icon: 'simple-line-icons:user' },
  { name: 'settings', icon: 'simple-line-icons:settings' },
  { name: 'magnifier', icon: 'simple-line-icons:magnifier' },
  { name: 'bell', icon: 'simple-line-icons:bell' },
  { name: 'envelope', icon: 'simple-line-icons:envelope' },
  { name: 'star', icon: 'simple-line-icons:star' },
  { name: 'heart', icon: 'simple-line-icons:heart' },
  { name: 'lock', icon: 'simple-line-icons:lock' },
  { name: 'check', icon: 'simple-line-icons:check' },
  { name: 'close', icon: 'simple-line-icons:close' },
  { name: 'plus', icon: 'simple-line-icons:plus' },
  { name: 'minus', icon: 'simple-line-icons:minus' },
  { name: 'eye', icon: 'simple-line-icons:eye' },
  { name: 'calendar', icon: 'simple-line-icons:calendar' },
  { name: 'clock', icon: 'simple-line-icons:clock' },
  { name: 'location-pin', icon: 'simple-line-icons:location-pin' },
  { name: 'phone', icon: 'simple-line-icons:phone' },
  { name: 'camera', icon: 'simple-line-icons:camera' },
  { name: 'picture', icon: 'simple-line-icons:picture' },
  { name: 'doc', icon: 'simple-line-icons:doc' },
  { name: 'folder', icon: 'simple-line-icons:folder' },
  { name: 'chart', icon: 'simple-line-icons:chart' },
  { name: 'people', icon: 'simple-line-icons:people' },
  { name: 'basket', icon: 'simple-line-icons:basket' },
  { name: 'tag', icon: 'simple-line-icons:tag' },
  { name: 'logout', icon: 'simple-line-icons:logout' },
  { name: 'login', icon: 'simple-line-icons:login' },
  { name: 'pencil', icon: 'simple-line-icons:pencil' },
  { name: 'trash', icon: 'simple-line-icons:trash' },
  { name: 'link', icon: 'simple-line-icons:link' },
  { name: 'share', icon: 'simple-line-icons:share' },
]

const communicationIcons = [
  { name: 'speech', icon: 'simple-line-icons:speech' },
  { name: 'bubble', icon: 'simple-line-icons:bubble' },
  { name: 'envelope-letter', icon: 'simple-line-icons:envelope-letter' },
  { name: 'envelope-open', icon: 'simple-line-icons:envelope-open' },
  { name: 'phone', icon: 'simple-line-icons:phone' },
  { name: 'call-out', icon: 'simple-line-icons:call-out' },
  { name: 'call-in', icon: 'simple-line-icons:call-in' },
  { name: 'share-alt', icon: 'simple-line-icons:share-alt' },
  { name: 'globe', icon: 'simple-line-icons:globe' },
  { name: 'wifi', icon: 'simple-line-icons:wifi' },
  { name: 'screen-smartphone', icon: 'simple-line-icons:screen-smartphone' },
  { name: 'screen-tablet', icon: 'simple-line-icons:screen-tablet' },
]

const arrowIcons = [
  { name: 'arrow-up', icon: 'simple-line-icons:arrow-up' },
  { name: 'arrow-right', icon: 'simple-line-icons:arrow-right' },
  { name: 'arrow-down', icon: 'simple-line-icons:arrow-down' },
  { name: 'arrow-left', icon: 'simple-line-icons:arrow-left' },
  { name: 'cursor', icon: 'simple-line-icons:cursor' },
  { name: 'action-undo', icon: 'simple-line-icons:action-undo' },
  { name: 'action-redo', icon: 'simple-line-icons:action-redo' },
  { name: 'reload', icon: 'simple-line-icons:reload' },
  { name: 'refresh', icon: 'simple-line-icons:refresh' },
  { name: 'grid', icon: 'simple-line-icons:grid' },
  { name: 'list', icon: 'simple-line-icons:list' },
  { name: 'options', icon: 'simple-line-icons:options' },
]

const mediaIcons = [
  { name: 'control-play', icon: 'simple-line-icons:control-play' },
  { name: 'control-pause', icon: 'simple-line-icons:control-pause' },
  { name: 'control-end', icon: 'simple-line-icons:control-end' },
  { name: 'control-start', icon: 'simple-line-icons:control-start' },
  { name: 'volume-2', icon: 'simple-line-icons:volume-2' },
  { name: 'volume-1', icon: 'simple-line-icons:volume-1' },
  { name: 'volume-off', icon: 'simple-line-icons:volume-off' },
  { name: 'microphone', icon: 'simple-line-icons:microphone' },
  { name: 'film', icon: 'simple-line-icons:film' },
  { name: 'music-tone', icon: 'simple-line-icons:music-tone' },
  { name: 'camera', icon: 'simple-line-icons:camera' },
  { name: 'picture', icon: 'simple-line-icons:picture' },
]

const generalIconsCode = `<iconify-icon icon="simple-line-icons:home" />
<iconify-icon icon="simple-line-icons:user" />
<iconify-icon icon="simple-line-icons:settings" />
<iconify-icon icon="simple-line-icons:magnifier" />
<iconify-icon icon="simple-line-icons:bell" />
<iconify-icon icon="simple-line-icons:envelope" />
<iconify-icon icon="simple-line-icons:star" />
<iconify-icon icon="simple-line-icons:heart" />
<iconify-icon icon="simple-line-icons:lock" />
<iconify-icon icon="simple-line-icons:check" />
<iconify-icon icon="simple-line-icons:close" />
<iconify-icon icon="simple-line-icons:plus" />`

const communicationIconsCode = `<iconify-icon icon="simple-line-icons:speech" />
<iconify-icon icon="simple-line-icons:bubble" />
<iconify-icon icon="simple-line-icons:envelope-letter" />
<iconify-icon icon="simple-line-icons:phone" />
<iconify-icon icon="simple-line-icons:call-out" />
<iconify-icon icon="simple-line-icons:globe" />
<iconify-icon icon="simple-line-icons:wifi" />
<iconify-icon icon="simple-line-icons:screen-smartphone" />`

const arrowIconsCode = `<iconify-icon icon="simple-line-icons:arrow-up" />
<iconify-icon icon="simple-line-icons:arrow-right" />
<iconify-icon icon="simple-line-icons:arrow-down" />
<iconify-icon icon="simple-line-icons:arrow-left" />
<iconify-icon icon="simple-line-icons:action-undo" />
<iconify-icon icon="simple-line-icons:action-redo" />
<iconify-icon icon="simple-line-icons:reload" />`

const mediaIconsCode = `<iconify-icon icon="simple-line-icons:control-play" />
<iconify-icon icon="simple-line-icons:control-pause" />
<iconify-icon icon="simple-line-icons:control-end" />
<iconify-icon icon="simple-line-icons:control-start" />
<iconify-icon icon="simple-line-icons:volume-2" />
<iconify-icon icon="simple-line-icons:microphone" />
<iconify-icon icon="simple-line-icons:film" />
<iconify-icon icon="simple-line-icons:music-tone" />`

const iconSizesCode = `<iconify-icon icon="simple-line-icons:home" class="text-xs" />
<iconify-icon icon="simple-line-icons:home" class="text-sm" />
<iconify-icon icon="simple-line-icons:home" class="text-base" />
<iconify-icon icon="simple-line-icons:home" class="text-lg" />
<iconify-icon icon="simple-line-icons:home" class="text-xl" />
<iconify-icon icon="simple-line-icons:home" class="text-2xl" />
<iconify-icon icon="simple-line-icons:home" class="text-3xl" />
<iconify-icon icon="simple-line-icons:home" class="text-5xl" />`

const iconColorsCode = `<iconify-icon icon="simple-line-icons:heart" class="text-red-500" />
<iconify-icon icon="simple-line-icons:star" class="text-yellow-500" />
<iconify-icon icon="simple-line-icons:check" class="text-green-500" />
<iconify-icon icon="simple-line-icons:info" class="text-blue-500" />
<iconify-icon icon="simple-line-icons:exclamation" class="text-orange-500" />
<iconify-icon icon="simple-line-icons:bell" class="text-purple-500" />
<iconify-icon icon="simple-line-icons:speech" class="text-cyan-500" />
<iconify-icon icon="simple-line-icons:diamond" class="text-pink-500" />`
</script>
