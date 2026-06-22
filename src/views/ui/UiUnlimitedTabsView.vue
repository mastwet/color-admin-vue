<template>
  <div class="min-h-screen bg-[#1a1d23] p-6">
    <div class="mb-6">
      <nav class="flex" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2 text-sm text-gray-400">
          <li>
            <router-link to="/" class="hover:text-white transition-colors">Home</router-link>
          </li>
          <li><span class="mx-2">/</span></li>
          <li>
            <span class="text-gray-500">UI Elements</span>
          </li>
          <li><span class="mx-2">/</span></li>
          <li class="text-white font-medium">Unlimited Nav Tabs</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Unlimited Nav Tabs</h1>
      <p class="text-gray-400 mt-1">Scrollable tab navigation for handling many tab items.</p>
    </div>

    <div class="space-y-6">
      <!-- Scrollable Tabs -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Scrollable Tabs</h2>
        <div class="border-b border-gray-700 mb-4">
          <div class="flex overflow-x-auto scrollbar-hide space-x-6 pb-px">
            <button
              v-for="(tab, index) in scrollableTabs"
              :key="index"
              @click="activeScrollTab = index"
              :class="[
                'flex items-center space-x-2 pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex-shrink-0',
                activeScrollTab === index
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              ]"
            >
              <svg v-if="tab.icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="tab.icon" />
              </svg>
              <span>{{ tab.title }}</span>
            </button>
          </div>
        </div>
        <div class="text-gray-300">
          <p>{{ scrollableTabs[activeScrollTab].content }}</p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="scrollableTabsCode" language="html" />
        </div>
      </div>

      <!-- Tabs with Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Tabs with Icons</h2>
        <div class="flex overflow-x-auto scrollbar-hide space-x-2 mb-4">
          <button
            v-for="(tab, index) in iconTabs"
            :key="index"
            @click="activeIconTab = index"
            :class="[
              'flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap flex-shrink-0',
              activeIconTab === index
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-400 hover:text-white hover:bg-gray-600'
            ]"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="tab.icon" />
            </svg>
            <span>{{ tab.title }}</span>
          </button>
        </div>
        <div class="text-gray-300">
          <p>{{ iconTabs[activeIconTab].content }}</p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconTabsCode" language="html" />
        </div>
      </div>

      <!-- Tabs with Dropdown -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Tabs with Dropdown</h2>
        <div class="border-b border-gray-700 mb-4">
          <div class="flex overflow-x-auto scrollbar-hide space-x-6 pb-px">
            <button
              v-for="(tab, index) in dropdownTabs"
              :key="index"
              @click="activeDropdownTab = index"
              :class="[
                'pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex-shrink-0',
                activeDropdownTab === index
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              ]"
            >
              {{ tab.title }}
            </button>
            <div class="relative flex-shrink-0">
              <button
                @click="showDropdown = !showDropdown"
                class="pb-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white transition-colors flex items-center space-x-1"
              >
                <span>More</span>
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <transition
                enter-active-class="transition ease-out duration-100"
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition ease-in duration-75"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-95"
              >
                <div
                  v-show="showDropdown"
                  class="absolute right-0 top-full mt-1 w-48 bg-gray-700 rounded-lg shadow-xl z-10 py-1"
                >
                  <button
                    v-for="(item, index) in dropdownItems"
                    :key="index"
                    @click="selectDropdownItem(index)"
                    class="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 hover:text-white transition-colors"
                  >
                    {{ item.title }}
                  </button>
                </div>
              </transition>
            </div>
          </div>
        </div>
        <div class="text-gray-300">
          <p>{{ dropdownTabs[activeDropdownTab].content }}</p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="dropdownTabsCode" language="html" />
        </div>
      </div>

      <!-- Many Tabs Scrollable -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Many Tabs (Scrollable)</h2>
        <div class="border-b border-gray-700 mb-4">
          <div class="flex overflow-x-auto scrollbar-hide space-x-6 pb-px">
            <button
              v-for="(tab, index) in manyTabs"
              :key="index"
              @click="activeManyTab = index"
              :class="[
                'pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex-shrink-0',
                activeManyTab === index
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              ]"
            >
              {{ tab.title }}
            </button>
          </div>
        </div>
        <div class="text-gray-300">
          <p>{{ manyTabs[activeManyTab].content }}</p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="manyTabsCode" language="html" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

const activeScrollTab = ref(0)
const activeIconTab = ref(0)
const activeDropdownTab = ref(0)
const activeManyTab = ref(0)
const showDropdown = ref(false)

const scrollableTabs = [
  { title: 'Home', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', content: 'Welcome to the dashboard home page. This is the main overview of your admin panel.' },
  { title: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', content: 'Manage your profile settings and personal information here.' },
  { title: 'Messages', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', content: 'View and manage your messages and notifications.' },
  { title: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z', content: 'Configure your application settings and preferences.' },
  { title: 'Analytics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', content: 'View your analytics and performance metrics.' },
  { title: 'Reports', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', content: 'Generate and view detailed reports.' }
]

const iconTabs = [
  { title: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', content: 'Main dashboard overview with key metrics and widgets.' },
  { title: 'Users', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', content: 'Manage user accounts, roles, and permissions.' },
  { title: 'Products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', content: 'View and manage your product catalog.' },
  { title: 'Orders', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z', content: 'Track and manage customer orders.' },
  { title: 'Calendar', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', content: 'View and manage your schedule and events.' },
  { title: 'Chat', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', content: 'Real-time messaging and communication.' }
]

const dropdownTabs = [
  { title: 'Overview', content: 'General overview of the system status and health.' },
  { title: 'Activity', content: 'Recent activity log and user actions.' },
  { title: 'Security', content: 'Security settings and audit logs.' },
  { title: 'Integrations', content: 'Manage third-party integrations and API connections.' }
]

const dropdownItems = [
  { title: 'Billing' },
  { title: 'Team Members' },
  { title: 'Notifications' },
  { title: 'API Keys' },
  { title: 'Webhooks' },
  { title: 'Logs' }
]

const manyTabs = Array.from({ length: 20 }, (_, i) => ({
  title: `Tab ${i + 1}`,
  content: `Content for tab ${i + 1}. This demonstrates unlimited scrollable tabs with overflow-x-auto.`
}))

const selectDropdownItem = (index: number) => {
  showDropdown.value = false
}

const scrollableTabsCode = `<div class="border-b border-gray-700 mb-4">
  <div class="flex overflow-x-auto scrollbar-hide space-x-6 pb-px">
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      @click="activeTab = index"
      :class="[
        'flex items-center space-x-2 pb-3 text-sm font-medium border-b-2 whitespace-nowrap flex-shrink-0',
        activeTab === index
          ? 'border-blue-500 text-blue-400'
          : 'border-transparent text-gray-400 hover:text-white'
      ]"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="tab.icon" />
      </svg>
      <span>{{ tab.title }}</span>
    </button>
  </div>
</div>`

const iconTabsCode = `<div class="flex overflow-x-auto scrollbar-hide space-x-2 mb-4">
  <button
    v-for="(tab, index) in tabs"
    :key="index"
    @click="activeTab = index"
    :class="[
      'flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap flex-shrink-0',
      activeTab === index
        ? 'bg-blue-600 text-white'
        : 'bg-gray-700 text-gray-400 hover:text-white'
    ]"
  >
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="tab.icon" />
    </svg>
    <span>{{ tab.title }}</span>
  </button>
</div>`

const dropdownTabsCode = `<div class="border-b border-gray-700 mb-4">
  <div class="flex overflow-x-auto scrollbar-hide space-x-6 pb-px">
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      @click="activeTab = index"
      :class="[
        'pb-3 text-sm font-medium border-b-2 whitespace-nowrap flex-shrink-0',
        activeTab === index
          ? 'border-blue-500 text-blue-400'
          : 'border-transparent text-gray-400 hover:text-white'
      ]"
    >
      {{ tab.title }}
    </button>
    <div class="relative flex-shrink-0">
      <button @click="showDropdown = !showDropdown"
        class="pb-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white flex items-center space-x-1">
        <span>More</span>
        <svg class="w-3 h-3"><path d="M19 9l-7 7-7-7" /></svg>
      </button>
      <div v-show="showDropdown" class="absolute right-0 top-full mt-1 w-48 bg-gray-700 rounded-lg shadow-xl z-10 py-1">
        <button v-for="item in items" class="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-600">
          {{ item.title }}
        </button>
      </div>
    </div>
  </div>
</div>`

const manyTabsCode = `<!-- overflow-x-auto enables horizontal scrolling -->
<div class="flex overflow-x-auto scrollbar-hide space-x-6 pb-px">
  <button
    v-for="(tab, index) in tabs"
    :key="index"
    @click="activeTab = index"
    :class="[
      'pb-3 text-sm font-medium border-b-2 whitespace-nowrap flex-shrink-0',
      activeTab === index
        ? 'border-blue-500 text-blue-400'
        : 'border-transparent text-gray-400 hover:text-white'
    ]"
  >
    {{ tab.title }}
  </button>
</div>`
</script>
