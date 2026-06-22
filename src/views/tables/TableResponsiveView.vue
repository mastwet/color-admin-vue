<script setup>
import Panel from '../../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Responsive</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Managed Tables - Responsive</h1>
    <Panel>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 border-b border-white/10">
            <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3 hidden sm:table-cell">Phone</th><th class="px-4 py-3 hidden md:table-cell">City</th><th class="px-4 py-3 hidden lg:table-cell">Role</th></tr>
          </thead>
          <tbody>
            <tr v-for="i in 5" :key="i" class="border-b border-white/5"><td class="px-4 py-3 text-white/40">{{ i }}</td><td class="px-4 py-3 text-white">User {{ i }}</td><td class="px-4 py-3 text-white/70">user{{ i }}@ex.com</td><td class="px-4 py-3 text-white/70 hidden sm:table-cell">+1 234 {{ i }}</td><td class="px-4 py-3 text-white/70 hidden md:table-cell">City {{ i }}</td><td class="px-4 py-3 text-white/70 hidden lg:table-cell">Admin</td></tr>
          </tbody>
        </table>
      </div>
    </Panel>
  </div>
</template>
