<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.rightSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.rightSidebar') }}</h1>

    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Main Content -->
      <div class="flex-1 min-w-0">
        <Panel title="Main Content">
          <p class="text-white/50 text-sm">This page demonstrates a right sidebar layout. The sidebar appears on the right side of the content.</p>
          <div class="mt-4 space-y-3">
            <div v-for="i in 4" :key="i" class="bg-white/5 rounded-lg p-4">
              <div class="text-white text-sm">Content Block {{ i }}</div>
              <div class="text-white/40 text-xs mt-1">Main content area takes the left side.</div>
            </div>
          </div>
        </Panel>
      </div>

      <!-- Right Sidebar -->
      <div class="lg:w-64 flex-shrink-0">
        <Panel title="Sidebar">
          <div class="space-y-3">
            <a v-for="i in 5" :key="i" href="#" class="flex items-center gap-2 px-3 py-2 rounded text-sm text-white/60 hover:text-white hover:bg-white/5">
              <i class="fa fa-circle text-[6px] text-teal"></i>
              Sidebar Item {{ i }}
            </a>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
