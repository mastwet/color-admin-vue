<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'
const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.megaMenu') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.megaMenu') }}</h1>
    <Panel title="Mega Menu Layout">
      <p class="text-white/50 text-sm">This page demonstrates a mega menu layout. The sidebar features an expanded mega menu with multiple columns and categories.</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div v-for="i in 3" :key="i" class="bg-white/5 rounded-lg p-4">
          <div class="text-white text-sm font-medium mb-2">Menu Column {{ i }}</div>
          <div class="space-y-1">
            <div v-for="j in 4" :key="j" class="text-white/40 text-xs">Menu Item {{ j }}</div>
          </div>
        </div>
      </div>
    </Panel>
  </div>
</template>
