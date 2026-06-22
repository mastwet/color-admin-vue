<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'
const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.transparentSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.transparentSidebar') }}</h1>
    <Panel title="Transparent Sidebar">
      <p class="text-white/50 text-sm">This page demonstrates a transparent sidebar. The sidebar background is transparent, allowing the page content to show through.</p>
      <div class="mt-4 bg-gradient-to-br from-teal/10 to-purple-500/10 rounded-lg p-6">
        <div class="text-white text-sm font-medium">Background Visible</div>
        <div class="text-white/40 text-xs mt-1">The sidebar uses transparency to create a layered visual effect.</div>
      </div>
    </Panel>
  </div>
</template>
