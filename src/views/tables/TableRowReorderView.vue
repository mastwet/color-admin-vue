<script setup>
import Panel from '../../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">RowReorder</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - RowReorder</h1>
    <Panel>
      <p class="text-white/40 text-xs mb-3">Drag rows to reorder them.</p>
      <table class="w-full text-sm text-left">
        <thead class="text-xs text-white/40 border-b border-white/10">
          <tr><th class="px-4 py-3 w-10"></th><th class="px-4 py-3">Order</th><th class="px-4 py-3">Task</th><th class="px-4 py-3">Status</th></tr>
        </thead>
        <tbody>
          <tr v-for="(t,i) in ['Design mockups','Write tests','Deploy to prod','Code review','Update docs']" :key="i" class="border-b border-white/5 cursor-grab hover:bg-white/[0.03]">
            <td class="px-4 py-3 text-white/20"><i class="fa fa-grip-vertical"></i></td><td class="px-4 py-3 text-white/40">{{ i+1 }}</td><td class="px-4 py-3 text-white">{{ t }}</td><td class="px-4 py-3"><span class="px-2 py-0.5 text-xs rounded bg-teal/20 text-teal">Pending</span></td>
          </tr>
        </tbody>
      </table>
    </Panel>
  </div>
</template>
