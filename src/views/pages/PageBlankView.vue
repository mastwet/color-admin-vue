<script setup>
import { useI18n } from '../../composables/useI18n'
const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.blank') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.blank') }}</h1>
    <div class="bg-gray-800 rounded-lg p-8 text-center">
      <i class="fa fa-file text-4xl text-white/10 mb-4"></i>
      <p class="text-white/40 text-sm">This is a blank page. Add your content here.</p>
    </div>
  </div>
</template>
