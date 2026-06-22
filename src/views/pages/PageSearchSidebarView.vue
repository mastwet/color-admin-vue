<script setup>
import { ref } from 'vue'
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'
const { t } = useI18n()
const searchQuery = ref('')
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.searchSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.searchSidebar') }}</h1>
    <Panel title="Search Sidebar">
      <p class="text-white/50 text-sm mb-4">This page demonstrates a sidebar with an integrated search function at the top.</p>
      <div class="max-w-xs">
        <div class="relative">
          <i class="fa fa-search absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm"></i>
          <input v-model="searchQuery" type="text" placeholder="Search menu..."
            class="w-full h-10 pl-9 pr-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal placeholder-white/30" />
        </div>
        <div class="mt-3 space-y-1">
          <a v-for="i in 5" :key="i" href="#" class="flex items-center gap-2 px-3 py-2 rounded text-sm text-white/50 hover:text-white hover:bg-white/5">
            <i class="fa fa-circle text-[6px] text-teal"></i> Menu Item {{ i }}
          </a>
        </div>
      </div>
    </Panel>
  </div>
</template>
