<script setup>
defineProps({
  messages: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <div class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
    <div
      v-for="msg in messages"
      :key="msg.id"
      class="flex gap-3"
      :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
    >
      <!-- AI Avatar -->
      <div v-if="msg.role === 'assistant'" class="flex-shrink-0">
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-teal to-blue-500 flex items-center justify-center">
          <i class="fa fa-robot text-sm text-white"></i>
        </div>
      </div>

      <!-- Message Bubble -->
      <div
        class="max-w-[80%] sm:max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed"
        :class="msg.role === 'user'
          ? 'bg-teal text-white rounded-br-md'
          : 'bg-white/5 text-white/80 rounded-bl-md border border-white/5'"
      >
        {{ msg.content }}
      </div>

      <!-- User Avatar -->
      <div v-if="msg.role === 'user'" class="flex-shrink-0">
        <img src="/img/user/user-13.svg" class="w-8 h-8 rounded-full object-cover" />
      </div>
    </div>
  </div>
</template>
