<script setup>
import { ref } from 'vue'
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()
const emit = defineEmits(['select-chat', 'new-chat'])

const chatHistory = ref([
  {
    group: 'today',
    labelKey: 'aiChat.today',
    items: [
      { id: 1, title: 'Plan My Dream Vacation' },
      { id: 2, title: 'Craft a Winning Pitch' },
      { id: 3, title: 'Organize My Day' },
      { id: 4, title: 'Write Custom Code' },
      { id: 5, title: 'Draft a Polished Email' },
      { id: 6, title: 'Brainstorm Ideas' }
    ]
  },
  {
    group: 'oneWeek',
    labelKey: 'aiChat.oneWeekAgo',
    items: [
      { id: 7, title: 'Summarize an Article' },
      { id: 8, title: 'Prepare for a Speech' },
      { id: 9, title: 'Create a Business Proposal' }
    ]
  },
  {
    group: 'twoWeeks',
    labelKey: 'aiChat.twoWeeksAgo',
    items: [
      { id: 10, title: 'Organize Project Tasks' }
    ]
  }
])

const activeChat = ref(null)

function selectChat(id) {
  activeChat.value = id
  emit('select-chat', id)
}

function newChat() {
  activeChat.value = null
  emit('new-chat')
}
</script>

<template>
  <div class="w-full lg:w-[250px] flex-shrink-0 bg-gray-800/50 border-r border-white/5 flex flex-col h-full">
    <div class="p-3">
      <button
        class="w-full h-10 bg-gradient-to-r from-teal to-blue-500 hover:from-teal/90 hover:to-blue-500/90 text-white rounded-xl font-bold text-sm transition-all"
        @click="newChat"
      >
        <i class="fa fa-plus mr-1"></i> {{ t('aiChat.newChat') }}
      </button>
    </div>

    <hr class="border-white/10 m-0" />

    <div class="flex-1 overflow-y-auto p-3">
      <div v-for="group in chatHistory" :key="group.group" class="mb-4">
        <div class="flex items-center gap-1.5 text-xs font-bold text-white/50 mb-2">
          <i class="fa fa-calendar text-[10px]"></i>
          {{ t(group.labelKey) }}
        </div>
        <div class="space-y-0.5">
          <div
            v-for="item in group.items"
            :key="item.id"
            class="group relative flex items-center px-2 py-1.5 rounded-lg cursor-pointer hover:bg-white/5"
            :class="{ 'bg-white/10': activeChat === item.id }"
            @click="selectChat(item.id)"
          >
            <span class="flex-1 text-xs text-white/70 font-medium truncate">{{ item.title }}</span>
            <div class="relative opacity-0 group-hover:opacity-100 transition-opacity">
              <button class="text-white/30 hover:text-white/60 px-1">
                <i class="fa fa-ellipsis text-xs"></i>
              </button>
              <div class="hidden group-hover:block absolute right-0 top-full mt-1 w-36 bg-[#272b30] rounded-lg shadow-xl border border-white/10 z-50 py-1">
                <a href="#" class="block px-3 py-1.5 text-xs text-white/60 hover:text-white hover:bg-white/5">{{ t('aiChat.shareChat') }}</a>
                <a href="#" class="block px-3 py-1.5 text-xs text-white/60 hover:text-white hover:bg-white/5">{{ t('aiChat.seeDetails') }}</a>
                <hr class="border-white/10 my-1" />
                <a href="#" class="block px-3 py-1.5 text-xs text-white/60 hover:text-white hover:bg-white/5">{{ t('aiChat.rename') }}</a>
                <a href="#" class="block px-3 py-1.5 text-xs text-white/60 hover:text-white hover:bg-white/5">{{ t('aiChat.archive') }}</a>
                <a href="#" class="block px-3 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-white/5">{{ t('aiChat.delete') }}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
