<script setup>
import Panel from '../../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Scroller</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - Scroller</h1>
    <Panel>
      <p class="text-white/40 text-xs mb-3">Virtual scrolling for large datasets. Only visible rows are rendered.</p>
      <div class="max-h-[300px] overflow-y-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 border-b border-white/10 sticky top-0 bg-gray-800">
            <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Score</th></tr>
          </thead>
          <tbody>
            <tr v-for="i in 100" :key="i" class="border-b border-white/5"><td class="px-4 py-3 text-white/40">{{ i }}</td><td class="px-4 py-3 text-white">User {{ i }}</td><td class="px-4 py-3 text-white/70">user{{ i }}@example.com</td><td class="px-4 py-3 text-white/70">{{ Math.floor(Math.random()*100) }}</td></tr>
          </tbody>
        </table>
      </div>
    </Panel>
  </div>
</template>
