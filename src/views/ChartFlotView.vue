<script setup>
import Panel from '../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Flot Chart</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Flot Chart</h1>
    <Panel>
      <div class="text-center py-12">
        <i class="fa fa-chart-area text-6xl text-white/10 mb-4"></i>
        <p class="text-white/40 text-sm mb-2">Flot Chart</p>
        <p class="text-white/30 text-xs">Flot is a jQuery-based charting library. For Vue 3 projects, consider using ApexCharts or Chart.js instead.</p>
      </div>
    </Panel>
  </div>
</template>
