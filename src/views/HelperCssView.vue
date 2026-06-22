<script setup>
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const textColors = [
  { name: 'text-white', class: 'text-white' }, { name: 'text-gray-400', class: 'text-gray-400' },
  { name: 'text-red-400', class: 'text-red-400' }, { name: 'text-yellow-400', class: 'text-yellow-400' },
  { name: 'text-green-400', class: 'text-green-400' }, { name: 'text-blue-400', class: 'text-blue-400' },
  { name: 'text-teal', class: 'text-teal' }, { name: 'text-purple-400', class: 'text-purple-400' }
]

const bgColors = [
  { name: 'bg-white/10', class: 'bg-white/10' }, { name: 'bg-red-500', class: 'bg-red-500' },
  { name: 'bg-yellow-500', class: 'bg-yellow-500' }, { name: 'bg-green-500', class: 'bg-green-500' },
  { name: 'bg-blue-500', class: 'bg-blue-500' }, { name: 'bg-teal', class: 'bg-teal' },
  { name: 'bg-purple-500', class: 'bg-purple-500' }, { name: 'bg-pink-500', class: 'bg-pink-500' }
]

const spacing = [
  { name: 'p-0', desc: '0px' }, { name: 'p-1', desc: '4px' }, { name: 'p-2', desc: '8px' },
  { name: 'p-3', desc: '12px' }, { name: 'p-4', desc: '16px' }, { name: 'p-6', desc: '24px' },
  { name: 'p-8', desc: '32px' }, { name: 'm-0', desc: '0px' }, { name: 'm-1', desc: '4px' },
  { name: 'm-2', desc: '8px' }, { name: 'm-4', desc: '16px' }, { name: 'm-6', desc: '24px' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('helperCss.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('helperCss.title') }}</h1>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Panel :title="t('helperCss.textColors')">
        <div class="space-y-2">
          <div v-for="c in textColors" :key="c.name" class="flex items-center gap-3">
            <span :class="[c.class, 'text-lg font-medium']">Aa</span>
            <code class="text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded">{{ c.name }}</code>
          </div>
        </div>
      </Panel>

      <Panel :title="t('helperCss.bgColors')">
        <div class="grid grid-cols-2 gap-2">
          <div v-for="c in bgColors" :key="c.name" class="flex items-center gap-2">
            <div :class="[c.class, 'w-8 h-8 rounded']"></div>
            <code class="text-xs text-white/40">{{ c.name }}</code>
          </div>
        </div>
      </Panel>

      <div class="xl:col-span-2">
        <Panel :title="t('helperCss.spacing')">
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            <div v-for="s in spacing" :key="s.name" class="text-center">
              <div class="bg-teal/10 rounded p-2 mb-1">
                <div class="bg-teal/20 rounded text-xs text-teal py-1">{{ s.desc }}</div>
              </div>
              <code class="text-[10px] text-white/40">{{ s.name }}</code>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
