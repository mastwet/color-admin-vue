<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()
const address = ref('San Francisco, CA')
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('mapGoogle.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('mapGoogle.title') }}</h1>

    <Panel>
      <div class="mb-4">
        <div class="flex gap-2">
          <input v-model="address" type="text" class="flex-1 h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" placeholder="Enter address..." />
          <button class="px-4 h-10 bg-teal text-white rounded text-sm hover:bg-teal/90">
            <i class="fa fa-search mr-1"></i> Search
          </button>
        </div>
      </div>

      <!-- Embedded Map -->
      <div class="w-full h-[400px] rounded-lg overflow-hidden bg-gray-700 flex items-center justify-center">
        <div class="text-center">
          <i class="fa fa-map-marked-alt text-6xl text-white/10 mb-4"></i>
          <p class="text-white/40 text-sm">Google Maps Embed</p>
          <p class="text-white/30 text-xs mt-1">Add your Google Maps API key to display the map</p>
          <div class="mt-4 bg-white/5 rounded-lg p-4 text-left max-w-sm mx-auto">
            <code class="text-xs text-teal">&lt;iframe src="https://maps.google.com/maps?q={{ address }}&output=embed"&gt;</code>
          </div>
        </div>
      </div>

      <!-- Location Info -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
        <div class="bg-white/5 rounded-lg p-4 text-center">
          <i class="fa fa-map-pin text-teal mb-2"></i>
          <div class="text-sm text-white font-medium">Location</div>
          <div class="text-xs text-white/40">{{ address }}</div>
        </div>
        <div class="bg-white/5 rounded-lg p-4 text-center">
          <i class="fa fa-route text-teal mb-2"></i>
          <div class="text-sm text-white font-medium">Distance</div>
          <div class="text-xs text-white/40">Calculate route</div>
        </div>
        <div class="bg-white/5 rounded-lg p-4 text-center">
          <i class="fa fa-clock text-teal mb-2"></i>
          <div class="text-sm text-white font-medium">Time Zone</div>
          <div class="text-xs text-white/40">UTC-7 (PDT)</div>
        </div>
      </div>
    </Panel>
  </div>
</template>
