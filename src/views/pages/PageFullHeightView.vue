<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col -m-6 h-[calc(100vh-50px)]">
    <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between">
      <h1 class="text-lg font-semibold text-white">{{ t('pageOptions.fullHeight') }}</h1>
      <ol class="flex items-center gap-1 text-xs text-white/40">
        <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
        <li class="text-white/60">{{ t('pageOptions.fullHeight') }}</li>
      </ol>
    </div>

    <div class="flex-1 flex">
      <!-- Sidebar -->
      <div class="w-48 border-r border-white/10 p-4 hidden lg:block">
        <div class="space-y-1">
          <a v-for="i in 6" :key="i" href="#" class="flex items-center gap-2 px-3 py-2 rounded text-sm"
            :class="i === 1 ? 'bg-teal/10 text-teal' : 'text-white/50 hover:text-white hover:bg-white/5'">
            <i class="fa fa-circle text-[6px]"></i> Item {{ i }}
          </a>
        </div>
      </div>

      <!-- Content -->
      <div class="flex-1 p-6 overflow-y-auto">
        <Panel title="Full Height Content">
          <p class="text-white/50 text-sm mb-4">This page fills the entire viewport height. The content area and sidebar both stretch to fill available space.</p>
          <div class="space-y-3">
            <div v-for="i in 8" :key="i" class="bg-white/5 rounded-lg p-4">
              <div class="text-white text-sm">Content Block {{ i }}</div>
              <div class="text-white/40 text-xs mt-1">Scrollable content within the full height container.</div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
