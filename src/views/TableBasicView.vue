<script setup>
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const users = [
  { id: 1, username: 'Nick Tosh', email: 'nick.tosh@example.com' },
  { id: 2, username: 'Jianhao Yin', email: 'jianhao.yin@example.com' },
  { id: 3, username: 'Sean Ngu', email: 'sean.ngu@example.com' }
]

const contextualRows = [
  { label: 'Default', class: '' },
  { label: 'Active', class: 'bg-white/10' },
  { label: 'Primary', class: 'bg-blue-500/20' },
  { label: 'Secondary', class: 'bg-gray-500/20' },
  { label: 'Success', class: 'bg-green-500/20' },
  { label: 'Danger', class: 'bg-red-500/20' },
  { label: 'Warning', class: 'bg-yellow-500/20' },
  { label: 'Info', class: 'bg-cyan-500/20' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('tableBasic.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-1 clear-right">{{ t('tableBasic.title') }}</h1>
    <p class="text-white/40 text-sm mb-6">{{ t('tableBasic.subtitle') }}</p>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <!-- Default Table -->
      <Panel :title="t('tableBasic.defaultTable')">
        <table class="w-full text-sm text-left text-white/70">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Username</th><th class="px-4 py-3">Email</th></tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id" class="border-b border-white/5">
              <td class="px-4 py-3">{{ u.id }}</td><td class="px-4 py-3">{{ u.username }}</td><td class="px-4 py-3">{{ u.email }}</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <!-- Bordered Table -->
      <Panel :title="t('tableBasic.borderedTable')">
        <table class="w-full text-sm text-left text-white/70 border border-white/10 rounded">
          <thead class="text-xs text-white/40 uppercase bg-white/5">
            <tr><th class="px-4 py-3 border border-white/10">#</th><th class="px-4 py-3 border border-white/10">Username</th><th class="px-4 py-3 border border-white/10">Email</th></tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id">
              <td class="px-4 py-3 border border-white/10">{{ u.id }}</td><td class="px-4 py-3 border border-white/10">{{ u.username }}</td><td class="px-4 py-3 border border-white/10">{{ u.email }}</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <!-- Hover Table -->
      <Panel :title="t('tableBasic.hoverTable')">
        <table class="w-full text-sm text-left text-white/70">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Username</th><th class="px-4 py-3">Email</th></tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id" class="border-b border-white/5 hover:bg-white/5 transition-colors">
              <td class="px-4 py-3">{{ u.id }}</td><td class="px-4 py-3">{{ u.username }}</td><td class="px-4 py-3">{{ u.email }}</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <!-- Contextual Classes -->
      <Panel :title="t('tableBasic.contextualClasses')">
        <table class="w-full text-sm text-left text-white/70">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Class</th><th class="px-4 py-3">Description</th></tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in contextualRows" :key="i" :class="[row.class, 'border-b border-white/5']">
              <td class="px-4 py-3">{{ i + 1 }}</td><td class="px-4 py-3">{{ row.label }}</td><td class="px-4 py-3">Row with {{ row.label.toLowerCase() }} context</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <!-- Striped Table -->
      <Panel :title="t('tableBasic.stripedTable')">
        <table class="w-full text-sm text-left text-white/70">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Username</th><th class="px-4 py-3">Email</th></tr>
          </thead>
          <tbody>
            <tr v-for="(u, i) in users" :key="u.id" :class="[i % 2 === 0 ? 'bg-white/[0.03]' : '', 'border-b border-white/5']">
              <td class="px-4 py-3">{{ u.id }}</td><td class="px-4 py-3">{{ u.username }}</td><td class="px-4 py-3">{{ u.email }}</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <!-- Small Table -->
      <Panel :title="t('tableBasic.smallTable')">
        <table class="w-full text-xs text-left text-white/70">
          <thead class="text-white/40 uppercase border-b border-white/10">
            <tr><th class="px-3 py-2">#</th><th class="px-3 py-2">Username</th><th class="px-3 py-2">Email</th></tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id" class="border-b border-white/5">
              <td class="px-3 py-1.5">{{ u.id }}</td><td class="px-3 py-1.5">{{ u.username }}</td><td class="px-3 py-1.5">{{ u.email }}</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <!-- Responsive Table -->
      <div class="xl:col-span-2">
        <Panel :title="t('tableBasic.responsiveTable')">
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left text-white/70 min-w-[600px]">
              <thead class="text-xs text-white/40 uppercase border-b border-white/10">
                <tr>
                  <th class="px-4 py-3">#</th><th class="px-4 py-3">Username</th><th class="px-4 py-3">Email</th>
                  <th class="px-4 py-3">Role</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Created</th><th class="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="u in users" :key="u.id" class="border-b border-white/5">
                  <td class="px-4 py-3">{{ u.id }}</td><td class="px-4 py-3">{{ u.username }}</td><td class="px-4 py-3">{{ u.email }}</td>
                  <td class="px-4 py-3">Admin</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 text-xs rounded bg-green-500/20 text-green-400">Active</span></td>
                  <td class="px-4 py-3">2025-01-01</td>
                  <td class="px-4 py-3"><button class="text-blue-400 hover:text-blue-300 text-xs">Edit</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
