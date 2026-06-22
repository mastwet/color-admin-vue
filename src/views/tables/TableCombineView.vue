<script setup>
import Panel from '../../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Extension Combination</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - Extension Combination</h1>
    <Panel>
      <p class="text-white/40 text-xs mb-3">Combines multiple table extensions: buttons, responsive, select, and fixed header.</p>
      <div class="flex gap-2 mb-4">
        <button class="px-3 py-1.5 bg-teal text-white text-xs rounded">Add</button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-xs rounded">Export</button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-xs rounded">Print</button>
      </div>
      <div class="max-h-[300px] overflow-y-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 border-b border-white/10 sticky top-0 bg-gray-800">
            <tr><th class="px-4 py-3 w-10"></th><th class="px-4 py-3">#</th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Role</th><th class="px-4 py-3">Status</th></tr>
          </thead>
          <tbody>
            <tr v-for="i in 8" :key="i" class="border-b border-white/5 hover:bg-white/[0.03]">
              <td class="px-4 py-3"><input type="checkbox" class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal" /></td>
              <td class="px-4 py-3 text-white/40">{{ i }}</td><td class="px-4 py-3 text-white">User {{ i }}</td><td class="px-4 py-3 text-white/70">user{{ i }}@ex.com</td><td class="px-4 py-3 text-white/70">Admin</td><td class="px-4 py-3"><span class="px-2 py-0.5 text-xs rounded bg-green-500/20 text-green-400">Active</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>
  </div>
</template>
