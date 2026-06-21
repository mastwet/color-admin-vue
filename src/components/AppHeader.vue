<script setup>
import { ref } from 'vue'

const emit = defineEmits(['toggle-sidebar-mobile'])
const showNotifications = ref(false)
const showUserMenu = ref(false)
const searchQuery = ref('')

const notifications = [
  { icon: 'fa-bug', bg: 'bg-gray-500', title: 'Server Error Reports', time: '3 minutes ago', alert: true },
  { avatar: '/img/user/user-1.jpg', messenger: true, title: 'John Smith', desc: 'Quisque pulvinar tellus sit amet sem scelerisque tincidunt.', time: '25 minutes ago' },
  { avatar: '/img/user/user-2.jpg', messenger: true, title: 'Olivia', desc: 'Quisque pulvinar tellus sit amet sem scelerisque tincidunt.', time: '35 minutes ago' },
  { icon: 'fa-plus', bg: 'bg-gray-500', title: 'New User Registered', time: '1 hour ago' },
  { icon: 'fa-envelope', bg: 'bg-gray-500', title: 'New Email From John', time: '2 hours ago', iconOverlay: 'fab fa-google' }
]
</script>

<template>
  <header class="fixed top-0 left-0 right-0 h-[50px] bg-[#272b30] z-50 flex items-center border-b border-white/5">
    <div class="flex items-center w-[250px] px-4 h-full">
      <a href="/" class="flex items-center gap-1 text-white no-underline">
        <span class="w-6 h-6 bg-teal rounded"></span>
        <span class="text-xl font-semibold">Color</span>
        <span class="text-xl font-normal ml-0.5">Admin</span>
      </a>
      <button
        class="ml-auto lg:hidden text-white/60 hover:text-white"
        @click="emit('toggle-sidebar-mobile')"
      >
        <span class="block w-5 h-0.5 bg-current mb-1"></span>
        <span class="block w-5 h-0.5 bg-current mb-1"></span>
        <span class="block w-5 h-0.5 bg-current"></span>
      </button>
    </div>

    <div class="flex items-center gap-2 px-4 flex-1">
      <div class="relative hidden md:block">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Enter keyword"
          class="bg-white/5 border border-white/10 rounded px-3 py-1.5 text-sm text-white placeholder-white/40 w-48 focus:outline-none focus:border-teal"
        />
        <button class="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
          <i class="fa fa-search text-sm"></i>
        </button>
      </div>

      <div class="relative ml-auto">
        <button
          class="relative text-white/60 hover:text-white px-2 py-1"
          @click="showNotifications = !showNotifications"
        >
          <i class="fa fa-bell text-lg"></i>
          <span class="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">5</span>
        </button>
        <div
          v-if="showNotifications"
          class="absolute right-0 top-full mt-1 w-80 bg-[#272b30] rounded shadow-xl border border-white/10 z-50"
        >
          <div class="px-4 py-2 border-b border-white/10 text-xs text-white/60 font-semibold">
            NOTIFICATIONS (5)
          </div>
          <div v-for="(n, i) in notifications" :key="i" class="flex gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer border-b border-white/5">
            <div class="relative flex-shrink-0">
              <img v-if="n.avatar" :src="n.avatar" class="w-9 h-9 rounded object-cover" />
              <div v-else :class="n.bg" class="w-9 h-9 rounded flex items-center justify-center">
                <i :class="['fa', n.icon, 'text-white']"></i>
              </div>
              <i v-if="n.iconOverlay" :class="[n.iconOverlay, 'absolute -bottom-1 -right-1 text-xs text-yellow-400 bg-[#272b30] rounded-full']"></i>
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-medium text-white flex items-center gap-1">
                {{ n.title }}
                <i v-if="n.alert" class="fa fa-exclamation-circle text-red-500 text-xs"></i>
              </div>
              <p v-if="n.desc" class="text-xs text-white/50 mt-0.5 truncate">{{ n.desc }}</p>
              <div class="text-[10px] text-white/40 mt-0.5">{{ n.time }}</div>
            </div>
          </div>
          <div class="text-center py-2 border-t border-white/10">
            <a href="#" class="text-teal text-xs hover:underline">View more</a>
          </div>
        </div>
      </div>

      <div class="relative">
        <button
          class="flex items-center gap-2 text-white px-2 py-1"
          @click="showUserMenu = !showUserMenu"
        >
          <img src="/img/user/user-13.jpg" alt="" class="w-8 h-8 rounded object-cover" />
          <span class="hidden md:inline text-sm font-bold">Adam Schwartz</span>
          <i class="fa fa-caret-down text-xs text-white/40"></i>
        </button>
        <div
          v-if="showUserMenu"
          class="absolute right-0 top-full mt-1 w-48 bg-[#272b30] rounded shadow-xl border border-white/10 z-50"
        >
          <a href="#" class="block px-4 py-2 text-sm text-white/80 hover:bg-white/5">Edit Profile</a>
          <a href="#" class="flex items-center justify-between px-4 py-2 text-sm text-white/80 hover:bg-white/5">
            Inbox
            <span class="bg-red-500 text-white text-[10px] px-1.5 rounded-full">2</span>
          </a>
          <a href="#" class="block px-4 py-2 text-sm text-white/80 hover:bg-white/5">Calendar</a>
          <a href="#" class="block px-4 py-2 text-sm text-white/80 hover:bg-white/5">Settings</a>
          <div class="border-t border-white/10"></div>
          <a href="#" class="block px-4 py-2 text-sm text-white/80 hover:bg-white/5">Log Out</a>
        </div>
      </div>
    </div>
  </header>
</template>
