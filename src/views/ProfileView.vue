<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const activeTab = ref('posts')

const tabs = [
  { key: 'posts', icon: 'fa-th-list' },
  { key: 'about', icon: 'fa-user' },
  { key: 'photos', icon: 'fa-image' },
  { key: 'videos', icon: 'fa-video' },
  { key: 'friends', icon: 'fa-users' }
]

const posts = [
  {
    id: 1,
    text: 'Working on the new Color Admin dashboard. Making great progress with Vue 3 and Tailwind CSS!',
    time: '2 hours ago',
    likes: 24,
    comments: 8,
    images: ['/img/gallery/gallery-1.svg', '/img/gallery/gallery-2.svg']
  },
  {
    id: 2,
    text: 'Just finished the new component library. Check out these screenshots of the updated design system.',
    time: 'Yesterday',
    likes: 42,
    comments: 12,
    images: []
  },
  {
    id: 3,
    text: 'Team meeting was productive today. We discussed the roadmap for Q3 and planned some exciting features.',
    time: '2 days ago',
    likes: 18,
    comments: 5,
    images: ['/img/gallery/gallery-3.svg']
  }
]

const friends = [
  { name: 'John Smith', mutual: 12, avatar: 'J' },
  { name: 'Olivia', mutual: 8, avatar: 'O' },
  { name: 'Alex Johnson', mutual: 5, avatar: 'A' },
  { name: 'Maria Garcia', mutual: 3, avatar: 'M' },
  { name: 'David Lee', mutual: 15, avatar: 'D' },
  { name: 'Sarah Wilson', mutual: 7, avatar: 'S' }
]

const photos = [
  '/img/gallery/gallery-1.svg',
  '/img/gallery/gallery-2.svg',
  '/img/gallery/gallery-3.svg',
  '/img/gallery/gallery-4.svg',
  '/img/gallery/gallery-5.svg',
  '/img/gallery/gallery-6.svg'
]
</script>

<template>
  <div class="-m-6">
    <!-- Profile Header -->
    <div class="relative">
      <!-- Cover -->
      <div class="h-48 sm:h-64 bg-gradient-to-r from-teal/40 to-blue-500/40 relative overflow-hidden">
        <div class="absolute inset-0 bg-cover bg-center opacity-30" style="background-image: url('/img/login-bg.svg')"></div>
      </div>

      <!-- Profile Info -->
      <div class="max-w-4xl mx-auto px-6 -mt-16 relative z-10">
        <div class="flex flex-col sm:flex-row items-start sm:items-end gap-4 mb-6">
          <img src="/img/user/user-13.svg" class="w-32 h-32 rounded-lg border-4 border-[#1a1d23] object-cover shadow-lg" />
          <div class="flex-1">
            <h2 class="text-2xl font-bold text-white">Sean Ngu</h2>
            <p class="text-white/50 text-sm">UXUI + Frontend Developer</p>
          </div>
          <button class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90 transition-colors">
            <i class="fa fa-pencil-alt mr-1"></i> {{ t('profile.editProfile') }}
          </button>
        </div>

        <!-- Tabs -->
        <div class="flex gap-1 border-b border-white/10 overflow-x-auto">
          <button v-for="tab in tabs" :key="tab.key" @click="activeTab = tab.key"
            class="flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap"
            :class="activeTab === tab.key ? 'text-teal border-teal' : 'text-white/50 border-transparent hover:text-white/80'">
            <i :class="['fa', tab.icon, 'text-xs']"></i>
            {{ t('profile.' + tab.key) }}
          </button>
        </div>
      </div>
    </div>

    <!-- Tab Content -->
    <div class="max-w-4xl mx-auto px-6 py-6">
      <!-- Posts Tab -->
      <div v-if="activeTab === 'posts'" class="space-y-6">
        <div v-for="post in posts" :key="post.id" class="bg-gray-800 rounded-lg overflow-hidden">
          <div class="p-4">
            <div class="flex items-center gap-3 mb-3">
              <img src="/img/user/user-13.svg" class="w-10 h-10 rounded-full object-cover" />
              <div>
                <div class="text-sm text-white font-medium">Sean Ngu</div>
                <div class="text-xs text-white/40">{{ post.time }}</div>
              </div>
              <button class="ml-auto p-1 text-white/30 hover:text-white">
                <i class="fa fa-ellipsis-h"></i>
              </button>
            </div>
            <p class="text-white/70 text-sm mb-4">{{ post.text }}</p>

            <!-- Images -->
            <div v-if="post.images.length" class="grid gap-2 mb-4" :class="post.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'">
              <div v-for="(img, i) in post.images" :key="i" class="bg-white/5 rounded-lg h-48 flex items-center justify-center">
                <i class="fa fa-image text-3xl text-white/20"></i>
              </div>
            </div>

            <!-- Stats -->
            <div class="flex items-center gap-4 text-xs text-white/40 mb-3">
              <span><i class="fa fa-heart mr-1"></i> {{ post.likes }}</span>
              <span><i class="fa fa-comment mr-1"></i> {{ post.comments }} comments</span>
            </div>

            <!-- Actions -->
            <div class="flex border-t border-white/10 pt-2">
              <button class="flex-1 flex items-center justify-center gap-2 py-1.5 text-sm text-white/50 hover:text-red-400 transition-colors">
                <i class="fa fa-heart text-xs"></i> Like
              </button>
              <button class="flex-1 flex items-center justify-center gap-2 py-1.5 text-sm text-white/50 hover:text-blue-400 transition-colors">
                <i class="fa fa-comment text-xs"></i> Comment
              </button>
              <button class="flex-1 flex items-center justify-center gap-2 py-1.5 text-sm text-white/50 hover:text-green-400 transition-colors">
                <i class="fa fa-share text-xs"></i> Share
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- About Tab -->
      <div v-if="activeTab === 'about'" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-gray-800 rounded-lg p-6">
          <h3 class="text-white font-medium mb-4">Basic Info</h3>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-white/40">Name</span><span class="text-white">Sean Ngu</span></div>
            <div class="flex justify-between"><span class="text-white/40">Email</span><span class="text-white">sean@example.com</span></div>
            <div class="flex justify-between"><span class="text-white/40">Phone</span><span class="text-white">+1 234 567 890</span></div>
            <div class="flex justify-between"><span class="text-white/40">Location</span><span class="text-white">San Francisco, CA</span></div>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg p-6">
          <h3 class="text-white font-medium mb-4">Work</h3>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-white/40">Company</span><span class="text-white">Color Admin Inc.</span></div>
            <div class="flex justify-between"><span class="text-white/40">Position</span><span class="text-white">Frontend Developer</span></div>
            <div class="flex justify-between"><span class="text-white/40">Experience</span><span class="text-white">5+ years</span></div>
            <div class="flex justify-between"><span class="text-white/40">Skills</span><span class="text-white">Vue, React, CSS</span></div>
          </div>
        </div>
      </div>

      <!-- Photos Tab -->
      <div v-if="activeTab === 'photos'" class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div v-for="(photo, i) in photos" :key="i"
          class="bg-white/5 rounded-lg aspect-square flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors">
          <i class="fa fa-image text-4xl text-white/20"></i>
        </div>
      </div>

      <!-- Videos Tab -->
      <div v-if="activeTab === 'videos'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="i in 4" :key="i" class="bg-white/5 rounded-lg aspect-video flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors">
          <i class="fa fa-play-circle text-4xl text-white/30"></i>
        </div>
      </div>

      <!-- Friends Tab -->
      <div v-if="activeTab === 'friends'" class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div v-for="friend in friends" :key="friend.name" class="bg-gray-800 rounded-lg p-4 text-center">
          <div class="w-16 h-16 rounded-full bg-teal/20 flex items-center justify-center text-teal text-xl font-bold mx-auto mb-3">
            {{ friend.avatar }}
          </div>
          <div class="text-sm text-white font-medium">{{ friend.name }}</div>
          <div class="text-xs text-white/40">{{ friend.mutual }} mutual friends</div>
          <button class="mt-3 px-3 py-1 text-xs bg-white/10 text-white/60 rounded hover:bg-white/20 transition-colors">
            <i class="fa fa-user-plus mr-1"></i> Add Friend
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
