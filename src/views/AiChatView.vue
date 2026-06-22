<script setup>
import { ref } from 'vue'
import AiChatSidebar from '../components/ai/AiChatSidebar.vue'
import AiChatIntro from '../components/ai/AiChatIntro.vue'
import AiChatMessage from '../components/ai/AiChatMessage.vue'
import AiChatInput from '../components/ai/AiChatInput.vue'

const currentView = ref('intro')
const messages = ref([])
const sidebarOpen = ref(false)

function selectChat(id) {
  currentView.value = 'chat'
  messages.value = [
    { id: 1, role: 'user', content: 'Can you generate some content for social media captions?' },
    { id: 2, role: 'assistant', content: 'Of course! Here are some social media caption ideas:\n\n1. "Dreaming of sunsets and sandy toes. Where\'s your happy place?"\n2. "Life is short. Eat the cake. Take the trip. Buy the shoes."\n3. "Serving looks and good vibes only."\n4. "Adventure awaits — and I\'m ready to answer the call."\n5. "Just because Monday is hard doesn\'t mean you can\'t slay it."\n\nWould you like me to tailor these for a specific platform or tone?' }
  ]
  sidebarOpen.value = false
}

function newChat() {
  currentView.value = 'intro'
  messages.value = []
  sidebarOpen.value = false
}

function handlePrompt(prompt) {
  currentView.value = 'chat'
  messages.value = [
    { id: Date.now(), role: 'user', content: prompt }
  ]
}

function handleSend(text) {
  messages.value.push({ id: Date.now(), role: 'user', content: text })
  setTimeout(() => {
    messages.value.push({
      id: Date.now() + 1,
      role: 'assistant',
      content: 'Thank you for your message. This is a demo response. In a real application, this would be connected to an AI API to generate meaningful responses.'
    })
  }, 1000)
}
</script>

<template>
  <div class="flex -m-6 h-[calc(100vh-50px)]">
    <!-- Mobile sidebar toggle -->
    <button
      class="lg:hidden absolute top-3 left-3 z-30 w-9 h-9 bg-gray-800 text-white/60 hover:text-white rounded-lg flex items-center justify-center border border-white/10 shadow-lg"
      @click="sidebarOpen = !sidebarOpen"
    >
      <i class="fa fa-bars text-sm"></i>
    </button>

    <!-- Mobile backdrop -->
    <div
      v-if="sidebarOpen"
      class="lg:hidden fixed inset-0 bg-black/50 z-20"
      @click="sidebarOpen = false"
    ></div>

    <!-- Sidebar -->
    <div
      class="fixed lg:static inset-y-0 left-0 top-[50px] lg:top-auto z-20 lg:z-auto transform transition-transform lg:transform-none"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <AiChatSidebar @select-chat="selectChat" @new-chat="newChat" />
    </div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0 bg-gray-800/30">
      <AiChatIntro v-if="currentView === 'intro'" @select-prompt="handlePrompt" />
      <template v-else>
        <AiChatMessage :messages="messages" />
      </template>
      <AiChatInput @send="handleSend" />
    </div>
  </div>
</template>
