<script setup>
import { ref } from 'vue'
import { useI18n } from '../../composables/useI18n'
import CodeBlock from './CodeBlock.vue'

const { t } = useI18n()

const alerts = ref([
  { id: 1, type: 'primary', visible: true },
  { id: 2, type: 'info', visible: true },
  { id: 3, type: 'purple', visible: true },
  { id: 4, type: 'indigo', visible: true },
  { id: 5, type: 'success', visible: true },
  { id: 6, type: 'green', visible: true },
  { id: 7, type: 'lime', visible: true },
  { id: 8, type: 'warning', visible: true },
  { id: 9, type: 'yellow', visible: true },
  { id: 10, type: 'danger', visible: true },
  { id: 11, type: 'pink', visible: true },
  { id: 12, type: 'dark', visible: true },
  { id: 13, type: 'secondary', visible: true },
  { id: 14, type: 'light', visible: true }
])

function dismiss(id) {
  const alert = alerts.value.find(a => a.id === id)
  if (alert) alert.visible = false
}

const colorClasses = {
  primary: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  info: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
  purple: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
  indigo: 'bg-indigo/10 border-indigo/30 text-indigo',
  success: 'bg-green-500/10 border-green-500/30 text-green-400',
  green: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
  lime: 'bg-lime/10 border-lime/30 text-lime',
  warning: 'bg-orange-500/10 border-orange-500/30 text-orange-400',
  yellow: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
  danger: 'bg-red-500/10 border-red-500/30 text-red-400',
  pink: 'bg-pink-500/10 border-pink-500/30 text-pink-400',
  dark: 'bg-gray-500/10 border-gray-500/30 text-gray-400',
  secondary: 'bg-gray-400/10 border-gray-400/30 text-gray-400',
  light: 'bg-white/5 border-white/20 text-white/60'
}

const basicCode = `<template>
  <div class="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg flex items-start">
    <strong class="mr-1">Success!</strong>
    <span class="flex-1">This is a success alert with <a href="#" class="underline">an example link</a>.</span>
    <button @click="dismiss" class="ml-2 hover:opacity-70">&times;</button>
  </div>
</template>`

const colorCode = `<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
    <div v-for="type in alertTypes" :key="type"
      :class="[colorClasses[type], 'px-4 py-3 rounded-lg border text-sm']">
      {{ type }} alert with <a href="#" class="underline">an example link</a>.
    </div>
  </div>
</template>

<script setup>
const alertTypes = ['primary', 'info', 'purple', 'indigo', 'success', 'green', 
                     'lime', 'warning', 'yellow', 'danger', 'pink', 'dark']
<\/script>`
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
    <div class="flex items-center justify-between px-5 py-3 border-b border-white/5">
      <h4 class="text-sm font-semibold text-white flex items-center gap-2">
        {{ t('uiGeneral.alerts') }}
      </h4>
    </div>
    <div class="p-5">
      <div class="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg flex items-start">
        <strong class="mr-1">Success!</strong>
        <span class="flex-1">This is a success alert with <a href="#" class="underline">an example link</a>.</span>
        <button class="ml-2 hover:opacity-70 text-lg leading-none">&times;</button>
      </div>
    </div>
    <CodeBlock title="Vue Code" :code="basicCode" />
  </div>

  <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
    <div class="flex items-center justify-between px-5 py-3 border-b border-white/5">
      <h4 class="text-sm font-semibold text-white flex items-center gap-2">
        {{ t('uiGeneral.alertsColor') }}
        <span class="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-[10px] rounded font-semibold">NEW</span>
      </h4>
    </div>
    <div class="p-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        <div
          v-for="alert in alerts"
          :key="alert.id"
          v-show="alert.visible"
          :class="[colorClasses[alert.type], 'px-4 py-3 rounded-lg border text-sm flex items-start']"
        >
          <span class="flex-1">{{ alert.type }} alert with <a href="#" class="underline">an example link</a>.</span>
          <button class="ml-2 hover:opacity-70 text-lg leading-none" @click="dismiss(alert.id)">&times;</button>
        </div>
      </div>
    </div>
    <CodeBlock title="Vue Code" :code="colorCode" />
  </div>
</template>
