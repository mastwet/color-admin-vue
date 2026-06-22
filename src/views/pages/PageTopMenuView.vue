<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'
const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.topMenu') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.topMenu') }}</h1>
    <Panel title="Top Menu Layout">
      <p class="text-white/50 text-sm">This page demonstrates a top menu layout. Navigation is displayed horizontally in the header instead of a vertical sidebar.</p>
      <div class="flex gap-2 mt-4">
        <a v-for="i in 5" :key="i" href="#" class="px-3 py-1.5 bg-white/5 rounded text-sm text-white/50 hover:text-white hover:bg-white/10">Menu {{ i }}</a>
      </div>
    </Panel>
  </div>
</template>
