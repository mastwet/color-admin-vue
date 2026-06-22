<script setup>
import { useI18n } from '../composables/useI18n'
import UiAlerts from '../components/ui/UiAlerts.vue'
import UiNotes from '../components/ui/UiNotes.vue'
import UiBadges from '../components/ui/UiBadges.vue'
import UiPagination from '../components/ui/UiPagination.vue'
import UiProgress from '../components/ui/UiProgress.vue'
import UiLabels from '../components/ui/UiLabels.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <!-- Breadcrumb -->
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#" class="hover:text-white">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li><a href="#" class="hover:text-white">{{ t('uiGeneral.breadcrumb.uiElements') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('uiGeneral.breadcrumb.general') }}</li>
    </ol>

    <!-- Page Header -->
    <h1 class="text-2xl font-semibold text-white mb-1 clear-right">{{ t('uiGeneral.title') }}</h1>
    <p class="text-white/40 text-sm mb-6">{{ t('uiGeneral.subtitle') }}</p>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <!-- Left Column -->
      <div class="space-y-0">
        <UiAlerts />
        <UiNotes />
      </div>

      <!-- Right Column -->
      <div class="space-y-0">
        <UiBadges />
        <UiPagination />
        <UiProgress />
        <UiLabels />
      </div>
    </div>
  </div>
</template>
