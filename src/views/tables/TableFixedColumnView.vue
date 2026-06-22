<script setup>
import Panel from '../../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Fixed Column</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - Fixed Column</h1>
    <Panel>
      <p class="text-white/40 text-xs mb-3">First column is fixed while scrolling horizontally.</p>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left min-w-[800px]">
          <thead class="text-xs text-white/40 border-b border-white/10">
            <tr><th class="px-4 py-3 sticky left-0 bg-gray-800 z-10">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Phone</th><th class="px-4 py-3">City</th><th class="px-4 py-3">Role</th><th class="px-4 py-3">Status</th></tr>
          </thead>
          <tbody>
            <tr v-for="i in 5" :key="i" class="border-b border-white/5"><td class="px-4 py-3 text-white sticky left-0 bg-gray-800 z-10">User {{ i }}</td><td class="px-4 py-3 text-white/70">user{{ i }}@example.com</td><td class="px-4 py-3 text-white/70">+1 234 567 {{ i }}</td><td class="px-4 py-3 text-white/70">City {{ i }}</td><td class="px-4 py-3 text-white/70">Admin</td><td class="px-4 py-3"><span class="px-2 py-0.5 text-xs rounded bg-green-500/20 text-green-400">Active</span></td></tr>
          </tbody>
        </table>
      </div>
    </Panel>
  </div>
</template>
