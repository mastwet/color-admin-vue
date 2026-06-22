<script setup>
import { ref } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

const offcanvasLeft = ref(false)
const offcanvasRight = ref(false)
const offcanvasBottom = ref(false)

const toasts = ref([])
let toastId = 0

function showToast(type) {
  const id = ++toastId
  const messages = {
    success: 'Operation completed successfully!',
    error: 'An error occurred. Please try again.',
    warning: 'Warning: Please check your input.',
    info: 'Here is some information for you.'
  }
  toasts.value.push({ id, type, message: messages[type] })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 3000)
}

const toastColors = {
  success: 'bg-green-500/10 border-green-500/30 text-green-400',
  error: 'bg-red-500/10 border-red-500/30 text-red-400',
  warning: 'bg-orange-500/10 border-orange-500/30 text-orange-400',
  info: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
}

const toastIcons = {
  success: 'fa-check-circle',
  error: 'fa-times-circle',
  warning: 'fa-exclamation-circle',
  info: 'fa-info-circle'
}

const offcanvasCode = `<template>
  <button @click="show = true" class="px-4 py-2 bg-teal text-white rounded-lg">
    Open Offcanvas
  </button>
  
  <!-- Backdrop -->
  <div v-if="show" class="fixed inset-0 bg-black/50 z-40" @click="show = false" />
  
  <!-- Offcanvas -->
  <div :class="[
    'fixed top-0 bottom-0 w-80 bg-gray-800 z-50 transition-transform duration-300',
    show ? 'translate-x-0' : '-translate-x-full'
  ]">
    <div class="p-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-white font-semibold">Offcanvas</h3>
        <button @click="show = false" class="text-white/40 hover:text-white">&times;</button>
      </div>
      <p class="text-white/60 text-sm">Content goes here...</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const show = ref(false)
<\/script>`

const toastCode = `<template>
  <button @click="showToast('success')" class="px-4 py-2 bg-green-500 text-white rounded-lg">
    Show Toast
  </button>
  
  <!-- Toast Container -->
  <div class="fixed top-4 right-4 z-50 space-y-2">
    <div v-for="toast in toasts" :key="toast.id"
      :class="[toastColors[toast.type], 'px-4 py-3 rounded-lg border flex items-center gap-2 animate-slide-in']">
      <i :class="['fa', toastIcons[toast.type]]"></i>
      <span class="text-sm">{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const toasts = ref([])
function showToast(type) {
  const id = Date.now()
  toasts.value.push({ id, type, message: 'Toast message' })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 3000)
}
<\/script>`
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#" class="hover:text-white">Home</a></li>
      <li>/</li>
      <li><a href="#" class="hover:text-white">UI Elements</a></li>
      <li>/</li>
      <li class="text-white/60">Offcanvas & Toasts</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-1 clear-right">Offcanvas & Toasts</h1>
    <p class="text-white/40 text-sm mb-6">Slide-in panels and toast notifications</p>

    <!-- Offcanvas Section -->
    <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
      <div class="px-5 py-3 border-b border-white/5">
        <h4 class="text-sm font-semibold text-white">Offcanvas</h4>
      </div>
      <div class="p-5">
        <div class="flex flex-wrap gap-3">
          <button class="px-4 py-2 bg-teal text-white text-sm rounded-lg hover:bg-teal/90 transition-colors" @click="offcanvasLeft = true">
            Open Left
          </button>
          <button class="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-500/90 transition-colors" @click="offcanvasRight = true">
            Open Right
          </button>
          <button class="px-4 py-2 bg-purple-500 text-white text-sm rounded-lg hover:bg-purple-500/90 transition-colors" @click="offcanvasBottom = true">
            Open Bottom
          </button>
        </div>
      </div>
      <CodeBlock title="Vue Code" :code="offcanvasCode" />
    </div>

    <!-- Toast Section -->
    <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
      <div class="px-5 py-3 border-b border-white/5">
        <h4 class="text-sm font-semibold text-white">Toast Notifications</h4>
      </div>
      <div class="p-5">
        <div class="flex flex-wrap gap-3">
          <button class="px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-500/90 transition-colors" @click="showToast('success')">
            Success Toast
          </button>
          <button class="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-500/90 transition-colors" @click="showToast('error')">
            Error Toast
          </button>
          <button class="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-500/90 transition-colors" @click="showToast('warning')">
            Warning Toast
          </button>
          <button class="px-4 py-2 bg-cyan-500 text-white text-sm rounded-lg hover:bg-cyan-500/90 transition-colors" @click="showToast('info')">
            Info Toast
          </button>
        </div>
      </div>
      <CodeBlock title="Vue Code" :code="toastCode" />
    </div>

    <!-- Offcanvas Left -->
    <div v-if="offcanvasLeft" class="fixed inset-0 bg-black/50 z-40" @click="offcanvasLeft = false" />
    <div :class="['fixed top-0 left-0 bottom-0 w-80 bg-gray-800 z-50 transition-transform duration-300 border-r border-white/5', offcanvasLeft ? 'translate-x-0' : '-translate-x-full']">
      <div class="p-4">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-white font-semibold">Left Offcanvas</h3>
          <button class="text-white/40 hover:text-white text-xl" @click="offcanvasLeft = false">&times;</button>
        </div>
        <p class="text-white/60 text-sm">This is a left offcanvas panel. Click outside or the X to close.</p>
      </div>
    </div>

    <!-- Offcanvas Right -->
    <div v-if="offcanvasRight" class="fixed inset-0 bg-black/50 z-40" @click="offcanvasRight = false" />
    <div :class="['fixed top-0 right-0 bottom-0 w-80 bg-gray-800 z-50 transition-transform duration-300 border-l border-white/5', offcanvasRight ? 'translate-x-0' : 'translate-x-full']">
      <div class="p-4">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-white font-semibold">Right Offcanvas</h3>
          <button class="text-white/40 hover:text-white text-xl" @click="offcanvasRight = false">&times;</button>
        </div>
        <p class="text-white/60 text-sm">This is a right offcanvas panel. Click outside or the X to close.</p>
      </div>
    </div>

    <!-- Offcanvas Bottom -->
    <div v-if="offcanvasBottom" class="fixed inset-0 bg-black/50 z-40" @click="offcanvasBottom = false" />
    <div :class="['fixed left-0 right-0 bottom-0 h-64 bg-gray-800 z-50 transition-transform duration-300 border-t border-white/5', offcanvasBottom ? 'translate-y-0' : 'translate-y-full']">
      <div class="p-4">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-white font-semibold">Bottom Offcanvas</h3>
          <button class="text-white/40 hover:text-white text-xl" @click="offcanvasBottom = false">&times;</button>
        </div>
        <p class="text-white/60 text-sm">This is a bottom offcanvas panel. Click outside or the X to close.</p>
      </div>
    </div>

    <!-- Toast Container -->
    <div class="fixed top-16 right-4 z-50 space-y-2">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[toastColors[toast.type], 'px-4 py-3 rounded-lg border flex items-center gap-2 shadow-lg']"
        >
          <i :class="['fa', toastIcons[toast.type]]"></i>
          <span class="text-sm">{{ toast.message }}</span>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<style scoped>
.toast-enter-active {
  animation: slide-in 0.3s ease;
}
.toast-leave-active {
  animation: slide-in 0.3s ease reverse;
}
@keyframes slide-in {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
</style>
