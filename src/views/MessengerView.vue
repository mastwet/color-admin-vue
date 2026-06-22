<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const contacts = [
  { id: 1, name: 'John Smith', avatar: 'J', lastMsg: 'Hey, how are you?', time: '2m ago', unread: 2, online: true },
  { id: 2, name: 'Olivia', avatar: 'O', lastMsg: 'Meeting at 3pm?', time: '15m ago', unread: 0, online: true },
  { id: 3, name: 'Alex Johnson', avatar: 'A', lastMsg: 'Thanks for the update!', time: '1h ago', unread: 1, online: false },
  { id: 4, name: 'Maria Garcia', avatar: 'M', lastMsg: 'See you tomorrow.', time: '3h ago', unread: 0, online: false },
  { id: 5, name: 'David Lee', avatar: 'D', lastMsg: 'Got it, will do.', time: 'Yesterday', unread: 0, online: true }
]

const activeContact = ref(contacts[0])
const newMessage = ref('')

const allMessages = ref({
  1: [
    { from: 'them', text: 'Hi there! How are you?', time: '10:00 AM' },
    { from: 'me', text: 'I am good, thanks! How about you?', time: '10:02 AM' },
    { from: 'them', text: 'Doing great! Working on the new project.', time: '10:03 AM' },
    { from: 'me', text: 'That sounds exciting! What is it about?', time: '10:05 AM' },
    { from: 'them', text: 'Hey, how are you?', time: '10:30 AM' }
  ],
  2: [{ from: 'them', text: 'Meeting at 3pm?', time: '9:45 AM' }],
  3: [{ from: 'them', text: 'Thanks for the update!', time: '8:30 AM' }],
  4: [{ from: 'them', text: 'See you tomorrow.', time: 'Yesterday' }],
  5: [{ from: 'them', text: 'Got it, will do.', time: 'Yesterday' }]
})

const currentMessages = computed(() => allMessages.value[activeContact.value.id] || [])

function sendMessage() {
  if (!newMessage.value.trim()) return
  if (!allMessages.value[activeContact.value.id]) allMessages.value[activeContact.value.id] = []
  allMessages.value[activeContact.value.id].push({ from: 'me', text: newMessage.value.trim(), time: 'Now' })
  newMessage.value = ''
}

function selectContact(c) { activeContact.value = c }
</script>

<template>
  <div class="flex flex-col lg:flex-row -m-6 min-h-[calc(100vh-50px)]">
    <!-- Contact List -->
    <div class="w-full lg:w-72 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
      <div class="p-3 border-b border-white/10">
        <input type="text" :placeholder="t('messenger.search')"
          class="w-full h-9 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal placeholder-white/30" />
      </div>
      <div class="flex-1 overflow-y-auto">
        <button v-for="c in contacts" :key="c.id" @click="selectContact(c)"
          class="flex items-center gap-3 w-full px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5"
          :class="{ 'bg-teal/5': activeContact.id === c.id }">
          <div class="relative flex-shrink-0">
            <div class="w-10 h-10 rounded-full bg-teal/20 flex items-center justify-center text-teal font-bold text-sm">{{ c.avatar }}</div>
            <div v-if="c.online" class="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-[#1a1d23]"></div>
          </div>
          <div class="flex-1 min-w-0 text-left">
            <div class="flex items-center justify-between">
              <span class="text-sm text-white font-medium truncate">{{ c.name }}</span>
              <span class="text-[10px] text-white/30 flex-shrink-0">{{ c.time }}</span>
            </div>
            <div class="text-xs text-white/40 truncate">{{ c.lastMsg }}</div>
          </div>
          <span v-if="c.unread" class="flex-shrink-0 w-5 h-5 bg-teal text-white text-[10px] rounded-full flex items-center justify-center">{{ c.unread }}</span>
        </button>
      </div>
    </div>

    <!-- Chat Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Header -->
      <div class="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-gray-800/50">
        <div class="w-8 h-8 rounded-full bg-teal/20 flex items-center justify-center text-teal text-xs font-bold">{{ activeContact.avatar }}</div>
        <div>
          <div class="text-sm text-white font-medium">{{ activeContact.name }}</div>
          <div class="text-[10px] text-white/40">{{ activeContact.online ? 'Online' : 'Offline' }}</div>
        </div>
      </div>

      <!-- Messages -->
      <div class="flex-1 overflow-y-auto p-4 space-y-3">
        <div v-for="(msg, i) in currentMessages" :key="i" class="flex" :class="msg.from === 'me' ? 'justify-end' : 'justify-start'">
          <div class="max-w-[75%] px-4 py-2 rounded-2xl text-sm"
            :class="msg.from === 'me' ? 'bg-teal text-white rounded-br-md' : 'bg-white/10 text-white/80 rounded-bl-md'">
            {{ msg.text }}
            <div class="text-[10px] mt-1" :class="msg.from === 'me' ? 'text-white/60' : 'text-white/30'">{{ msg.time }}</div>
          </div>
        </div>
      </div>

      <!-- Input -->
      <div class="p-4 border-t border-white/10">
        <div class="flex gap-2">
          <input v-model="newMessage" @keydown.enter="sendMessage" type="text" :placeholder="t('messenger.typeMessage')"
            class="flex-1 h-10 px-4 bg-white/5 border border-white/10 rounded-full text-white text-sm focus:outline-none focus:border-teal placeholder-white/30" />
          <button @click="sendMessage" class="w-10 h-10 bg-teal text-white rounded-full flex items-center justify-center hover:bg-teal/90 transition-colors">
            <i class="fa fa-paper-plane text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
