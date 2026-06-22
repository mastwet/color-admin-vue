<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'
const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col min-h-[calc(100vh-150px)]">
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.fixedFooter') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.fixedFooter') }}</h1>
    <div class="flex-1">
      <Panel title="Content">
        <p class="text-white/50 text-sm mb-4">This page has a fixed footer that stays at the bottom of the viewport.</p>
        <div class="space-y-3">
          <div v-for="i in 6" :key="i" class="bg-white/5 rounded-lg p-4">
            <div class="text-white text-sm">Section {{ i }}</div>
            <div class="text-white/40 text-xs">Scrollable content area</div>
          </div>
        </div>
      </Panel>
    </div>
    <footer class="sticky bottom-0 py-4 px-6 bg-gray-800 border-t border-white/10 flex items-center justify-between">
      <span class="text-sm text-white/40">&copy; 2025 Color Admin</span>
      <button class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90">Action</button>
    </footer>
  </div>
</template>
