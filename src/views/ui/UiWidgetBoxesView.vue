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
          <li class="text-white font-medium">Widget Boxes</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Widget Boxes</h1>
      <p class="text-gray-400 mt-1">Panel and widget box components for dashboard layouts.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Default Panel -->
      <div v-if="!panels.default.removed" class="bg-gray-800 rounded-lg overflow-hidden">
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h3 class="text-lg font-semibold text-white">Default Panel</h3>
          <div class="flex items-center space-x-2">
            <button
              @click="panels.default.expanded = !panels.default.expanded"
              class="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
              :title="panels.default.expanded ? 'Collapse' : 'Expand'"
            >
              <svg
                :class="['w-4 h-4 transition-transform', panels.default.expanded ? 'rotate-180' : '']"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              @click="panels.default.removed = true"
              class="p-1.5 rounded-md text-gray-400 hover:text-red-400 hover:bg-gray-700 transition-colors"
              title="Remove"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[500px]"
          leave-from-class="opacity-100 max-h-[500px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-show="panels.default.expanded" class="p-6 overflow-hidden">
            <p class="text-gray-300 text-sm">
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
            </p>
          </div>
        </transition>
        <CodeBlock :code="defaultPanelCode" language="html" />
      </div>

      <!-- Primary Panel -->
      <div v-if="!panels.primary.removed" class="bg-blue-600 rounded-lg overflow-hidden">
        <div class="flex items-center justify-between px-6 py-4 border-b border-blue-500">
          <h3 class="text-lg font-semibold text-white">Primary Panel</h3>
          <div class="flex items-center space-x-2">
            <button
              @click="panels.primary.expanded = !panels.primary.expanded"
              class="p-1.5 rounded-md text-blue-200 hover:text-white hover:bg-blue-500 transition-colors"
              :title="panels.primary.expanded ? 'Collapse' : 'Expand'"
            >
              <svg
                :class="['w-4 h-4 transition-transform', panels.primary.expanded ? 'rotate-180' : '']"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              @click="panels.primary.removed = true"
              class="p-1.5 rounded-md text-blue-200 hover:text-white hover:bg-blue-500 transition-colors"
              title="Remove"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[500px]"
          leave-from-class="opacity-100 max-h-[500px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-show="panels.primary.expanded" class="p-6 overflow-hidden">
            <p class="text-blue-100 text-sm">
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
            </p>
          </div>
        </transition>
        <CodeBlock :code="primaryPanelCode" language="html" />
      </div>

      <!-- Success Panel -->
      <div v-if="!panels.success.removed" class="bg-green-600 rounded-lg overflow-hidden">
        <div class="flex items-center justify-between px-6 py-4 border-b border-green-500">
          <h3 class="text-lg font-semibold text-white">Success Panel</h3>
          <div class="flex items-center space-x-2">
            <button
              @click="panels.success.expanded = !panels.success.expanded"
              class="p-1.5 rounded-md text-green-200 hover:text-white hover:bg-green-500 transition-colors"
              :title="panels.success.expanded ? 'Collapse' : 'Expand'"
            >
              <svg
                :class="['w-4 h-4 transition-transform', panels.success.expanded ? 'rotate-180' : '']"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              @click="panels.success.removed = true"
              class="p-1.5 rounded-md text-green-200 hover:text-white hover:bg-green-500 transition-colors"
              title="Remove"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[500px]"
          leave-from-class="opacity-100 max-h-[500px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-show="panels.success.expanded" class="p-6 overflow-hidden">
            <p class="text-green-100 text-sm">
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
            </p>
          </div>
        </transition>
        <CodeBlock :code="successPanelCode" language="html" />
      </div>

      <!-- Warning Panel -->
      <div v-if="!panels.warning.removed" class="bg-yellow-500 rounded-lg overflow-hidden">
        <div class="flex items-center justify-between px-6 py-4 border-b border-yellow-400">
          <h3 class="text-lg font-semibold text-gray-900">Warning Panel</h3>
          <div class="flex items-center space-x-2">
            <button
              @click="panels.warning.expanded = !panels.warning.expanded"
              class="p-1.5 rounded-md text-yellow-800 hover:text-gray-900 hover:bg-yellow-400 transition-colors"
              :title="panels.warning.expanded ? 'Collapse' : 'Expand'"
            >
              <svg
                :class="['w-4 h-4 transition-transform', panels.warning.expanded ? 'rotate-180' : '']"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              @click="panels.warning.removed = true"
              class="p-1.5 rounded-md text-yellow-800 hover:text-gray-900 hover:bg-yellow-400 transition-colors"
              title="Remove"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[500px]"
          leave-from-class="opacity-100 max-h-[500px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-show="panels.warning.expanded" class="p-6 overflow-hidden">
            <p class="text-yellow-900 text-sm">
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
            </p>
          </div>
        </transition>
        <CodeBlock :code="warningPanelCode" language="html" />
      </div>

      <!-- Danger Panel -->
      <div v-if="!panels.danger.removed" class="bg-red-600 rounded-lg overflow-hidden">
        <div class="flex items-center justify-between px-6 py-4 border-b border-red-500">
          <h3 class="text-lg font-semibold text-white">Danger Panel</h3>
          <div class="flex items-center space-x-2">
            <button
              @click="panels.danger.expanded = !panels.danger.expanded"
              class="p-1.5 rounded-md text-red-200 hover:text-white hover:bg-red-500 transition-colors"
              :title="panels.danger.expanded ? 'Collapse' : 'Expand'"
            >
              <svg
                :class="['w-4 h-4 transition-transform', panels.danger.expanded ? 'rotate-180' : '']"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              @click="panels.danger.removed = true"
              class="p-1.5 rounded-md text-red-200 hover:text-white hover:bg-red-500 transition-colors"
              title="Remove"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[500px]"
          leave-from-class="opacity-100 max-h-[500px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-show="panels.danger.expanded" class="p-6 overflow-hidden">
            <p class="text-red-100 text-sm">
              Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
            </p>
          </div>
        </transition>
        <CodeBlock :code="dangerPanelCode" language="html" />
      </div>

      <!-- Panel with Table -->
      <div v-if="!panels.table.removed" class="bg-gray-800 rounded-lg overflow-hidden lg:col-span-2">
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h3 class="text-lg font-semibold text-white">Panel with Table</h3>
          <div class="flex items-center space-x-2">
            <button
              @click="panels.table.expanded = !panels.table.expanded"
              class="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
              :title="panels.table.expanded ? 'Collapse' : 'Expand'"
            >
              <svg
                :class="['w-4 h-4 transition-transform', panels.table.expanded ? 'rotate-180' : '']"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              @click="panels.table.removed = true"
              class="p-1.5 rounded-md text-gray-400 hover:text-red-400 hover:bg-gray-700 transition-colors"
              title="Remove"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[800px]"
          leave-from-class="opacity-100 max-h-[800px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-show="panels.table.expanded" class="overflow-hidden">
            <table class="w-full text-sm text-left text-gray-300">
              <thead class="text-xs text-gray-400 uppercase bg-gray-750 border-b border-gray-700">
                <tr>
                  <th class="px-6 py-3">#</th>
                  <th class="px-6 py-3">Name</th>
                  <th class="px-6 py-3">Status</th>
                  <th class="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, index) in tableData" :key="index" class="border-b border-gray-700 hover:bg-gray-750">
                  <td class="px-6 py-3">{{ row.id }}</td>
                  <td class="px-6 py-3 font-medium text-white">{{ row.name }}</td>
                  <td class="px-6 py-3">
                    <span
                      :class="[
                        'px-2 py-1 rounded-full text-xs font-medium',
                        row.status === 'Active' ? 'bg-green-900/50 text-green-400' :
                        row.status === 'Pending' ? 'bg-yellow-900/50 text-yellow-400' :
                        'bg-red-900/50 text-red-400'
                      ]"
                    >
                      {{ row.status }}
                    </span>
                  </td>
                  <td class="px-6 py-3 text-gray-400">{{ row.date }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </transition>
        <CodeBlock :code="tablePanelCode" language="html" />
      </div>

      <!-- Panel with List -->
      <div v-if="!panels.list.removed" class="bg-gray-800 rounded-lg overflow-hidden lg:col-span-2">
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h3 class="text-lg font-semibold text-white">Panel with List</h3>
          <div class="flex items-center space-x-2">
            <button
              @click="panels.list.expanded = !panels.list.expanded"
              class="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
              :title="panels.list.expanded ? 'Collapse' : 'Expand'"
            >
              <svg
                :class="['w-4 h-4 transition-transform', panels.list.expanded ? 'rotate-180' : '']"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              @click="panels.list.removed = true"
              class="p-1.5 rounded-md text-gray-400 hover:text-red-400 hover:bg-gray-700 transition-colors"
              title="Remove"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-200 ease-in"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-[800px]"
          leave-from-class="opacity-100 max-h-[800px]"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-show="panels.list.expanded" class="overflow-hidden">
            <ul class="divide-y divide-gray-700">
              <li v-for="(item, index) in listData" :key="index" class="px-6 py-3 flex items-center justify-between hover:bg-gray-750">
                <div class="flex items-center space-x-3">
                  <span
                    :class="[
                      'w-2 h-2 rounded-full',
                      item.color === 'blue' ? 'bg-blue-500' :
                      item.color === 'green' ? 'bg-green-500' :
                      item.color === 'yellow' ? 'bg-yellow-500' :
                      'bg-red-500'
                    ]"
                  ></span>
                  <span class="text-white text-sm font-medium">{{ item.title }}</span>
                </div>
                <span class="text-gray-400 text-xs">{{ item.time }}</span>
              </li>
            </ul>
          </div>
        </transition>
        <CodeBlock :code="listPanelCode" language="html" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

interface PanelState {
  expanded: boolean
  removed: boolean
}

const panels = ref<Record<string, PanelState>>({
  default: { expanded: true, removed: false },
  primary: { expanded: true, removed: false },
  success: { expanded: true, removed: false },
  warning: { expanded: true, removed: false },
  danger: { expanded: true, removed: false },
  table: { expanded: true, removed: false },
  list: { expanded: true, removed: false }
})

const tableData = [
  { id: 1, name: 'John Doe', status: 'Active', date: '2024-01-15' },
  { id: 2, name: 'Jane Smith', status: 'Pending', date: '2024-01-14' },
  { id: 3, name: 'Bob Johnson', status: 'Inactive', date: '2024-01-13' },
  { id: 4, name: 'Alice Brown', status: 'Active', date: '2024-01-12' },
  { id: 5, name: 'Charlie Wilson', status: 'Pending', date: '2024-01-11' }
]

const listData = [
  { title: 'Server CPU Usage', color: 'blue', time: '2 min ago' },
  { title: 'Memory Consumption', color: 'green', time: '5 min ago' },
  { title: 'Network Traffic', color: 'yellow', time: '10 min ago' },
  { title: 'Disk I/O Operations', color: 'red', time: '15 min ago' },
  { title: 'Active Connections', color: 'blue', time: '20 min ago' }
]

const defaultPanelCode = `<div class="bg-gray-800 rounded-lg overflow-hidden">
  <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
    <h3 class="text-lg font-semibold text-white">Default Panel</h3>
    <div class="flex items-center space-x-2">
      <button @click="expanded = !expanded">
        <svg :class="['w-4 h-4 transition-transform', expanded ? 'rotate-180' : '']">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <button @click="removed = true">
        <svg class="w-4 h-4"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
  <div v-show="expanded" class="p-6">
    Panel content here...
  </div>
</div>`

const primaryPanelCode = `<div class="bg-blue-600 rounded-lg overflow-hidden">
  <div class="flex items-center justify-between px-6 py-4 border-b border-blue-500">
    <h3 class="text-lg font-semibold text-white">Primary Panel</h3>
    <div class="flex items-center space-x-2">
      <button @click="expanded = !expanded">
        <svg :class="['w-4 h-4 transition-transform', expanded ? 'rotate-180' : '']">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <button @click="removed = true">
        <svg class="w-4 h-4"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
  <div v-show="expanded" class="p-6">
    Panel content here...
  </div>
</div>`

const successPanelCode = `<div class="bg-green-600 rounded-lg overflow-hidden">
  <div class="flex items-center justify-between px-6 py-4 border-b border-green-500">
    <h3 class="text-lg font-semibold text-white">Success Panel</h3>
    <div class="flex items-center space-x-2">
      <button @click="expanded = !expanded">
        <svg :class="['w-4 h-4 transition-transform', expanded ? 'rotate-180' : '']">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <button @click="removed = true">
        <svg class="w-4 h-4"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
  <div v-show="expanded" class="p-6">
    Panel content here...
  </div>
</div>`

const warningPanelCode = `<div class="bg-yellow-500 rounded-lg overflow-hidden">
  <div class="flex items-center justify-between px-6 py-4 border-b border-yellow-400">
    <h3 class="text-lg font-semibold text-gray-900">Warning Panel</h3>
    <div class="flex items-center space-x-2">
      <button @click="expanded = !expanded">
        <svg :class="['w-4 h-4 transition-transform', expanded ? 'rotate-180' : '']">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <button @click="removed = true">
        <svg class="w-4 h-4"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
  <div v-show="expanded" class="p-6">
    Panel content here...
  </div>
</div>`

const dangerPanelCode = `<div class="bg-red-600 rounded-lg overflow-hidden">
  <div class="flex items-center justify-between px-6 py-4 border-b border-red-500">
    <h3 class="text-lg font-semibold text-white">Danger Panel</h3>
    <div class="flex items-center space-x-2">
      <button @click="expanded = !expanded">
        <svg :class="['w-4 h-4 transition-transform', expanded ? 'rotate-180' : '']">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <button @click="removed = true">
        <svg class="w-4 h-4"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
  <div v-show="expanded" class="p-6">
    Panel content here...
  </div>
</div>`

const tablePanelCode = `<div class="bg-gray-800 rounded-lg overflow-hidden">
  <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
    <h3 class="text-lg font-semibold text-white">Panel with Table</h3>
    <div class="flex items-center space-x-2">
      <button @click="expanded = !expanded">
        <svg :class="['w-4 h-4 transition-transform', expanded ? 'rotate-180' : '']">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <button @click="removed = true">
        <svg class="w-4 h-4"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
  <table class="w-full text-sm text-left text-gray-300">
    <thead>
      <tr>
        <th class="px-6 py-3">#</th>
        <th class="px-6 py-3">Name</th>
        <th class="px-6 py-3">Status</th>
        <th class="px-6 py-3">Date</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in data" :key="row.id">
        <td class="px-6 py-3">{{ row.id }}</td>
        <td class="px-6 py-3 font-medium text-white">{{ row.name }}</td>
        <td class="px-6 py-3">
          <span :class="['px-2 py-1 rounded-full text-xs', statusClass(row.status)]">
            {{ row.status }}
          </span>
        </td>
        <td class="px-6 py-3 text-gray-400">{{ row.date }}</td>
      </tr>
    </tbody>
  </table>
</div>`

const listPanelCode = `<div class="bg-gray-800 rounded-lg overflow-hidden">
  <div class="flex items-center justify-between px-6 py-4 border-b border-gray-700">
    <h3 class="text-lg font-semibold text-white">Panel with List</h3>
    <div class="flex items-center space-x-2">
      <button @click="expanded = !expanded">
        <svg :class="['w-4 h-4 transition-transform', expanded ? 'rotate-180' : '']">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <button @click="removed = true">
        <svg class="w-4 h-4"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
  <ul class="divide-y divide-gray-700">
    <li v-for="item in items" :key="item.title"
      class="px-6 py-3 flex items-center justify-between hover:bg-gray-750">
      <div class="flex items-center space-x-3">
        <span :class="['w-2 h-2 rounded-full', dotColor(item.color)]"></span>
        <span class="text-white text-sm font-medium">{{ item.title }}</span>
      </div>
      <span class="text-gray-400 text-xs">{{ item.time }}</span>
    </li>
  </ul>
</div>`
</script>