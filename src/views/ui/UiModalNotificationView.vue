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
          <li class="text-white font-medium">Modal & Notification</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Modal & Notification</h1>
      <p class="text-gray-400 mt-1">Use modal dialogs and toast notifications for user interactions and feedback.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Basic Modal -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Basic Modal</h2>
        <p class="text-gray-400 text-sm mb-4">Click the button below to open a basic modal dialog.</p>
        <button
          @click="showBasicModal = true"
          class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Launch Modal
        </button>
        <div class="mt-6">
          <CodeBlock :code="basicModalCode" title="Basic Modal" />
        </div>
      </div>

      <!-- Modal Sizes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Modal Sizes</h2>
        <p class="text-gray-400 text-sm mb-4">Small, default, large, and extra-large modal variants.</p>
        <div class="flex flex-wrap gap-3">
          <button
            @click="openSizeModal('sm')"
            class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >Small</button>
          <button
            @click="openSizeModal('default')"
            class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          >Default</button>
          <button
            @click="openSizeModal('lg')"
            class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
          >Large</button>
          <button
            @click="openSizeModal('xl')"
            class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >Extra Large</button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="sizeModalCode" title="Modal Sizes" />
        </div>
      </div>

      <!-- Scrollable Modal -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Scrollable Modal</h2>
        <p class="text-gray-400 text-sm mb-4">Modal with long content that scrolls within the dialog body.</p>
        <button
          @click="showScrollModal = true"
          class="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
        >
          Scrollable Modal
        </button>
        <div class="mt-6">
          <CodeBlock :code="scrollModalCode" title="Scrollable Modal" />
        </div>
      </div>

      <!-- Modal with Form -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Modal with Form</h2>
        <p class="text-gray-400 text-sm mb-4">A modal containing a form for user input.</p>
        <button
          @click="showFormModal = true"
          class="px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors"
        >
          Form Modal
        </button>
        <div class="mt-6">
          <CodeBlock :code="formModalCode" title="Modal with Form" />
        </div>
      </div>

      <!-- Toast Notifications -->
      <div class="bg-gray-800 rounded-lg p-6 lg:col-span-2">
        <h2 class="text-xl font-semibold text-white mb-4">Toast Notifications</h2>
        <p class="text-gray-400 text-sm mb-4">Click the buttons to trigger toast notifications with auto-dismiss.</p>
        <div class="flex flex-wrap gap-3">
          <button
            @click="addToast('success')"
            class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors inline-flex items-center gap-2"
          >
            <i class="fa fa-check"></i> Success Toast
          </button>
          <button
            @click="addToast('error')"
            class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors inline-flex items-center gap-2"
          >
            <i class="fa fa-times"></i> Error Toast
          </button>
          <button
            @click="addToast('warning')"
            class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors inline-flex items-center gap-2"
          >
            <i class="fa fa-exclamation-triangle"></i> Warning Toast
          </button>
          <button
            @click="addToast('info')"
            class="px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors inline-flex items-center gap-2"
          >
            <i class="fa fa-info-circle"></i> Info Toast
          </button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="toastCode" title="Toast Notifications" />
        </div>
      </div>
    </div>

    <!-- Basic Modal -->
    <teleport to="body">
      <transition
        enter-active-class="transition-opacity duration-300 ease-out"
        leave-active-class="transition-opacity duration-200 ease-in"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showBasicModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="showBasicModal = false"></div>
          <div class="relative bg-gray-800 rounded-lg shadow-xl w-full max-w-lg border border-gray-700">
            <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
              <h3 class="text-lg font-semibold text-white">Modal Title</h3>
              <button @click="showBasicModal = false" class="text-gray-400 hover:text-white transition-colors">
                <i class="fa fa-times"></i>
              </button>
            </div>
            <div class="px-6 py-4">
              <p class="text-gray-300">This is a basic modal dialog. You can place any content here including text, images, or other components.</p>
            </div>
            <div class="flex justify-end gap-3 px-6 py-4 border-t border-gray-700">
              <button @click="showBasicModal = false" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">Close</button>
              <button @click="showBasicModal = false" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">Save changes</button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- Size Modal -->
    <teleport to="body">
      <transition
        enter-active-class="transition-opacity duration-300 ease-out"
        leave-active-class="transition-opacity duration-200 ease-in"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showSizeModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="showSizeModal = false"></div>
          <div
            class="relative bg-gray-800 rounded-lg shadow-xl border border-gray-700"
            :class="sizeModalClasses"
          >
            <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
              <h3 class="text-lg font-semibold text-white">{{ currentSizeLabel }} Modal</h3>
              <button @click="showSizeModal = false" class="text-gray-400 hover:text-white transition-colors">
                <i class="fa fa-times"></i>
              </button>
            </div>
            <div class="px-6 py-4">
              <p class="text-gray-300">This is a {{ currentSizeLabel.toLowerCase() }} modal dialog. The width adjusts based on the size variant.</p>
            </div>
            <div class="flex justify-end gap-3 px-6 py-4 border-t border-gray-700">
              <button @click="showSizeModal = false" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">Close</button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- Scrollable Modal -->
    <teleport to="body">
      <transition
        enter-active-class="transition-opacity duration-300 ease-out"
        leave-active-class="transition-opacity duration-200 ease-in"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showScrollModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="showScrollModal = false"></div>
          <div class="relative bg-gray-800 rounded-lg shadow-xl w-full max-w-lg border border-gray-700 flex flex-col max-h-[80vh]">
            <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700 shrink-0">
              <h3 class="text-lg font-semibold text-white">Scrollable Modal</h3>
              <button @click="showScrollModal = false" class="text-gray-400 hover:text-white transition-colors">
                <i class="fa fa-times"></i>
              </button>
            </div>
            <div class="px-6 py-4 overflow-y-auto flex-1">
              <p v-for="n in 10" :key="n" class="text-gray-300 mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>
            <div class="flex justify-end gap-3 px-6 py-4 border-t border-gray-700 shrink-0">
              <button @click="showScrollModal = false" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">Close</button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- Form Modal -->
    <teleport to="body">
      <transition
        enter-active-class="transition-opacity duration-300 ease-out"
        leave-active-class="transition-opacity duration-200 ease-in"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showFormModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="showFormModal = false"></div>
          <div class="relative bg-gray-800 rounded-lg shadow-xl w-full max-w-lg border border-gray-700">
            <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
              <h3 class="text-lg font-semibold text-white">User Information</h3>
              <button @click="showFormModal = false" class="text-gray-400 hover:text-white transition-colors">
                <i class="fa fa-times"></i>
              </button>
            </div>
            <div class="px-6 py-4 space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                <input
                  v-model="formName"
                  type="text"
                  class="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  v-model="formEmail"
                  type="email"
                  class="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Message</label>
                <textarea
                  v-model="formMessage"
                  rows="3"
                  class="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Write a message..."
                ></textarea>
              </div>
            </div>
            <div class="flex justify-end gap-3 px-6 py-4 border-t border-gray-700">
              <button @click="showFormModal = false" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">Cancel</button>
              <button @click="submitForm" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">Submit</button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- Toast Container -->
    <teleport to="body">
      <div class="fixed top-4 right-4 z-[100] space-y-3 w-80">
        <transition-group
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 translate-x-8"
          enter-to-class="opacity-100 translate-x-0"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 translate-x-8"
        >
          <div
            v-for="toast in toasts"
            :key="toast.id"
            :class="[
              'rounded-lg shadow-lg border p-4 flex items-start gap-3',
              toastClasses[toast.type]
            ]"
          >
            <i :class="['mt-0.5', toastIcons[toast.type]]"></i>
            <div class="flex-1">
              <p class="text-sm font-medium text-white">{{ toast.title }}</p>
              <p class="text-xs text-gray-300 mt-1">{{ toast.message }}</p>
            </div>
            <button @click="removeToast(toast.id)" class="text-gray-400 hover:text-white transition-colors">
              <i class="fa fa-times text-xs"></i>
            </button>
          </div>
        </transition-group>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

const showBasicModal = ref(false)
const showSizeModal = ref(false)
const showScrollModal = ref(false)
const showFormModal = ref(false)
const currentSize = ref<'sm' | 'default' | 'lg' | 'xl'>('default')

const formName = ref('')
const formEmail = ref('')
const formMessage = ref('')

interface Toast {
  id: number
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
}

const toasts = ref<Toast[]>([])
let toastId = 0

const toastConfig = {
  success: { title: 'Success!', message: 'Operation completed successfully.' },
  error: { title: 'Error!', message: 'Something went wrong. Please try again.' },
  warning: { title: 'Warning!', message: 'Please check your input before proceeding.' },
  info: { title: 'Info', message: 'Here is some useful information.' }
}

const toastClasses: Record<string, string> = {
  success: 'bg-gray-800 border-green-500/30',
  error: 'bg-gray-800 border-red-500/30',
  warning: 'bg-gray-800 border-yellow-500/30',
  info: 'bg-gray-800 border-cyan-500/30'
}

const toastIcons: Record<string, string> = {
  success: 'fa fa-check-circle text-green-400',
  error: 'fa fa-times-circle text-red-400',
  warning: 'fa fa-exclamation-triangle text-yellow-400',
  info: 'fa fa-info-circle text-cyan-400'
}

const sizeModalClasses = computed(() => {
  switch (currentSize.value) {
    case 'sm': return 'w-full max-w-sm'
    case 'lg': return 'w-full max-w-2xl'
    case 'xl': return 'w-full max-w-4xl'
    default: return 'w-full max-w-lg'
  }
})

const currentSizeLabel = computed(() => {
  switch (currentSize.value) {
    case 'sm': return 'Small'
    case 'lg': return 'Large'
    case 'xl': return 'Extra Large'
    default: return 'Default'
  }
})

const openSizeModal = (size: 'sm' | 'default' | 'lg' | 'xl') => {
  currentSize.value = size
  showSizeModal.value = true
}

const addToast = (type: 'success' | 'error' | 'warning' | 'info') => {
  const id = ++toastId
  const config = toastConfig[type]
  toasts.value.push({ id, type, ...config })
  setTimeout(() => removeToast(id), 4000)
}

const removeToast = (id: number) => {
  const index = toasts.value.findIndex(t => t.id === id)
  if (index > -1) toasts.value.splice(index, 1)
}

const submitForm = () => {
  showFormModal.value = false
  addToast('success')
  formName.value = ''
  formEmail.value = ''
  formMessage.value = ''
}

const basicModalCode = `<button @click="showModal = true" class="px-4 py-2 bg-blue-500 text-white rounded">
  Launch Modal
</button>

<teleport to="body">
  <transition
    enter-active-class="transition-opacity duration-300 ease-out"
    leave-active-class="transition-opacity duration-200 ease-in"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="fixed inset-0 bg-black/60" @click="showModal = false"></div>
      <div class="relative bg-gray-800 rounded-lg shadow-xl w-full max-w-lg border border-gray-700">
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h3 class="text-lg font-semibold text-white">Modal Title</h3>
          <button @click="showModal = false"><i class="fa fa-times"></i></button>
        </div>
        <div class="px-6 py-4">
          <p class="text-gray-300">Modal body content goes here.</p>
        </div>
        <div class="flex justify-end gap-3 px-6 py-4 border-t border-gray-700">
          <button @click="showModal = false" class="px-4 py-2 bg-gray-600 text-white rounded">Close</button>
          <button @click="showModal = false" class="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
        </div>
      </div>
    </div>
  </transition>
</teleport>`

const sizeModalCode = `<!-- Small: max-w-sm, Default: max-w-lg, Large: max-w-2xl, XL: max-w-4xl -->
<div class="relative bg-gray-800 rounded-lg shadow-xl border border-gray-700"
  :class="sizeClasses">
  <!-- modal content -->
</div>`

const scrollModalCode = `<div class="relative bg-gray-800 rounded-lg shadow-xl border border-gray-700
  flex flex-col max-h-[80vh]">
  <div class="px-6 py-4 border-b border-gray-700 shrink-0">
    <!-- header -->
  </div>
  <div class="px-6 py-4 overflow-y-auto flex-1">
    <!-- long scrollable content -->
  </div>
  <div class="px-6 py-4 border-t border-gray-700 shrink-0">
    <!-- footer -->
  </div>
</div>`

const formModalCode = `<div class="px-6 py-4 space-y-4">
  <div>
    <label class="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
    <input v-model="formName" type="text"
      class="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white text-sm
        focus:outline-none focus:border-blue-500" />
  </div>
  <div>
    <label class="block text-sm font-medium text-gray-300 mb-1">Email</label>
    <input v-model="formEmail" type="email"
      class="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white text-sm
        focus:outline-none focus:border-blue-500" />
  </div>
</div>`

const toastCode = `const addToast = (type) => {
  const id = ++toastId
  toasts.value.push({ id, type, title, message })
  setTimeout(() => removeToast(id), 4000) // auto-dismiss
}

<!-- Toast with transition -->
<transition-group
  enter-active-class="transition-all duration-300 ease-out"
  leave-active-class="transition-all duration-200 ease-in"
  enter-from-class="opacity-0 translate-x-8"
  leave-to-class="opacity-0 translate-x-8"
>
  <div v-for="toast in toasts" :key="toast.id"
    class="rounded-lg shadow-lg border p-4 flex items-start gap-3">
    <i :class="toastIcon"></i>
    <div>
      <p class="text-sm font-medium text-white">{{ toast.title }}</p>
      <p class="text-xs text-gray-300 mt-1">{{ toast.message }}</p>
    </div>
  </div>
</transition-group>`
</script>
