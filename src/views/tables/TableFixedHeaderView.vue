<script setup>
import Panel from '../../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Fixed Header</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - Fixed Header</h1>
    <Panel>
      <div class="max-h-[300px] overflow-y-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 border-b border-white/10 sticky top-0 bg-gray-800">
            <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th></tr>
          </thead>
          <tbody>
            <tr v-for="i in 20" :key="i" class="border-b border-white/5"><td class="px-4 py-3 text-white/40">{{ i }}</td><td class="px-4 py-3 text-white">User {{ i }}</td><td class="px-4 py-3 text-white/70">user{{ i }}@example.com</td></tr>
          </tbody>
        </table>
      </div>
    </Panel>
  </div>
</template>
