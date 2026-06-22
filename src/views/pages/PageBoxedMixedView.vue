<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'
const { t } = useI18n()
</script>

<template>
  <div class="max-w-5xl mx-auto">
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.boxedMixed') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.boxedMixed') }}</h1>
    <Panel title="Boxed Layout with Mixed Menu">
      <p class="text-white/50 text-sm">This page combines a boxed layout (constrained width) with a mixed menu navigation style.</p>
      <div class="mt-4 bg-white/5 rounded-lg p-4">
        <div class="text-white text-sm font-medium">Combined Layout</div>
        <div class="text-white/40 text-xs mt-1">Content is centered within a max-width container with mixed navigation.</div>
      </div>
    </Panel>
  </div>
</template>
