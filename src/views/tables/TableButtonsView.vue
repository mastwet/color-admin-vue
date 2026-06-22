<script setup>
import Panel from '../../components/ui/Panel.vue'
const data = [
  { name: 'John Smith', email: 'john@example.com', role: 'Admin' },
  { name: 'Olivia', email: 'olivia@example.com', role: 'Editor' },
  { name: 'Alex Johnson', email: 'alex@example.com', role: 'Viewer' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Managed Tables - Buttons</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - Buttons</h1>
    <Panel>
      <div class="flex gap-2 mb-4">
        <button class="px-3 py-1.5 bg-teal text-white text-xs rounded hover:bg-teal/90"><i class="fa fa-plus mr-1"></i>Add</button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-xs rounded hover:bg-white/20"><i class="fa fa-download mr-1"></i>Export</button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-xs rounded hover:bg-white/20"><i class="fa fa-print mr-1"></i>Print</button>
      </div>
      <table class="w-full text-sm text-left">
        <thead class="text-xs text-white/40 border-b border-white/10">
          <tr><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Role</th></tr>
        </thead>
        <tbody>
          <tr v-for="d in data" :key="d.name" class="border-b border-white/5 hover:bg-white/[0.03]">
            <td class="px-4 py-3 text-white">{{ d.name }}</td><td class="px-4 py-3 text-white/70">{{ d.email }}</td><td class="px-4 py-3 text-white/70">{{ d.role }}</td>
          </tr>
        </tbody>
      </table>
    </Panel>
  </div>
</template>
