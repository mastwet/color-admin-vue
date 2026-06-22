<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()
const activeTab = ref('general')

const tabs = [
  { key: 'general', icon: 'fa-cog' },
  { key: 'security', icon: 'fa-shield-alt' },
  { key: 'notifications', icon: 'fa-bell' },
  { key: 'appearance', icon: 'fa-palette' }
]

const settings = ref({
  siteName: 'Color Admin',
  siteUrl: 'https://example.com',
  language: 'en',
  timezone: 'UTC',
  currentPassword: '',
  newPassword: '',
  twoFactor: true,
  sessionTimeout: 30,
  emailNotif: true,
  pushNotif: false,
  weeklyReport: true,
  marketingEmails: false,
  theme: 'dark',
  sidebarPosition: 'left',
  fontSize: 'medium',
  animations: true
})

function save() {
  alert('Settings saved!')
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('settings.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('settings.title') }}</h1>

    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Tab Navigation -->
      <div class="lg:w-48 flex-shrink-0">
        <div class="bg-gray-800 rounded-lg p-2 flex lg:flex-col gap-1 overflow-x-auto">
          <button v-for="tab in tabs" :key="tab.key" @click="activeTab = tab.key"
            class="flex items-center gap-2 px-3 py-2 rounded text-sm whitespace-nowrap transition-colors"
            :class="activeTab === tab.key ? 'bg-teal/10 text-teal' : 'text-white/50 hover:text-white hover:bg-white/5'">
            <i :class="['fa', tab.icon, 'w-4 text-center']"></i>
            {{ t('settings.' + tab.key) }}
          </button>
        </div>
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <!-- General -->
        <Panel v-if="activeTab === 'general'" :title="t('settings.general')">
          <div class="space-y-4 max-w-lg">
            <div>
              <label class="block text-sm text-white/60 mb-1">Site Name</label>
              <input v-model="settings.siteName" class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-1">Site URL</label>
              <input v-model="settings.siteUrl" class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-1">Language</label>
              <select v-model="settings.language" class="w-full h-10 px-3 bg-gray-800 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal">
                <option value="en">English</option>
                <option value="zh">中文</option>
              </select>
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-1">Timezone</label>
              <select v-model="settings.timezone" class="w-full h-10 px-3 bg-gray-800 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal">
                <option value="UTC">UTC</option>
                <option value="EST">EST</option>
                <option value="CST">CST</option>
                <option value="PST">PST</option>
              </select>
            </div>
          </div>
        </Panel>

        <!-- Security -->
        <Panel v-if="activeTab === 'security'" :title="t('settings.security')">
          <div class="space-y-4 max-w-lg">
            <div>
              <label class="block text-sm text-white/60 mb-1">Current Password</label>
              <input v-model="settings.currentPassword" type="password" class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-1">New Password</label>
              <input v-model="settings.newPassword" type="password" class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
            </div>
            <hr class="border-white/10" />
            <label class="flex items-center justify-between cursor-pointer">
              <div>
                <div class="text-sm text-white">Two-Factor Authentication</div>
                <div class="text-xs text-white/40">Add an extra layer of security</div>
              </div>
              <button @click="settings.twoFactor = !settings.twoFactor" class="relative w-11 h-6 rounded-full transition-colors" :class="settings.twoFactor ? 'bg-teal' : 'bg-white/20'">
                <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': settings.twoFactor }"></span>
              </button>
            </label>
            <div>
              <label class="block text-sm text-white/60 mb-1">Session Timeout (minutes)</label>
              <input v-model.number="settings.sessionTimeout" type="number" class="w-32 h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal" />
            </div>
          </div>
        </Panel>

        <!-- Notifications -->
        <Panel v-if="activeTab === 'notifications'" :title="t('settings.notifications')">
          <div class="space-y-4 max-w-lg">
            <label class="flex items-center justify-between cursor-pointer">
              <div>
                <div class="text-sm text-white">Email Notifications</div>
                <div class="text-xs text-white/40">Receive notifications via email</div>
              </div>
              <button @click="settings.emailNotif = !settings.emailNotif" class="relative w-11 h-6 rounded-full transition-colors" :class="settings.emailNotif ? 'bg-teal' : 'bg-white/20'">
                <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': settings.emailNotif }"></span>
              </button>
            </label>
            <label class="flex items-center justify-between cursor-pointer">
              <div>
                <div class="text-sm text-white">Push Notifications</div>
                <div class="text-xs text-white/40">Receive push notifications in browser</div>
              </div>
              <button @click="settings.pushNotif = !settings.pushNotif" class="relative w-11 h-6 rounded-full transition-colors" :class="settings.pushNotif ? 'bg-teal' : 'bg-white/20'">
                <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': settings.pushNotif }"></span>
              </button>
            </label>
            <label class="flex items-center justify-between cursor-pointer">
              <div>
                <div class="text-sm text-white">Weekly Report</div>
                <div class="text-xs text-white/40">Receive weekly activity summary</div>
              </div>
              <button @click="settings.weeklyReport = !settings.weeklyReport" class="relative w-11 h-6 rounded-full transition-colors" :class="settings.weeklyReport ? 'bg-teal' : 'bg-white/20'">
                <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': settings.weeklyReport }"></span>
              </button>
            </label>
            <label class="flex items-center justify-between cursor-pointer">
              <div>
                <div class="text-sm text-white">Marketing Emails</div>
                <div class="text-xs text-white/40">Receive product updates and offers</div>
              </div>
              <button @click="settings.marketingEmails = !settings.marketingEmails" class="relative w-11 h-6 rounded-full transition-colors" :class="settings.marketingEmails ? 'bg-teal' : 'bg-white/20'">
                <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': settings.marketingEmails }"></span>
              </button>
            </label>
          </div>
        </Panel>

        <!-- Appearance -->
        <Panel v-if="activeTab === 'appearance'" :title="t('settings.appearance')">
          <div class="space-y-4 max-w-lg">
            <div>
              <label class="block text-sm text-white/60 mb-2">Theme</label>
              <div class="flex gap-3">
                <button v-for="th in ['dark', 'light']" :key="th" @click="settings.theme = th"
                  class="px-4 py-2 rounded-lg text-sm border transition-colors capitalize"
                  :class="settings.theme === th ? 'border-teal bg-teal/10 text-teal' : 'border-white/10 text-white/50 hover:border-white/30'">
                  {{ th }}
                </button>
              </div>
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-2">Sidebar Position</label>
              <div class="flex gap-3">
                <button v-for="pos in ['left', 'right']" :key="pos" @click="settings.sidebarPosition = pos"
                  class="px-4 py-2 rounded-lg text-sm border transition-colors capitalize"
                  :class="settings.sidebarPosition === pos ? 'border-teal bg-teal/10 text-teal' : 'border-white/10 text-white/50 hover:border-white/30'">
                  {{ pos }}
                </button>
              </div>
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-2">Font Size</label>
              <div class="flex gap-3">
                <button v-for="sz in ['small', 'medium', 'large']" :key="sz" @click="settings.fontSize = sz"
                  class="px-4 py-2 rounded-lg text-sm border transition-colors capitalize"
                  :class="settings.fontSize === sz ? 'border-teal bg-teal/10 text-teal' : 'border-white/10 text-white/50 hover:border-white/30'">
                  {{ sz }}
                </button>
              </div>
            </div>
            <label class="flex items-center justify-between cursor-pointer">
              <div>
                <div class="text-sm text-white">Animations</div>
                <div class="text-xs text-white/40">Enable transition animations</div>
              </div>
              <button @click="settings.animations = !settings.animations" class="relative w-11 h-6 rounded-full transition-colors" :class="settings.animations ? 'bg-teal' : 'bg-white/20'">
                <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': settings.animations }"></span>
              </button>
            </label>
          </div>
        </Panel>

        <!-- Save Button -->
        <div class="mt-4">
          <button @click="save" class="px-6 py-2.5 bg-teal text-white text-sm rounded-lg hover:bg-teal/90 transition-colors">
            <i class="fa fa-save mr-1"></i> {{ t('settings.save') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
