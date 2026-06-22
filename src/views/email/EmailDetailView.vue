<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../../composables/useI18n'
import EmailSidebar from '../../components/email/EmailSidebar.vue'

const router = useRouter()
const { t } = useI18n()

const activeFolder = ref('inbox')

const email = {
  sender: 'John Smith',
  senderEmail: 'john.smith@example.com',
  to: 'sean.ngu@example.com',
  subject: 'Bootstrap v5.0 is coming soon',
  date: 'Today, 8:30 AM',
  body: `Hi Sean,\n\nI hope this email finds you well. I wanted to reach out to let you know that Bootstrap v5.0 is coming soon and it brings some exciting new features.\n\nKey highlights include:\n- Drop jQuery dependency\n- Improved grid system with new xxl breakpoint\n- CSS custom properties support\n- Improved utilities API\n\nI think this will be a great upgrade for our project. Let me know if you have any questions.\n\nBest Regards,\nJohn.`,
  attachments: [
    { name: 'bootstrap-v5-roadmap.pdf', size: '2.4 MB', type: 'pdf' },
    { name: 'screenshot.png', size: '856 KB', type: 'image' }
  ]
}
</script>

<template>
  <div class="flex flex-col lg:flex-row -m-6 min-h-[calc(100vh-50px)]">
    <EmailSidebar v-model:active-folder="activeFolder" @compose="router.push('/email/compose')" />

    <div class="flex-1 flex flex-col min-w-0">
      <!-- Toolbar -->
      <div class="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-gray-800/50">
        <button @click="router.push('/email/inbox')" class="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded">
          <i class="fa fa-arrow-left text-xs"></i>
        </button>
        <button class="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded">
          <i class="fa fa-reply text-xs"></i>
        </button>
        <button class="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded">
          <i class="fa fa-trash text-xs"></i>
        </button>
        <button class="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded">
          <i class="fa fa-archive text-xs"></i>
        </button>
      </div>

      <!-- Email Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <h2 class="text-xl font-semibold text-white mb-6">{{ email.subject }}</h2>

        <div class="flex items-start gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
            {{ email.sender[0] }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-white font-medium">{{ email.sender }}</span>
              <span class="text-xs text-white/30">&lt;{{ email.senderEmail }}&gt;</span>
            </div>
            <div class="text-xs text-white/40 mt-0.5">
              To: {{ email.to }} &middot; {{ email.date }}
            </div>
          </div>
        </div>

        <hr class="border-white/10 mb-6" />

        <!-- Attachments -->
        <div class="flex flex-wrap gap-3 mb-6">
          <div v-for="att in email.attachments" :key="att.name"
            class="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 cursor-pointer transition-colors">
            <i :class="['fa', att.type === 'pdf' ? 'fa-file-pdf text-red-400' : 'fa-file-image text-blue-400']"></i>
            <div>
              <div class="text-sm text-white">{{ att.name }}</div>
              <div class="text-[10px] text-white/30">{{ att.size }}</div>
            </div>
          </div>
        </div>

        <!-- Body -->
        <div class="text-white/70 text-sm leading-relaxed whitespace-pre-line">{{ email.body }}</div>
      </div>
    </div>
  </div>
</template>
