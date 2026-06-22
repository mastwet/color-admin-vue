<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n'

const router = useRouter()
const { t } = useI18n()
</script>

<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-150px)]">
    <div class="text-center">
      <h1 class="text-9xl font-bold text-white/10">404</h1>
      <h2 class="text-2xl font-semibold text-white mb-2">{{ t('error404.message') }}</h2>
      <p class="text-white/50 text-sm mb-8">{{ t('error404.desc') }}</p>
      <button @click="router.push('/')" class="px-6 py-3 bg-teal text-white rounded-lg hover:bg-teal/90 transition-colors text-sm font-medium">
        <i class="fa fa-home mr-2"></i> {{ t('error404.backHome') }}
      </button>
    </div>
  </div>
</template>
