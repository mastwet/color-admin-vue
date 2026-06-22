<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const showBanner = ref(true)

onMounted(() => {
  if (localStorage.getItem('cookieAccepted') === 'true') showBanner.value = false
})

function accept() { localStorage.setItem('cookieAccepted', 'true'); showBanner.value = false }
function decline() { showBanner.value = false }
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">Cookie Banner</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Cookie Acceptance Banner</h1>

    <div class="bg-gray-800 rounded-lg p-8 text-center">
      <i class="fa fa-cookie-bite text-6xl text-white/10 mb-4"></i>
      <p class="text-white/50 text-sm mb-4">This page demonstrates the Cookie Acceptance Banner component.</p>
      <button @click="showBanner = true" class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90">Show Banner</button>
    </div>

    <!-- Cookie Banner -->
    <div v-if="showBanner" class="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-white/10 p-4 z-50">
      <div class="max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-4">
        <div class="flex-1 text-sm text-white/70">
          <i class="fa fa-cookie-bite text-teal mr-2"></i>
          {{ t('cookieBanner.message') }}
        </div>
        <div class="flex gap-2 flex-shrink-0">
          <button @click="accept" class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90">{{ t('cookieBanner.accept') }}</button>
          <button @click="decline" class="px-4 py-2 bg-white/10 text-white text-sm rounded hover:bg-white/20">{{ t('cookieBanner.decline') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>
