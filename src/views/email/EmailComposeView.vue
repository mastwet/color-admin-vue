<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../../composables/useI18n'
import EmailSidebar from '../../components/email/EmailSidebar.vue'

const router = useRouter()
const { t } = useI18n()

const activeFolder = ref('drafts')
const toTags = ref(['john.smith@example.com'])
const ccVisible = ref(false)
const bccVisible = ref(false)
const toInput = ref('')
const subject = ref('')
const body = ref('')

function addTag(e) {
  if (e.key === 'Enter' && toInput.value.trim()) {
    toTags.value.push(toInput.value.trim())
    toInput.value = ''
  }
}

function removeTag(idx) {
  toTags.value.splice(idx, 1)
}

function send() {
  router.push('/email/inbox')
}
</script>

<template>
  <div class="flex flex-col lg:flex-row -m-6 min-h-[calc(100vh-50px)]">
    <EmailSidebar v-model:active-folder="activeFolder" @compose="router.push('/email/compose')" />

    <div class="flex-1 flex flex-col min-w-0">
      <!-- Toolbar -->
      <div class="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-gray-800/50">
        <button @click="send()" class="px-3 py-1.5 bg-teal text-white text-sm rounded hover:bg-teal/90 transition-colors">
          <i class="fa fa-paper-plane mr-1"></i> {{ t('email.compose.send') }}
        </button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20 transition-colors">
          <i class="fa fa-paperclip mr-1"></i> {{ t('email.compose.attach') }}
        </button>
        <button @click="router.push('/email/inbox')" class="ml-auto px-3 py-1.5 text-white/40 hover:text-white text-sm">
          <i class="fa fa-times mr-1"></i> {{ t('email.compose.discard') }}
        </button>
      </div>

      <!-- Compose Form -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- To -->
        <div class="flex items-start gap-2 mb-4">
          <label class="text-sm text-white/40 pt-2 w-12 flex-shrink-0">{{ t('email.compose.to') }}</label>
          <div class="flex-1 flex flex-wrap items-center gap-1 bg-white/5 border border-white/10 rounded px-3 py-2 min-h-[42px] focus-within:border-teal transition-colors">
            <span v-for="(tag, i) in toTags" :key="i"
              class="flex items-center gap-1 px-2 py-0.5 bg-teal/20 text-teal text-xs rounded">
              {{ tag }}
              <button @click="removeTag(i)" class="hover:text-white"><i class="fa fa-times text-[10px]"></i></button>
            </span>
            <input v-model="toInput" @keydown="addTag" type="text" placeholder="Enter email..."
              class="flex-1 min-w-[120px] bg-transparent text-white text-sm outline-none placeholder-white/30" />
          </div>
          <div class="flex gap-1 pt-2">
            <button @click="ccVisible = !ccVisible" class="text-xs text-white/40 hover:text-white px-1">{{ t('email.compose.cc') }}</button>
            <button @click="bccVisible = !bccVisible" class="text-xs text-white/40 hover:text-white px-1">{{ t('email.compose.bcc') }}</button>
          </div>
        </div>

        <!-- CC -->
        <div v-if="ccVisible" class="flex items-center gap-2 mb-4">
          <label class="text-sm text-white/40 w-12 flex-shrink-0">{{ t('email.compose.cc') }}</label>
          <input type="text" class="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm outline-none focus:border-teal placeholder-white/30" placeholder="Cc recipients..." />
        </div>

        <!-- BCC -->
        <div v-if="bccVisible" class="flex items-center gap-2 mb-4">
          <label class="text-sm text-white/40 w-12 flex-shrink-0">{{ t('email.compose.bcc') }}</label>
          <input type="text" class="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm outline-none focus:border-teal placeholder-white/30" placeholder="Bcc recipients..." />
        </div>

        <!-- Subject -->
        <div class="flex items-center gap-2 mb-6">
          <label class="text-sm text-white/40 w-12 flex-shrink-0">{{ t('email.compose.subject') }}</label>
          <input v-model="subject" type="text" class="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm outline-none focus:border-teal placeholder-white/30" placeholder="Subject..." />
        </div>

        <hr class="border-white/10 mb-6" />

        <!-- Body -->
        <textarea v-model="body" rows="16" class="w-full bg-transparent text-white/70 text-sm outline-none resize-none leading-relaxed placeholder-white/20"
          placeholder="Write your message..."></textarea>
      </div>
    </div>
  </div>
</template>
