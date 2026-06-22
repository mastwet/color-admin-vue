<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.wideSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.wideSidebar') }}</h1>

    <Panel title="Wide Sidebar Layout">
      <p class="text-white/50 text-sm">This page demonstrates a wide sidebar layout. The sidebar is wider than the default, providing more space for navigation items with descriptions.</p>
      <div class="mt-4 bg-white/5 rounded-lg p-4">
        <div class="text-white text-sm font-medium">Layout Info</div>
        <div class="text-white/40 text-xs mt-1">The wide sidebar provides 300px+ width for better readability of menu items.</div>
      </div>
    </Panel>
  </div>
</template>
