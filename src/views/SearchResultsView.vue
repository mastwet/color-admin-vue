<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const searchQuery = ref('admin dashboard')

const results = [
  { title: 'Dashboard v3 - Color Admin', url: '/dashboard', desc: 'The main dashboard page with sales analytics, visitor statistics, and marketing campaign data.', category: 'Page' },
  { title: 'UI Elements - General', url: '/ui-general', desc: 'General UI components including alerts, badges, pagination, progress bars, and labels.', category: 'Page' },
  { title: 'AppSidebar.vue', url: '#', desc: 'Sidebar navigation component with menu items, profile section, and responsive mobile support.', category: 'Component' },
  { title: 'Email Inbox', url: '/email/inbox', desc: 'Three-column mailbox layout with folder navigation, email list, and toolbar actions.', category: 'Page' },
  { title: 'useI18n.js', url: '#', desc: 'Internationalization composable with English and Chinese translation dictionaries.', category: 'Composable' },
  { title: 'Form Elements', url: '/form-elements', desc: 'Form controls showcase including inputs, selects, checkboxes, switches, and input groups.', category: 'Page' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('searchResults.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('searchResults.title') }}</h1>

    <!-- Search Bar -->
    <div class="mb-6">
      <div class="relative max-w-xl">
        <i class="fa fa-search absolute left-4 top-1/2 -translate-y-1/2 text-white/30"></i>
        <input v-model="searchQuery" type="text"
          class="w-full h-12 pl-10 pr-4 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal transition-colors"
          placeholder="Search..." />
      </div>
    </div>

    <!-- Results Count -->
    <div class="text-sm text-white/40 mb-4">{{ results.length }} {{ t('searchResults.results') }}</div>

    <!-- Results List -->
    <div class="space-y-4">
      <div v-for="(result, i) in results" :key="i" class="bg-gray-800 rounded-lg p-5 hover:bg-gray-800/80 transition-colors">
        <div class="flex items-start justify-between gap-4">
          <div class="flex-1 min-w-0">
            <a :href="result.url" class="text-teal hover:text-teal/80 font-medium text-lg">{{ result.title }}</a>
            <div class="text-green-400/60 text-xs mt-0.5">{{ result.url }}</div>
            <p class="text-white/50 text-sm mt-2">{{ result.desc }}</p>
          </div>
          <span class="px-2 py-0.5 text-[10px] rounded bg-white/10 text-white/40 flex-shrink-0">{{ result.category }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
