<script setup>
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()

const emit = defineEmits(['compose'])

const folders = [
  { key: 'inbox', icon: 'fa-inbox', count: 52 },
  { key: 'important', icon: 'fa-star' },
  { key: 'sent', icon: 'fa-paper-plane' },
  { key: 'drafts', icon: 'fa-edit', count: 3 },
  { key: 'trash', icon: 'fa-trash' }
]

const labels = [
  { name: 'Admin', color: 'bg-blue-500' },
  { name: 'Designer', color: 'bg-green-500' },
  { name: 'Staff', color: 'bg-yellow-500' },
  { name: 'Sponsorer', color: 'bg-purple-500' },
  { name: 'Client', color: 'bg-red-500' }
]

const activeFolder = defineModel('activeFolder', { default: 'inbox' })
</script>

<template>
  <div class="w-full lg:w-[220px] flex-shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 p-4">
    <button @click="emit('compose')" class="w-full bg-teal hover:bg-teal/90 text-white rounded-lg px-4 py-2.5 text-sm font-medium transition-colors mb-4">
      <i class="fa fa-plus mr-2"></i> {{ t('email.sidebar.compose') }}
    </button>

    <div class="mb-4">
      <div class="text-[10px] font-bold text-white/30 uppercase tracking-wider mb-2">Folders</div>
      <div class="space-y-0.5">
        <button v-for="f in folders" :key="f.key" @click="activeFolder = f.key"
          class="flex items-center w-full px-3 py-1.5 rounded text-sm transition-colors"
          :class="activeFolder === f.key ? 'bg-teal/10 text-teal' : 'text-white/60 hover:text-white hover:bg-white/5'">
          <i :class="['fa', f.icon, 'w-5 text-center mr-2 text-xs']"></i>
          <span class="flex-1 text-left">{{ t('email.sidebar.' + f.key) }}</span>
          <span v-if="f.count" class="px-1.5 py-0.5 text-[10px] rounded bg-teal/20 text-teal">{{ f.count }}</span>
        </button>
      </div>
    </div>

    <div>
      <div class="text-[10px] font-bold text-white/30 uppercase tracking-wider mb-2">Labels</div>
      <div class="space-y-1">
        <div v-for="l in labels" :key="l.name" class="flex items-center gap-2 px-3 py-1 text-sm text-white/50 hover:text-white cursor-pointer">
          <span :class="[l.color, 'w-2 h-2 rounded-full']"></span>
          {{ l.name }}
        </div>
      </div>
    </div>
  </div>
</template>
