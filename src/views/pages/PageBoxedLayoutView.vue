<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div class="max-w-5xl mx-auto">
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.boxedLayout') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.boxedLayout') }}</h1>

    <Panel title="Boxed Layout">
      <p class="text-white/50 text-sm">This page demonstrates a boxed layout. The content is constrained to a maximum width and centered on the page, with visible margins on both sides.</p>
      <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="i in 4" :key="i" class="bg-white/5 rounded-lg p-4">
          <div class="text-white text-sm font-medium">Card {{ i }}</div>
          <div class="text-white/40 text-xs mt-1">Content within the boxed container</div>
        </div>
      </div>
    </Panel>
  </div>
</template>
