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
          <li class="text-white font-medium">Intro JS</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Intro JS</h1>
      <p class="text-gray-400 mt-1">Step-by-step guided tour feature for onboarding users and highlighting key features of your application.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Step-by-Step Tour Demo -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Step-by-Step Tour Demo</h2>
        <p class="text-sm text-gray-400 mb-6">Click the steps below to preview each tour step.</p>

        <div class="space-y-4">
          <div
            v-for="(step, index) in tourSteps"
            :key="index"
            class="flex gap-4 p-4 rounded-lg border transition-all cursor-pointer"
            :class="activeStep === index
              ? 'border-blue-500 bg-blue-500/10'
              : 'border-gray-700 bg-gray-900/50 hover:border-gray-600'"
            @click="activeStep = index"
          >
            <div
              class="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
              :class="activeStep === index
                ? 'bg-blue-500 text-white'
                : 'bg-gray-700 text-gray-400'"
            >
              {{ index + 1 }}
            </div>
            <div class="flex-1">
              <h3 class="text-sm font-semibold text-white">{{ step.title }}</h3>
              <p class="text-xs text-gray-400 mt-1">{{ step.description }}</p>
            </div>
            <div v-if="activeStep === index" class="flex-shrink-0 self-center">
              <i class="fa fa-chevron-right text-blue-400 text-xs"></i>
            </div>
          </div>
        </div>

        <div class="mt-4 flex items-center justify-between text-xs text-gray-500">
          <span>Step {{ activeStep + 1 }} of {{ tourSteps.length }}</span>
          <div class="flex gap-2">
            <button
              class="px-3 py-1 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="activeStep === 0"
              @click="activeStep--"
            >
              <i class="fa fa-chevron-left mr-1"></i> Prev
            </button>
            <button
              class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="activeStep === tourSteps.length - 1"
              @click="activeStep++"
            >
              Next <i class="fa fa-chevron-right ml-1"></i>
            </button>
          </div>
        </div>

        <div class="mt-6">
          <CodeBlock :code="tourDemoCode" title="Step-by-Step Tour" />
        </div>
      </div>

      <!-- Tour Features -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Tour Features</h2>
        <p class="text-sm text-gray-400 mb-6">Key capabilities of the guided tour system.</p>

        <div class="space-y-3">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="flex items-start gap-3 p-3 rounded-lg bg-gray-900/50 border border-gray-700"
          >
            <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <i :class="feature.icon" class="text-blue-400 text-sm"></i>
            </div>
            <div>
              <h3 class="text-sm font-medium text-white">{{ feature.title }}</h3>
              <p class="text-xs text-gray-400 mt-0.5">{{ feature.description }}</p>
            </div>
          </div>
        </div>

        <div class="mt-6">
          <CodeBlock :code="featuresCode" title="Tour Features" />
        </div>
      </div>

      <!-- Interactive Demo Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Interactive Demo</h2>
        <p class="text-sm text-gray-400 mb-6">Try different tour configurations with these demo buttons.</p>

        <div class="space-y-6">
          <div>
            <h3 class="text-sm font-medium text-gray-300 mb-3">Tour Position</h3>
            <div class="flex flex-wrap gap-3">
              <button
                v-for="pos in positions"
                :key="pos.value"
                class="px-4 py-2 rounded text-sm transition-colors"
                :class="selectedPosition === pos.value
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'"
                @click="selectedPosition = pos.value"
              >
                <i :class="pos.icon" class="mr-2"></i>{{ pos.label }}
              </button>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-300 mb-3">Tour Theme</h3>
            <div class="flex flex-wrap gap-3">
              <button
                v-for="theme in themes"
                :key="theme.value"
                class="px-4 py-2 rounded text-sm transition-colors"
                :class="selectedTheme === theme.value
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'"
                @click="selectedTheme = theme.value"
              >
                <i :class="theme.icon" class="mr-2"></i>{{ theme.label }}
              </button>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-300 mb-3">Actions</h3>
            <div class="flex flex-wrap gap-3">
              <button
                class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors inline-flex items-center gap-2"
                @click="startTour"
              >
                <i class="fa fa-play"></i> Start Tour
              </button>
              <button
                class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors inline-flex items-center gap-2"
                @click="resetTour"
              >
                <i class="fa fa-refresh"></i> Reset
              </button>
              <button
                class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors inline-flex items-center gap-2"
                @click="showCode = !showCode"
              >
                <i class="fa fa-code"></i> {{ showCode ? 'Hide' : 'Show' }} Code
              </button>
            </div>
          </div>

          <div v-if="tourActive" class="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <div class="flex items-center gap-2 text-green-400 text-sm">
              <i class="fa fa-info-circle"></i>
              <span>Tour is active! Step {{ currentTourStep }} of {{ tourSteps.length }}</span>
            </div>
          </div>
        </div>

        <div class="mt-6">
          <CodeBlock :code="demoButtonsCode" title="Interactive Demo Buttons" />
        </div>
      </div>

      <!-- Tour Overlay Preview -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Tour Overlay Preview</h2>
        <p class="text-sm text-gray-400 mb-6">Preview of the tour tooltip and overlay styling.</p>

        <div class="relative bg-gray-900 rounded-lg p-8 min-h-[280px]">
          <div class="absolute inset-0 bg-black/60 rounded-lg"></div>

          <div class="relative z-10 inline-block">
            <div class="bg-gray-700 rounded-lg px-4 py-3 border-2 border-blue-400 shadow-lg shadow-blue-500/20">
              <span class="text-sm text-white font-medium">Dashboard Button</span>
            </div>
          </div>

          <div class="absolute z-20 top-4 right-4 max-w-xs">
            <div class="bg-white rounded-lg shadow-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-blue-600">Step 1 of 4</span>
                <button class="text-gray-400 hover:text-gray-600 text-xs">
                  <i class="fa fa-times"></i>
                </button>
              </div>
              <h4 class="text-sm font-semibold text-gray-800 mb-1">Welcome to Dashboard</h4>
              <p class="text-xs text-gray-600 mb-3">This is your main navigation hub. Access all features from here.</p>
              <div class="flex items-center justify-between">
                <div class="flex gap-1">
                  <span class="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span class="w-2 h-2 rounded-full bg-gray-300"></span>
                  <span class="w-2 h-2 rounded-full bg-gray-300"></span>
                  <span class="w-2 h-2 rounded-full bg-gray-300"></span>
                </div>
                <div class="flex gap-2">
                  <button class="px-2 py-1 text-xs text-gray-500 hover:text-gray-700">Skip</button>
                  <button class="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">Next</button>
                </div>
              </div>
            </div>
            <div class="absolute -left-2 top-6 w-0 h-0 border-t-8 border-b-8 border-r-8 border-transparent border-r-white"></div>
          </div>
        </div>

        <div class="mt-6">
          <CodeBlock :code="overlayCode" title="Tour Overlay" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

const activeStep = ref(0)
const selectedPosition = ref('right')
const selectedTheme = ref('dark')
const showCode = ref(false)
const tourActive = ref(false)
const currentTourStep = ref(1)

const tourSteps = [
  {
    title: 'Welcome to Dashboard',
    description: 'This is your main navigation hub. Access all features and settings from here.'
  },
  {
    title: 'Analytics Overview',
    description: 'View real-time analytics and key performance metrics for your application.'
  },
  {
    title: 'User Management',
    description: 'Manage users, roles, and permissions from the admin panel.'
  },
  {
    title: 'Settings & Configuration',
    description: 'Customize your application settings and configure integrations.'
  }
]

const features = [
  {
    icon: 'fa fa-mouse-pointer',
    title: 'Element Highlighting',
    description: 'Automatically highlights target elements with a smooth overlay effect.'
  },
  {
    icon: 'fa fa-arrows-alt',
    title: 'Smart Positioning',
    description: 'Tooltips automatically adjust position to stay within the viewport.'
  },
  {
    icon: 'fa fa-keyboard-o',
    title: 'Keyboard Navigation',
    description: 'Navigate through steps using arrow keys and Enter/Escape shortcuts.'
  },
  {
    icon: 'fa fa-mobile',
    title: 'Responsive Design',
    description: 'Fully responsive tour experience across all device sizes.'
  },
  {
    icon: 'fa fa-paint-brush',
    title: 'Customizable Themes',
    description: 'Choose from dark, light, or custom themes to match your brand.'
  },
  {
    icon: 'fa fa-code',
    title: 'Easy Integration',
    description: 'Simple API for adding guided tours to any Vue component.'
  }
]

const positions = [
  { value: 'top', label: 'Top', icon: 'fa fa-arrow-up' },
  { value: 'right', label: 'Right', icon: 'fa fa-arrow-right' },
  { value: 'bottom', label: 'Bottom', icon: 'fa fa-arrow-down' },
  { value: 'left', label: 'Left', icon: 'fa fa-arrow-left' }
]

const themes = [
  { value: 'dark', label: 'Dark', icon: 'fa fa-moon-o' },
  { value: 'light', label: 'Light', icon: 'fa fa-sun-o' },
  { value: 'brand', label: 'Brand', icon: 'fa fa-paint-brush' }
]

const startTour = () => {
  tourActive.value = true
  currentTourStep.value = 1
}

const resetTour = () => {
  tourActive.value = false
  currentTourStep.value = 1
  activeStep.value = 0
}

const tourDemoCode = `const tourSteps = [
  {
    title: 'Welcome to Dashboard',
    description: 'This is your main navigation hub.'
  },
  {
    title: 'Analytics Overview',
    description: 'View real-time analytics and metrics.'
  },
  {
    title: 'User Management',
    description: 'Manage users, roles, and permissions.'
  },
  {
    title: 'Settings',
    description: 'Customize application settings.'
  }
]

// Click steps to navigate
// Use Prev/Next buttons for sequential navigation`

const featuresCode = `// IntroJS Tour Features
introJs().setOptions({
  steps: [
    { element: '.sidebar', intro: 'Navigation menu' },
    { element: '.dashboard', intro: 'Main dashboard' },
    { element: '.settings', intro: 'Settings panel' }
  ],
  showProgress: true,
  showBullets: true,
  exitOnOverlayClick: false,
  keyboardNavigation: true
}).start()`

const demoButtonsCode = `// Tour Position Options
const positions = ['top', 'right', 'bottom', 'left']

// Tour Theme Options
const themes = ['dark', 'light', 'brand']

// Start Tour
introJs().start()

// Reset Tour
introJs().exit()`

const overlayCode = `<!-- Tour Tooltip Structure -->
<div class="introjs-tooltip">
  <div class="introjs-header">
    <span class="introjs-step">Step 1 of 4</span>
    <button class="introjs-close">×</button>
  </div>
  <div class="introjs-body">
    <h4>Welcome to Dashboard</h4>
    <p>Your main navigation hub.</p>
  </div>
  <div class="introjs-footer">
    <div class="introjs-bullets">
      <span class="active"></span>
      <span></span>
    </div>
    <button class="introjs-next">Next</button>
  </div>
</div>`
</script>
