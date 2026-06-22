<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.noSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.noSidebar') }}</h1>

    <Panel title="Full Width Content">
      <p class="text-white/50 text-sm mb-4">This page uses the full width without a sidebar. The content area extends to the left edge of the viewport.</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div v-for="i in 3" :key="i" class="bg-white/5 rounded-lg p-6 text-center">
          <div class="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-3">
            <i class="fa fa-columns text-teal"></i>
          </div>
          <div class="text-white font-medium text-sm">Column {{ i }}</div>
          <div class="text-white/40 text-xs mt-1">Full width content area</div>
        </div>
      </div>
    </Panel>
  </div>
</template>
