<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.twoSidebar') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.twoSidebar') }}</h1>

    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Left Sidebar -->
      <div class="lg:w-48 flex-shrink-0">
        <Panel title="Left">
          <div class="space-y-2">
            <a v-for="i in 5" :key="i" href="#" class="flex items-center gap-2 px-2 py-1.5 rounded text-xs text-white/50 hover:text-white hover:bg-white/5">
              <i class="fa fa-folder text-yellow-400"></i> Folder {{ i }}
            </a>
          </div>
        </Panel>
      </div>

      <!-- Main Content -->
      <div class="flex-1 min-w-0">
        <Panel title="Main Content">
          <p class="text-white/50 text-sm mb-4">This page has two sidebars - one on each side of the main content area.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div v-for="i in 4" :key="i" class="bg-white/5 rounded-lg p-4">
              <div class="text-white text-sm">Content {{ i }}</div>
              <div class="text-white/40 text-xs">Center content area</div>
            </div>
          </div>
        </Panel>
      </div>

      <!-- Right Sidebar -->
      <div class="lg:w-48 flex-shrink-0">
        <Panel title="Right">
          <div class="space-y-2">
            <div v-for="i in 4" :key="i" class="flex items-center gap-2 px-2 py-1.5 text-xs text-white/50">
              <i class="fa fa-tag text-teal"></i> Tag {{ i }}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
