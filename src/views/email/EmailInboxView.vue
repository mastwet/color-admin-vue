<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../../composables/useI18n'
import EmailSidebar from '../../components/email/EmailSidebar.vue'
import EmailListItem from '../../components/email/EmailListItem.vue'

const router = useRouter()
const { t } = useI18n()

const activeFolder = ref('inbox')
const selectedEmails = ref([])

const emails = ref([
  { id: 1, sender: 'John Smith', subject: 'Bootstrap v5.0 is coming soon', preview: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sodales eros non nisl fermentum...', time: '8:30 AM', unread: true },
  { id: 2, sender: 'Olivia', subject: 'Meeting Schedule Update', preview: 'Hi team, please find the updated meeting schedule for next week attached...', time: '9:15 AM', unread: true },
  { id: 3, sender: 'GitHub', subject: 'New pull request #42', preview: 'A new pull request has been opened on your repository color-admin...', time: '10:00 AM', unread: false },
  { id: 4, sender: 'Apple', subject: 'Your receipt from Apple', preview: 'Thank you for your purchase. Here is your receipt for the following items...', time: 'Yesterday', unread: false },
  { id: 5, sender: 'Sean Ngu', subject: 'Project update', preview: 'Hey, just wanted to give you a quick update on the project status. We are on track...', time: 'Yesterday', unread: false },
  { id: 6, sender: 'Facebook', subject: 'You have new notifications', preview: 'You have 3 new notifications and 2 friend requests waiting for you...', time: '2 days ago', unread: false },
  { id: 7, sender: 'Twitter', subject: 'New login from unknown device', preview: 'We noticed a new login to your account from a device we did not recognize...', time: '3 days ago', unread: false },
  { id: 8, sender: 'Google', subject: 'Security alert', preview: 'We blocked a sign-in attempt to your Google Account from a new device...', time: '3 days ago', unread: false }
])

const allSelected = computed(() => selectedEmails.value.length === emails.value.length)

function toggleSelect(id) {
  const idx = selectedEmails.value.indexOf(id)
  if (idx >= 0) selectedEmails.value.splice(idx, 1)
  else selectedEmails.value.push(id)
}

function toggleAll() {
  if (allSelected.value) selectedEmails.value = []
  else selectedEmails.value = emails.value.map(e => e.id)
}

function goCompose() {
  router.push('/email/compose')
}
</script>

<template>
  <div class="flex flex-col lg:flex-row -m-6 min-h-[calc(100vh-50px)]">
    <EmailSidebar v-model:active-folder="activeFolder" @compose="goCompose" />

    <div class="flex-1 flex flex-col min-w-0">
      <!-- Toolbar -->
      <div class="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-gray-800/50">
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" :checked="allSelected" @change="toggleAll"
            class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal focus:ring-teal" />
          <span class="text-xs text-white/40">{{ t('email.inbox.selectAll') }}</span>
        </label>
        <button class="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded" :title="t('email.inbox.refresh')">
          <i class="fa fa-sync-alt text-xs"></i>
        </button>
        <template v-if="selectedEmails.length > 0">
          <button class="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded">
            <i class="fa fa-trash text-xs"></i>
          </button>
          <button class="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded">
            <i class="fa fa-archive text-xs"></i>
          </button>
        </template>
        <div class="ml-auto text-xs text-white/30">{{ emails.length }} messages</div>
      </div>

      <!-- Email List -->
      <div class="flex-1 overflow-y-auto">
        <EmailListItem v-for="email in emails" :key="email.id" :email="email"
          :selected="selectedEmails.includes(email.id)"
          @toggle-select="toggleSelect(email.id)" />
      </div>
    </div>
  </div>
</template>
