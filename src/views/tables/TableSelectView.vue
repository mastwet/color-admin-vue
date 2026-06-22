<script setup>
import { ref } from 'vue'
import Panel from '../../components/ui/Panel.vue'
const selected = ref([])
const data = [
  { id: 1, name: 'John Smith', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Olivia', email: 'olivia@example.com', role: 'Editor' },
  { id: 3, name: 'Alex Johnson', email: 'alex@example.com', role: 'Viewer' },
  { id: 4, name: 'Maria Garcia', email: 'maria@example.com', role: 'Editor' }
]
function toggle(id) {
  const i = selected.value.indexOf(id)
  if (i >= 0) selected.value.splice(i, 1)
  else selected.value.push(id)
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Select</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - Select</h1>
    <Panel>
      <div v-if="selected.length" class="mb-3 text-sm text-teal">{{ selected.length }} row(s) selected</div>
      <table class="w-full text-sm text-left">
        <thead class="text-xs text-white/40 border-b border-white/10">
          <tr><th class="px-4 py-3 w-10"></th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Role</th></tr>
        </thead>
        <tbody>
          <tr v-for="d in data" :key="d.id" class="border-b border-white/5 cursor-pointer" :class="selected.includes(d.id)?'bg-teal/5':''" @click="toggle(d.id)">
            <td class="px-4 py-3"><input type="checkbox" :checked="selected.includes(d.id)" class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal" /></td>
            <td class="px-4 py-3 text-white">{{ d.name }}</td><td class="px-4 py-3 text-white/70">{{ d.email }}</td><td class="px-4 py-3 text-white/70">{{ d.role }}</td>
          </tr>
        </tbody>
      </table>
    </Panel>
  </div>
</template>
