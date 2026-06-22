<script setup>
import Panel from '../../components/ui/Panel.vue'
const data = [
  { id: 1, name: 'John Smith', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Olivia', email: 'olivia@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Alex Johnson', email: 'alex@example.com', role: 'Viewer', status: 'Inactive' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">ColReorder</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - ColReorder</h1>
    <Panel>
      <p class="text-white/40 text-xs mb-3">Drag column headers to reorder columns.</p>
      <table class="w-full text-sm text-left">
        <thead class="text-xs text-white/40 border-b border-white/10">
          <tr><th class="px-4 py-3 cursor-move">#</th><th class="px-4 py-3 cursor-move">Name</th><th class="px-4 py-3 cursor-move">Email</th><th class="px-4 py-3 cursor-move">Role</th><th class="px-4 py-3 cursor-move">Status</th></tr>
        </thead>
        <tbody>
          <tr v-for="d in data" :key="d.id" class="border-b border-white/5"><td class="px-4 py-3 text-white/40">{{ d.id }}</td><td class="px-4 py-3 text-white">{{ d.name }}</td><td class="px-4 py-3 text-white/70">{{ d.email }}</td><td class="px-4 py-3 text-white/70">{{ d.role }}</td><td class="px-4 py-3"><span class="px-2 py-0.5 text-xs rounded" :class="d.status==='Active'?'bg-green-500/20 text-green-400':'bg-red-500/20 text-red-400'">{{ d.status }}</span></td></tr>
        </tbody>
      </table>
    </Panel>
  </div>
</template>
