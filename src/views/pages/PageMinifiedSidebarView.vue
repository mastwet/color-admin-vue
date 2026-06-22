<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'
const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.minifiedSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.minifiedSidebar') }}</h1>
    <Panel title="Minified Sidebar">
      <p class="text-white/50 text-sm">This page demonstrates a minified sidebar layout. The sidebar collapses to show only icons.</p>
      <div class="mt-4 bg-white/5 rounded-lg p-4">
        <div class="text-white text-sm font-medium">Layout Feature</div>
        <div class="text-white/40 text-xs mt-1">Click the collapse button at the bottom of the sidebar to toggle minified mode.</div>
      </div>
    </Panel>
  </div>
</template>
