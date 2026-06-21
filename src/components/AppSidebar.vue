<script setup>
import { ref } from 'vue'

const props = defineProps({
  minified: Boolean,
  mobileOpen: Boolean
})
const emit = defineEmits(['toggle-minify', 'close-mobile'])

const showProfile = ref(false)
const openMenus = ref(['Dashboard'])

const menuItems = [
  { label: 'Dashboard', icon: 'fa-sitemap', sub: [
    { label: 'Dashboard v1' },
    { label: 'Dashboard v2' },
    { label: 'Dashboard v3', active: true }
  ]},
  { label: 'AI Studio', icon: 'fa-microchip', badge: 'NEW', sub: [
    { label: 'AI Chat' },
    { label: 'AI Image Generator' }
  ]},
  { label: 'Email', icon: 'fa-hdd', count: 10, sub: [
    { label: 'Inbox' },
    { label: 'Compose' },
    { label: 'Detail' }
  ]},
  { label: 'Widgets', icon: 'fab fa-simplybuilt', badge: 'NEW' },
  { label: 'UI Elements', icon: 'fa-gem', badge: 'NEW', sub: [
    { label: 'General' }, { label: 'Typography' }, { label: 'Tabs & Accordions' },
    { label: 'Unlimited Nav Tabs' }, { label: 'Modal & Notification' },
    { label: 'Widget Boxes' }, { label: 'Media Object' }, { label: 'Buttons' },
    { label: 'FontAwesome' }, { label: 'Bootstrap Icons' }, { label: 'Duotone Icons' },
    { label: 'Simple Line Icons' }, { label: 'Ionicons' }, { label: 'Tree View' },
    { label: 'Language Bar & Icon' }, { label: 'Social Buttons' },
    { label: 'Intro JS' }, { label: 'Offcanvas & Toasts' }
  ]},
  { label: 'Form Stuff', icon: 'fa-list-ol', badge: 'NEW', sub: [
    { label: 'Form Elements' }, { label: 'Form Plugins' },
    { label: 'Form Slider + Switcher' }, { label: 'Form Validation' },
    { label: 'Wizards' }, { label: 'WYSIWYG' }, { label: 'X-Editable' },
    { label: 'Multiple File Upload' }, { label: 'Summernote' }, { label: 'Dropzone' }
  ]},
  { label: 'Tables', icon: 'fa-table', sub: [
    { label: 'Basic Tables' },
    { label: 'Managed Tables', sub: [
      { label: 'Default' }, { label: 'Buttons' }, { label: 'ColReorder' },
      { label: 'Fixed Column' }, { label: 'Fixed Header' }, { label: 'KeyTable' },
      { label: 'Responsive' }, { label: 'RowReorder' }, { label: 'Scroller' },
      { label: 'Select' }, { label: 'Extension Combination' }
    ]}
  ]},
  { label: 'POS System', icon: 'fa-cash-register', badge: 'NEW', sub: [
    { label: 'Customer Order' }, { label: 'Kitchen Order' },
    { label: 'Counter Checkout' }, { label: 'Table Booking' }, { label: 'Menu Stock' }
  ]},
  { label: 'Chart', icon: 'fa-chart-pie', sub: [
    { label: 'Flot Chart' }, { label: 'Chart JS' }, { label: 'd3 Chart' }, { label: 'Apex Chart' }
  ]},
  { label: 'Calendar', icon: 'fa-calendar' },
  { label: 'Map', icon: 'fa-map', sub: [
    { label: 'Vector Map' }, { label: 'Google Map' }
  ]},
  { label: 'Gallery', icon: 'fa-image', sub: [
    { label: 'Gallery v1' }, { label: 'Gallery v2' }
  ]},
  { label: 'Page Options', icon: 'fa-cogs', badge: 'NEW', sub: [
    { label: 'Blank Page' }, { label: 'Page with Footer' },
    { label: 'Page with Fixed Footer' }, { label: 'Page without Sidebar' },
    { label: 'Page with Right Sidebar' }, { label: 'Page with Minified Sidebar' },
    { label: 'Page with Two Sidebar' }, { label: 'Full Height Content' },
    { label: 'Page with Wide Sidebar' }, { label: 'Page with Light Sidebar' },
    { label: 'Page with Mega Menu' }, { label: 'Page with Top Menu' },
    { label: 'Page with Boxed Layout' }, { label: 'Page with Mixed Menu' },
    { label: 'Boxed Layout with Mixed Menu' }, { label: 'Page with Transparent Sidebar' },
    { label: 'Page with Search Sidebar' }, { label: 'Page with Hover Sidebar' }
  ]},
  { label: 'Extra', icon: 'fa-gift', badge: 'NEW', sub: [
    { label: 'Timeline' }, { label: 'Coming Soon Page' }, { label: 'Search Results' },
    { label: 'Invoice' }, { label: '404 Error Page' }, { label: 'Profile Page' },
    { label: 'Scrum Board' }, { label: 'File Manager' }, { label: 'Pricing Page' },
    { label: 'Messenger Page' }, { label: 'Settings Page' }
  ]},
  { label: 'Login & Register', icon: 'fa-key', sub: [
    { label: 'Login' }, { label: 'Login v2' }, { label: 'Login v3' }, { label: 'Register v3' }
  ]},
  { label: 'Helper', icon: 'fa-medkit', sub: [
    { label: 'Predefined CSS Classes' }
  ]}
]

function toggleMenu(label) {
  const idx = openMenus.value.indexOf(label)
  if (idx >= 0) openMenus.value.splice(idx, 1)
  else openMenus.value.push(label)
}

function isOpen(label) {
  return openMenus.value.includes(label)
}
</script>

<template>
  <div v-if="mobileOpen" class="fixed inset-0 bg-black/50 z-40 lg:hidden" @click="emit('close-mobile')" />

  <aside
    class="fixed top-[50px] left-0 bottom-0 bg-[#1a1d23] z-40 transition-all duration-300 flex flex-col border-r border-white/5"
    :class="[
      minified ? 'w-[50px]' : 'w-[250px]',
      mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
    ]"
  >
    <div v-if="!minified" class="p-4 border-b border-white/5">
      <button class="flex items-center gap-3 w-full text-left" @click="showProfile = !showProfile">
        <div class="relative">
          <div class="w-full h-16 rounded bg-gradient-to-r from-teal/30 to-teal/10 absolute inset-0 -top-4"></div>
          <img src="/img/user/user-13.jpg" class="w-10 h-10 rounded object-cover relative z-10" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium text-white flex items-center">
            <span class="truncate">Sean Ngu</span>
            <i class="fa fa-caret-down ml-auto text-white/40 text-xs transition-transform" :class="{ 'rotate-180': showProfile }"></i>
          </div>
          <div class="text-[11px] text-white/40">Frontend developer</div>
        </div>
      </button>
      <div v-if="showProfile" class="mt-3 space-y-1">
        <a href="#" class="flex items-center gap-2 px-2 py-1.5 text-sm text-white/60 hover:text-white rounded hover:bg-white/5">
          <i class="fa fa-cog w-4 text-center"></i> Settings
        </a>
        <a href="#" class="flex items-center gap-2 px-2 py-1.5 text-sm text-white/60 hover:text-white rounded hover:bg-white/5">
          <i class="fa fa-pencil-alt w-4 text-center"></i> Send Feedback
        </a>
        <a href="#" class="flex items-center gap-2 px-2 py-1.5 text-sm text-white/60 hover:text-white rounded hover:bg-white/5">
          <i class="fa fa-question-circle w-4 text-center"></i> Helps
        </a>
      </div>
    </div>

    <nav class="flex-1 overflow-y-auto py-2">
      <div v-if="!minified" class="px-4 py-1.5 text-[10px] font-bold text-white/30 uppercase tracking-wider">Navigation</div>

      <template v-for="item in menuItems" :key="item.label">
        <div>
          <button
            class="flex items-center w-full px-4 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            :class="{ 'justify-center': minified }"
            @click="item.sub ? toggleMenu(item.label) : null"
          >
            <i :class="['fa', item.icon, minified ? '' : 'w-5 text-center mr-3']"></i>
            <span v-if="!minified" class="flex-1 text-left">{{ item.label }}</span>
            <span v-if="!minified && item.badge" class="ml-1 px-1.5 py-0.5 bg-teal/20 text-teal text-[10px] rounded font-semibold">{{ item.badge }}</span>
            <span v-if="!minified && item.count" class="ml-1 px-1.5 py-0.5 bg-red-500/20 text-red-400 text-[10px] rounded font-semibold">{{ item.count }}</span>
            <i v-if="!minified && item.sub" class="fa fa-caret-down ml-auto text-[10px] text-white/30 transition-transform" :class="{ 'rotate-180': isOpen(item.label) }"></i>
          </button>

          <div v-if="item.sub && isOpen(item.label) && !minified" class="bg-white/[0.02]">
            <template v-for="child in item.sub" :key="child.label">
              <div>
                <button
                  v-if="child.sub"
                  class="flex items-center w-full pl-12 pr-4 py-1.5 text-sm text-white/50 hover:text-white hover:bg-white/5"
                  @click="toggleMenu(child.label)"
                >
                  <span class="flex-1 text-left">{{ child.label }}</span>
                  <i class="fa fa-caret-down ml-auto text-[10px] text-white/30 transition-transform" :class="{ 'rotate-180': isOpen(child.label) }"></i>
                </button>
                <a
                  v-else
                  href="#"
                  class="flex items-center pl-12 pr-4 py-1.5 text-sm hover:bg-white/5"
                  :class="child.active ? 'text-teal' : 'text-white/50 hover:text-white'"
                >
                  {{ child.label }}
                </a>
                <div v-if="child.sub && isOpen(child.label)">
                  <a
                    v-for="gc in child.sub" :key="gc.label"
                    href="#"
                    class="flex items-center pl-20 pr-4 py-1.5 text-sm text-white/40 hover:text-white hover:bg-white/5"
                  >
                    {{ gc.label }}
                  </a>
                </div>
              </div>
            </template>
          </div>
        </div>
      </template>
    </nav>

    <div class="p-2 border-t border-white/5 hidden lg:flex justify-end">
      <button
        class="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white rounded hover:bg-white/5"
        @click="emit('toggle-minify')"
      >
        <i class="fa fa-angle-double-left text-sm" :class="{ 'rotate-180': minified }"></i>
      </button>
    </div>
  </aside>
</template>
