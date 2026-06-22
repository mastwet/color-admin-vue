<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.lightSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.lightSidebar') }}</h1>

    <Panel title="Light Sidebar Layout">
      <p class="text-white/50 text-sm">This page demonstrates a light sidebar layout. The sidebar uses a lighter color scheme instead of the default dark theme.</p>
      <div class="mt-4 bg-white/5 rounded-lg p-4">
        <div class="text-white text-sm font-medium">Theme Variant</div>
        <div class="text-white/40 text-xs mt-1">The light sidebar uses white/light gray backgrounds with dark text for a cleaner look.</div>
      </div>
    </Panel>
  </div>
</template>
