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
          <li class="text-white font-medium">Tree View</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Tree View</h1>
      <p class="text-gray-400 mt-1">A collapsible tree view component for displaying hierarchical data structures.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Basic Tree -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Basic Tree</h2>
        <p class="text-sm text-gray-400 mb-4">Click on the arrows to expand or collapse tree nodes.</p>
        <div class="space-y-1">
          <div v-for="node in basicTree" :key="node.id">
            <div
              class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
              @click="toggleNode('basic', node.id)"
            >
              <i
                v-if="node.children && node.children.length"
                class="fa text-[10px] w-4 text-center transition-transform"
                :class="isOpen('basic', node.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
              ></i>
              <span v-else class="w-4"></span>
              <i :class="node.icon" class="text-sm text-gray-500"></i>
              <span class="text-sm">{{ node.label }}</span>
            </div>
            <div v-if="node.children && node.children.length && isOpen('basic', node.id)" class="ml-6">
              <div v-for="child in node.children" :key="child.id">
                <div
                  class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  @click="toggleNode('basic', child.id)"
                >
                  <i
                    v-if="child.children && child.children.length"
                    class="fa text-[10px] w-4 text-center transition-transform"
                    :class="isOpen('basic', child.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
                  ></i>
                  <span v-else class="w-4"></span>
                  <i :class="child.icon" class="text-sm text-gray-500"></i>
                  <span class="text-sm">{{ child.label }}</span>
                </div>
                <div v-if="child.children && child.children.length && isOpen('basic', child.id)" class="ml-6">
                  <div
                    v-for="grandchild in child.children"
                    :key="grandchild.id"
                    class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  >
                    <span class="w-4"></span>
                    <i :class="grandchild.icon" class="text-sm text-gray-500"></i>
                    <span class="text-sm">{{ grandchild.label }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="basicTreeCode" title="Basic Tree" />
        </div>
      </div>

      <!-- Tree with Checkboxes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Tree with Checkboxes</h2>
        <p class="text-sm text-gray-400 mb-4">Select individual nodes or entire branches with checkboxes.</p>
        <div class="space-y-1">
          <div v-for="node in checkboxTree" :key="node.id">
            <div
              class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
              @click="toggleNode('checkbox', node.id)"
            >
              <i
                v-if="node.children && node.children.length"
                class="fa text-[10px] w-4 text-center transition-transform"
                :class="isOpen('checkbox', node.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
              ></i>
              <span v-else class="w-4"></span>
              <input
                type="checkbox"
                :checked="isChecked(node.id)"
                class="w-4 h-4 rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-800 cursor-pointer"
                @click.stop="toggleCheck(node.id)"
              />
              <span class="text-sm">{{ node.label }}</span>
            </div>
            <div v-if="node.children && node.children.length && isOpen('checkbox', node.id)" class="ml-6">
              <div v-for="child in node.children" :key="child.id">
                <div
                  class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  @click="toggleNode('checkbox', child.id)"
                >
                  <i
                    v-if="child.children && child.children.length"
                    class="fa text-[10px] w-4 text-center transition-transform"
                    :class="isOpen('checkbox', child.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
                  ></i>
                  <span v-else class="w-4"></span>
                  <input
                    type="checkbox"
                    :checked="isChecked(child.id)"
                    class="w-4 h-4 rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-800 cursor-pointer"
                    @click.stop="toggleCheck(child.id)"
                  />
                  <span class="text-sm">{{ child.label }}</span>
                </div>
                <div v-if="child.children && child.children.length && isOpen('checkbox', child.id)" class="ml-6">
                  <div
                    v-for="grandchild in child.children"
                    :key="grandchild.id"
                    class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  >
                    <span class="w-4"></span>
                    <input
                      type="checkbox"
                      :checked="isChecked(grandchild.id)"
                      class="w-4 h-4 rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-800 cursor-pointer"
                      @click.stop="toggleCheck(grandchild.id)"
                    />
                    <span class="text-sm">{{ grandchild.label }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="checkboxTreeCode" title="Tree with Checkboxes" />
        </div>
      </div>

      <!-- Tree with Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Tree with Icons</h2>
        <p class="text-sm text-gray-400 mb-4">Each node displays a contextual icon for quick identification.</p>
        <div class="space-y-1">
          <div v-for="node in iconTree" :key="node.id">
            <div
              class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
              @click="toggleNode('icon', node.id)"
            >
              <i
                v-if="node.children && node.children.length"
                class="fa text-[10px] w-4 text-center transition-transform"
                :class="isOpen('icon', node.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
              ></i>
              <span v-else class="w-4"></span>
              <i :class="node.icon" class="text-sm" :style="{ color: node.color }"></i>
              <span class="text-sm">{{ node.label }}</span>
              <span v-if="node.badge" class="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-gray-700 text-gray-400">{{ node.badge }}</span>
            </div>
            <div v-if="node.children && node.children.length && isOpen('icon', node.id)" class="ml-6">
              <div v-for="child in node.children" :key="child.id">
                <div
                  class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  @click="toggleNode('icon', child.id)"
                >
                  <i
                    v-if="child.children && child.children.length"
                    class="fa text-[10px] w-4 text-center transition-transform"
                    :class="isOpen('icon', child.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
                  ></i>
                  <span v-else class="w-4"></span>
                  <i :class="child.icon" class="text-sm" :style="{ color: child.color }"></i>
                  <span class="text-sm">{{ child.label }}</span>
                  <span v-if="child.badge" class="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-gray-700 text-gray-400">{{ child.badge }}</span>
                </div>
                <div v-if="child.children && child.children.length && isOpen('icon', child.id)" class="ml-6">
                  <div
                    v-for="grandchild in child.children"
                    :key="grandchild.id"
                    class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  >
                    <span class="w-4"></span>
                    <i :class="grandchild.icon" class="text-sm" :style="{ color: grandchild.color }"></i>
                    <span class="text-sm">{{ grandchild.label }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconTreeCode" title="Tree with Icons" />
        </div>
      </div>

      <!-- File System Tree -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">File System Example</h2>
        <p class="text-sm text-gray-400 mb-4">A practical example of a file browser tree with mixed node types.</p>
        <div class="space-y-1">
          <div v-for="node in fileTree" :key="node.id">
            <div
              class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
              @click="toggleNode('file', node.id)"
            >
              <i
                v-if="node.type === 'folder'"
                class="fa text-[10px] w-4 text-center transition-transform"
                :class="isOpen('file', node.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
              ></i>
              <span v-else class="w-4"></span>
              <i
                :class="node.type === 'folder' ? (isOpen('file', node.id) ? 'fa fa-folder-open' : 'fa fa-folder') : fileIcon(node.ext)"
                class="text-sm"
                :style="{ color: node.type === 'folder' ? '#eab308' : fileColor(node.ext) }"
              ></i>
              <span class="text-sm">{{ node.label }}</span>
              <span v-if="node.size" class="ml-auto text-[10px] text-gray-500">{{ node.size }}</span>
            </div>
            <div v-if="node.children && node.children.length && isOpen('file', node.id)" class="ml-6">
              <div v-for="child in node.children" :key="child.id">
                <div
                  class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  @click="toggleNode('file', child.id)"
                >
                  <i
                    v-if="child.type === 'folder'"
                    class="fa text-[10px] w-4 text-center transition-transform"
                    :class="isOpen('file', child.id) ? 'fa-chevron-down' : 'fa-chevron-right'"
                  ></i>
                  <span v-else class="w-4"></span>
                  <i
                    :class="child.type === 'folder' ? (isOpen('file', child.id) ? 'fa fa-folder-open' : 'fa fa-folder') : fileIcon(child.ext)"
                    class="text-sm"
                    :style="{ color: child.type === 'folder' ? '#eab308' : fileColor(child.ext) }"
                  ></i>
                  <span class="text-sm">{{ child.label }}</span>
                  <span v-if="child.size" class="ml-auto text-[10px] text-gray-500">{{ child.size }}</span>
                </div>
                <div v-if="child.children && child.children.length && isOpen('file', child.id)" class="ml-6">
                  <div
                    v-for="grandchild in child.children"
                    :key="grandchild.id"
                    class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50 cursor-pointer text-gray-300 hover:text-white transition-colors"
                  >
                    <span class="w-4"></span>
                    <i :class="fileIcon(grandchild.ext)" class="text-sm" :style="{ color: fileColor(grandchild.ext) }"></i>
                    <span class="text-sm">{{ grandchild.label }}</span>
                    <span v-if="grandchild.size" class="ml-auto text-[10px] text-gray-500">{{ grandchild.size }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="fileTreeCode" title="File System Tree" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

interface TreeNode {
  id: string
  label: string
  icon?: string
  color?: string
  badge?: string
  type?: string
  ext?: string
  size?: string
  children?: TreeNode[]
}

const openNodes = ref<Set<string>>(new Set())
const checkedNodes = ref<Set<string>>(new Set())

function toggleNode(tree: string, id: string) {
  const key = `${tree}:${id}`
  if (openNodes.value.has(key)) {
    openNodes.value.delete(key)
  } else {
    openNodes.value.add(key)
  }
}

function isOpen(tree: string, id: string): boolean {
  return openNodes.value.has(`${tree}:${id}`)
}

function toggleCheck(id: string) {
  if (checkedNodes.value.has(id)) {
    checkedNodes.value.delete(id)
  } else {
    checkedNodes.value.add(id)
  }
}

function isChecked(id: string): boolean {
  return checkedNodes.value.has(id)
}

function fileIcon(ext?: string): string {
  const icons: Record<string, string> = {
    js: 'fab fa-js text-yellow-400',
    ts: 'fab fa-js text-blue-400',
    vue: 'fab fa-vuejs text-green-400',
    html: 'fab fa-html5 text-orange-400',
    css: 'fab fa-css3-alt text-blue-400',
    json: 'fa fa-code text-yellow-500',
    md: 'fa fa-file-alt text-gray-400',
    png: 'fa fa-file-image text-purple-400',
    svg: 'fa fa-file-image text-purple-400',
  }
  return icons[ext || ''] || 'fa fa-file text-gray-400'
}

function fileColor(ext?: string): string {
  const colors: Record<string, string> = {
    js: '#eab308',
    ts: '#3b82f6',
    vue: '#22c55e',
    html: '#f97316',
    css: '#3b82f6',
    json: '#eab308',
    md: '#9ca3af',
    png: '#a855f7',
    svg: '#a855f7',
  }
  return colors[ext || ''] || '#9ca3af'
}

const basicTree: TreeNode[] = [
  {
    id: 'b1',
    label: 'Documents',
    icon: 'fa fa-folder',
    children: [
      {
        id: 'b1-1',
        label: 'Work',
        icon: 'fa fa-briefcase',
        children: [
          { id: 'b1-1-1', label: 'Report.docx', icon: 'fa fa-file-word' },
          { id: 'b1-1-2', label: 'Presentation.pptx', icon: 'fa fa-file-powerpoint' },
        ],
      },
      {
        id: 'b1-2',
        label: 'Personal',
        icon: 'fa fa-user',
        children: [
          { id: 'b1-2-1', label: 'Resume.pdf', icon: 'fa fa-file-pdf' },
        ],
      },
    ],
  },
  {
    id: 'b2',
    label: 'Downloads',
    icon: 'fa fa-download',
    children: [
      { id: 'b2-1', label: 'setup.exe', icon: 'fa fa-cog' },
      { id: 'b2-2', label: 'photo.jpg', icon: 'fa fa-file-image' },
    ],
  },
  { id: 'b3', label: 'Music', icon: 'fa fa-music' },
]

const checkboxTree: TreeNode[] = [
  {
    id: 'c1',
    label: 'Permissions',
    children: [
      {
        id: 'c1-1',
        label: 'Read',
        children: [
          { id: 'c1-1-1', label: 'View files' },
          { id: 'c1-1-2', label: 'View metadata' },
        ],
      },
      {
        id: 'c1-2',
        label: 'Write',
        children: [
          { id: 'c1-2-1', label: 'Create files' },
          { id: 'c1-2-2', label: 'Edit files' },
          { id: 'c1-2-3', label: 'Delete files' },
        ],
      },
      {
        id: 'c1-3',
        label: 'Admin',
        children: [
          { id: 'c1-3-1', label: 'Manage users' },
          { id: 'c1-3-2', label: 'Manage roles' },
        ],
      },
    ],
  },
  {
    id: 'c2',
    label: 'Notifications',
    children: [
      { id: 'c2-1', label: 'Email' },
      { id: 'c2-2', label: 'SMS' },
      { id: 'c2-3', label: 'Push' },
    ],
  },
]

const iconTree: TreeNode[] = [
  {
    id: 'i1',
    label: 'Dashboard',
    icon: 'fa fa-tachometer-alt',
    color: '#3b82f6',
    badge: 'New',
    children: [
      { id: 'i1-1', label: 'Analytics', icon: 'fa fa-chart-line', color: '#22c55e' },
      { id: 'i1-2', label: 'Reports', icon: 'fa fa-chart-bar', color: '#eab308' },
      { id: 'i1-3', label: 'Activity', icon: 'fa fa-stream', color: '#a855f7' },
    ],
  },
  {
    id: 'i2',
    label: 'Users',
    icon: 'fa fa-users',
    color: '#22c55e',
    badge: '24',
    children: [
      { id: 'i2-1', label: 'Active', icon: 'fa fa-user-check', color: '#22c55e', badge: '18' },
      { id: 'i2-2', label: 'Inactive', icon: 'fa fa-user-clock', color: '#f97316', badge: '6' },
    ],
  },
  {
    id: 'i3',
    label: 'Settings',
    icon: 'fa fa-cog',
    color: '#9ca3af',
    children: [
      { id: 'i3-1', label: 'General', icon: 'fa fa-sliders-h', color: '#9ca3af' },
      { id: 'i3-2', label: 'Security', icon: 'fa fa-shield-alt', color: '#ef4444' },
      { id: 'i3-3', label: 'Billing', icon: 'fa fa-credit-card', color: '#eab308' },
    ],
  },
]

const fileTree: TreeNode[] = [
  {
    id: 'f1',
    label: 'src',
    type: 'folder',
    children: [
      {
        id: 'f1-1',
        label: 'components',
        type: 'folder',
        children: [
          { id: 'f1-1-1', label: 'Header.vue', type: 'file', ext: 'vue', size: '2.1 KB' },
          { id: 'f1-1-2', label: 'Sidebar.vue', type: 'file', ext: 'vue', size: '3.4 KB' },
          { id: 'f1-1-3', label: 'Button.tsx', type: 'file', ext: 'ts', size: '1.2 KB' },
        ],
      },
      {
        id: 'f1-2',
        label: 'views',
        type: 'folder',
        children: [
          { id: 'f1-2-1', label: 'Home.vue', type: 'file', ext: 'vue', size: '4.5 KB' },
          { id: 'f1-2-2', label: 'About.vue', type: 'file', ext: 'vue', size: '1.8 KB' },
        ],
      },
      { id: 'f1-3', label: 'App.vue', type: 'file', ext: 'vue', size: '0.8 KB' },
      { id: 'f1-4', label: 'main.ts', type: 'file', ext: 'ts', size: '0.3 KB' },
    ],
  },
  {
    id: 'f2',
    label: 'public',
    type: 'folder',
    children: [
      { id: 'f2-1', label: 'index.html', type: 'file', ext: 'html', size: '0.5 KB' },
      { id: 'f2-2', label: 'favicon.png', type: 'file', ext: 'png', size: '4.2 KB' },
    ],
  },
  { id: 'f3', label: 'package.json', type: 'file', ext: 'json', size: '1.1 KB' },
  { id: 'f4', label: 'tsconfig.json', type: 'file', ext: 'json', size: '0.6 KB' },
  { id: 'f5', label: 'README.md', type: 'file', ext: 'md', size: '2.3 KB' },
]

const basicTreeCode = `const tree = [
  {
    id: '1',
    label: 'Documents',
    icon: 'fa fa-folder',
    children: [
      { id: '1-1', label: 'Report.docx', icon: 'fa fa-file-word' },
      { id: '1-2', label: 'Resume.pdf', icon: 'fa fa-file-pdf' },
    ],
  },
  { id: '2', label: 'Music', icon: 'fa fa-music' },
]

// Toggle expand/collapse
function toggleNode(id) {
  openNodes.has(id) ? openNodes.delete(id) : openNodes.add(id)
}`

const checkboxTreeCode = `<!-- Checkbox tree node -->
<div class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-700/50">
  <input type="checkbox" :checked="isChecked(node.id)"
    class="w-4 h-4 rounded border-gray-600 bg-gray-700 text-blue-500"
    @click.stop="toggleCheck(node.id)" />
  <span class="text-sm">{{ node.label }}</span>
</div>

// Toggle checkbox state
function toggleCheck(id) {
  checkedNodes.has(id) ? checkedNodes.delete(id) : checkedNodes.add(id)
}`

const iconTreeCode = `const tree = [
  {
    id: '1',
    label: 'Dashboard',
    icon: 'fa fa-tachometer-alt',
    color: '#3b82f6',
    badge: 'New',
    children: [
      { id: '1-1', label: 'Analytics', icon: 'fa fa-chart-line' },
    ],
  },
]

// Render icon with custom color
<i :class="node.icon" :style="{ color: node.color }"></i>
<span v-if="node.badge" class="ml-auto text-[10px] px-1.5 py-0.5 rounded-full">
  {{ node.badge }}
</span>`

const fileTreeCode = `const fileTree = [
  {
    id: '1',
    label: 'src',
    type: 'folder',
    children: [
      { id: '1-1', label: 'App.vue', type: 'file', ext: 'vue', size: '0.8 KB' },
      { id: '1-2', label: 'main.ts', type: 'file', ext: 'ts', size: '0.3 KB' },
    ],
  },
]

// Dynamic file icon based on extension
function fileIcon(ext) {
  const icons = {
    js: 'fab fa-js', vue: 'fab fa-vuejs',
    html: 'fab fa-html5', css: 'fab fa-css3-alt',
  }
  return icons[ext] || 'fa fa-file'
}`
</script>
