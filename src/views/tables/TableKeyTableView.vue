<script setup>
import Panel from '../../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">KeyTable</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - KeyTable</h1>
    <Panel>
      <p class="text-white/40 text-xs mb-3">Navigate cells with arrow keys. Press Enter to edit.</p>
      <table class="w-full text-sm text-left">
        <thead class="text-xs text-white/40 border-b border-white/10">
          <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Role</th></tr>
        </thead>
        <tbody>
          <tr v-for="(d,i) in [{n:'John',e:'john@ex.com',r:'Admin'},{n:'Olivia',e:'olivia@ex.com',r:'Editor'},{n:'Alex',e:'alex@ex.com',r:'Viewer'}]" :key="i" class="border-b border-white/5">
            <td class="px-4 py-3 text-white/40">{{ i+1 }}</td><td class="px-4 py-3 text-white focus-within:bg-teal/10">{{ d.n }}</td><td class="px-4 py-3 text-white/70 focus-within:bg-teal/10">{{ d.e }}</td><td class="px-4 py-3 text-white/70 focus-within:bg-teal/10">{{ d.r }}</td>
          </tr>
        </tbody>
      </table>
    </Panel>
  </div>
</template>
