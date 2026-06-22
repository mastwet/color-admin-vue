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
          <li class="text-white font-medium">Font Awesome</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Font Awesome Icons</h1>
      <p class="text-gray-400 mt-1">Font Awesome gives you scalable vector icons that can instantly be customized — size, color, drop shadow, and anything that can be done with the power of CSS.</p>
    </div>

    <div class="space-y-6">
      <!-- Solid Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Solid Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in solidIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <i :class="icon.class" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors"></i>
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="solidIconsCode" title="Solid Icons" />
        </div>
      </div>

      <!-- Brand Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Brand Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in brandIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <i :class="icon.class" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors"></i>
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="brandIconsCode" title="Brand Icons" />
        </div>
      </div>

      <!-- Regular Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Regular Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <div
            v-for="icon in regularIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
          >
            <i :class="icon.class" class="text-2xl text-gray-300 group-hover:text-blue-400 transition-colors"></i>
            <span class="mt-2 text-xs text-gray-400 text-center">{{ icon.name }}</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="regularIconsCode" title="Regular Icons" />
        </div>
      </div>

      <!-- Icon Sizes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Icon Sizes</h2>
        <div class="flex items-end gap-6 flex-wrap">
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-xs text-gray-300"></i>
            <span class="text-xs text-gray-400">xs</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-sm text-gray-300"></i>
            <span class="text-xs text-gray-400">sm</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-base text-gray-300"></i>
            <span class="text-xs text-gray-400">base</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-lg text-gray-300"></i>
            <span class="text-xs text-gray-400">lg</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-xl text-gray-300"></i>
            <span class="text-xs text-gray-400">xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-2xl text-gray-300"></i>
            <span class="text-xs text-gray-400">2xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-3xl text-gray-300"></i>
            <span class="text-xs text-gray-400">3xl</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-home text-5xl text-gray-300"></i>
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
          <i class="fa fa-heart text-2xl text-red-500"></i>
          <i class="fa fa-star text-2xl text-yellow-500"></i>
          <i class="fa fa-check text-2xl text-green-500"></i>
          <i class="fa fa-info-circle text-2xl text-blue-500"></i>
          <i class="fa fa-exclamation-triangle text-2xl text-orange-500"></i>
          <i class="fa fa-bell text-2xl text-purple-500"></i>
          <i class="fa fa-comment text-2xl text-cyan-500"></i>
          <i class="fa fa-gem text-2xl text-pink-500"></i>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconColorsCode" title="Icon Colors" />
        </div>
      </div>

      <!-- Icon Animations -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Icon Animations</h2>
        <div class="flex gap-8 flex-wrap items-center">
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-spinner fa-spin text-3xl text-blue-400"></i>
            <span class="text-xs text-gray-400">Spin</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-circle-notch fa-spin text-3xl text-green-400"></i>
            <span class="text-xs text-gray-400">Circle Notch</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-sync fa-spin text-3xl text-purple-400"></i>
            <span class="text-xs text-gray-400">Sync</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-bell fa-shake text-3xl text-yellow-400"></i>
            <span class="text-xs text-gray-400">Shake</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-heart fa-beat text-3xl text-red-400"></i>
            <span class="text-xs text-gray-400">Beat</span>
          </div>
          <div class="flex flex-col items-center gap-2">
            <i class="fa fa-triangle-exclamation fa-fade text-3xl text-orange-400"></i>
            <span class="text-xs text-gray-400">Fade</span>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconAnimationsCode" title="Icon Animations" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../components/ui/CodeBlock.vue'

const solidIcons = [
  { name: 'home', class: 'fa-solid fa-home' },
  { name: 'user', class: 'fa-solid fa-user' },
  { name: 'cog', class: 'fa-solid fa-gear' },
  { name: 'search', class: 'fa-solid fa-magnifying-glass' },
  { name: 'bell', class: 'fa-solid fa-bell' },
  { name: 'envelope', class: 'fa-solid fa-envelope' },
  { name: 'star', class: 'fa-solid fa-star' },
  { name: 'heart', class: 'fa-solid fa-heart' },
  { name: 'lock', class: 'fa-solid fa-lock' },
  { name: 'check', class: 'fa-solid fa-check' },
  { name: 'times', class: 'fa-solid fa-xmark' },
  { name: 'plus', class: 'fa-solid fa-plus' },
  { name: 'minus', class: 'fa-solid fa-minus' },
  { name: 'arrow-left', class: 'fa-solid fa-arrow-left' },
  { name: 'arrow-right', class: 'fa-solid fa-arrow-right' },
  { name: 'download', class: 'fa-solid fa-download' },
  { name: 'upload', class: 'fa-solid fa-upload' },
  { name: 'trash', class: 'fa-solid fa-trash' },
  { name: 'edit', class: 'fa-solid fa-pen-to-square' },
  { name: 'eye', class: 'fa-solid fa-eye' },
  { name: 'calendar', class: 'fa-solid fa-calendar' },
  { name: 'clock', class: 'fa-solid fa-clock' },
  { name: 'map-marker', class: 'fa-solid fa-location-dot' },
  { name: 'phone', class: 'fa-solid fa-phone' },
  { name: 'camera', class: 'fa-solid fa-camera' },
  { name: 'image', class: 'fa-solid fa-image' },
  { name: 'file', class: 'fa-solid fa-file' },
  { name: 'folder', class: 'fa-solid fa-folder' },
  { name: 'chart-bar', class: 'fa-solid fa-chart-bar' },
  { name: 'users', class: 'fa-solid fa-users' },
  { name: 'shopping-cart', class: 'fa-solid fa-cart-shopping' },
  { name: 'tags', class: 'fa-solid fa-tags' },
  { name: 'filter', class: 'fa-solid fa-filter' },
  { name: 'bookmark', class: 'fa-solid fa-bookmark' },
  { name: 'share', class: 'fa-solid fa-share-nodes' },
  { name: 'print', class: 'fa-solid fa-print' },
]

const brandIcons = [
  { name: 'facebook', class: 'fa-brands fa-facebook' },
  { name: 'twitter', class: 'fa-brands fa-twitter' },
  { name: 'google', class: 'fa-brands fa-google' },
  { name: 'github', class: 'fa-brands fa-github' },
  { name: 'linkedin', class: 'fa-brands fa-linkedin' },
  { name: 'instagram', class: 'fa-brands fa-instagram' },
  { name: 'youtube', class: 'fa-brands fa-youtube' },
  { name: 'slack', class: 'fa-brands fa-slack' },
  { name: 'docker', class: 'fa-brands fa-docker' },
  { name: 'aws', class: 'fa-brands fa-aws' },
  { name: 'vue.js', class: 'fa-brands fa-vuejs' },
  { name: 'react', class: 'fa-brands fa-react' },
  { name: 'angular', class: 'fa-brands fa-angular' },
  { name: 'node.js', class: 'fa-brands fa-node-js' },
  { name: 'python', class: 'fa-brands fa-python' },
  { name: 'js', class: 'fa-brands fa-js' },
  { name: 'html5', class: 'fa-brands fa-html5' },
  { name: 'css3', class: 'fa-brands fa-css3-alt' },
  { name: 'figma', class: 'fa-brands fa-figma' },
  { name: 'stripe', class: 'fa-brands fa-stripe' },
  { name: 'paypal', class: 'fa-brands fa-paypal' },
  { name: 'apple', class: 'fa-brands fa-apple' },
  { name: 'windows', class: 'fa-brands fa-windows' },
  { name: 'android', class: 'fa-brands fa-android' },
]

const regularIcons = [
  { name: 'heart', class: 'fa-regular fa-heart' },
  { name: 'star', class: 'fa-regular fa-star' },
  { name: 'user', class: 'fa-regular fa-user' },
  { name: 'envelope', class: 'fa-regular fa-envelope' },
  { name: 'bell', class: 'fa-regular fa-bell' },
  { name: 'bookmark', class: 'fa-regular fa-bookmark' },
  { name: 'calendar', class: 'fa-regular fa-calendar' },
  { name: 'clock', class: 'fa-regular fa-clock' },
  { name: 'eye', class: 'fa-regular fa-eye' },
  { name: 'file', class: 'fa-regular fa-file' },
  { name: 'folder', class: 'fa-regular fa-folder' },
  { name: 'comment', class: 'fa-regular fa-comment' },
  { name: 'clipboard', class: 'fa-regular fa-clipboard' },
  { name: 'copy', class: 'fa-regular fa-copy' },
  { name: 'face-smile', class: 'fa-regular fa-face-smile' },
  { name: 'flag', class: 'fa-regular fa-flag' },
  { name: 'gem', class: 'fa-regular fa-gem' },
  { name: 'hand', class: 'fa-regular fa-hand' },
  { name: 'image', class: 'fa-regular fa-image' },
  { name: 'lemon', class: 'fa-regular fa-lemon' },
  { name: 'map', class: 'fa-regular fa-map' },
  { name: 'moon', class: 'fa-regular fa-moon' },
  { name: 'paper-plane', class: 'fa-regular fa-paper-plane' },
  { name: 'square-check', class: 'fa-regular fa-square-check' },
]

const solidIconsCode = `<i class="fa-solid fa-home"></i>
<i class="fa-solid fa-user"></i>
<i class="fa-solid fa-gear"></i>
<i class="fa-solid fa-magnifying-glass"></i>
<i class="fa-solid fa-bell"></i>
<i class="fa-solid fa-envelope"></i>
<i class="fa-solid fa-star"></i>
<i class="fa-solid fa-heart"></i>
<i class="fa-solid fa-lock"></i>
<i class="fa-solid fa-check"></i>
<i class="fa-solid fa-xmark"></i>
<i class="fa-solid fa-plus"></i>`

const brandIconsCode = `<i class="fa-brands fa-facebook"></i>
<i class="fa-brands fa-twitter"></i>
<i class="fa-brands fa-google"></i>
<i class="fa-brands fa-github"></i>
<i class="fa-brands fa-linkedin"></i>
<i class="fa-brands fa-instagram"></i>
<i class="fa-brands fa-youtube"></i>
<i class="fa-brands fa-slack"></i>
<i class="fa-brands fa-docker"></i>
<i class="fa-brands fa-vuejs"></i>
<i class="fa-brands fa-react"></i>
<i class="fa-brands fa-python"></i>`

const regularIconsCode = `<i class="fa-regular fa-heart"></i>
<i class="fa-regular fa-star"></i>
<i class="fa-regular fa-user"></i>
<i class="fa-regular fa-envelope"></i>
<i class="fa-regular fa-bell"></i>
<i class="fa-regular fa-bookmark"></i>
<i class="fa-regular fa-calendar"></i>
<i class="fa-regular fa-clock"></i>
<i class="fa-regular fa-eye"></i>
<i class="fa-regular fa-file"></i>
<i class="fa-regular fa-folder"></i>
<i class="fa-regular fa-comment"></i>`

const iconSizesCode = `<i class="fa-solid fa-home text-xs"></i>
<i class="fa-solid fa-home text-sm"></i>
<i class="fa-solid fa-home text-base"></i>
<i class="fa-solid fa-home text-lg"></i>
<i class="fa-solid fa-home text-xl"></i>
<i class="fa-solid fa-home text-2xl"></i>
<i class="fa-solid fa-home text-3xl"></i>
<i class="fa-solid fa-home text-5xl"></i>`

const iconColorsCode = `<i class="fa-solid fa-heart text-red-500"></i>
<i class="fa-solid fa-star text-yellow-500"></i>
<i class="fa-solid fa-check text-green-500"></i>
<i class="fa-solid fa-circle-info text-blue-500"></i>
<i class="fa-solid fa-triangle-exclamation text-orange-500"></i>
<i class="fa-solid fa-bell text-purple-500"></i>
<i class="fa-solid fa-comment text-cyan-500"></i>
<i class="fa-solid fa-gem text-pink-500"></i>`

const iconAnimationsCode = `<i class="fa-solid fa-spinner fa-spin"></i>
<i class="fa-solid fa-circle-notch fa-spin"></i>
<i class="fa-solid fa-sync fa-spin"></i>
<i class="fa-solid fa-bell fa-shake"></i>
<i class="fa-solid fa-heart fa-beat"></i>
<i class="fa-solid fa-triangle-exclamation fa-fade"></i>`
</script>
