<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const tree = ref([
  {
    name: 'Documents', type: 'folder', open: true, children: [
      { name: 'Work', type: 'folder', open: false, children: [
        { name: 'report-q2.pdf', type: 'file', size: '2.4 MB', date: '2025-06-15' },
        { name: 'presentation.pptx', type: 'file', size: '5.1 MB', date: '2025-06-10' }
      ]},
      { name: 'Personal', type: 'folder', open: false, children: [
        { name: 'resume.docx', type: 'file', size: '156 KB', date: '2025-05-20' }
      ]},
      { name: 'notes.txt', type: 'file', size: '12 KB', date: '2025-06-18' }
    ]
  },
  {
    name: 'Images', type: 'folder', open: false, children: [
      { name: 'photo-001.jpg', type: 'file', size: '3.2 MB', date: '2025-06-12' },
      { name: 'screenshot.png', type: 'file', size: '856 KB', date: '2025-06-14' },
      { name: 'banner.svg', type: 'file', size: '24 KB', date: '2025-06-01' }
    ]
  },
  {
    name: 'Projects', type: 'folder', open: false, children: [
      { name: 'color-admin', type: 'folder', open: false, children: [
        { name: 'package.json', type: 'file', size: '1.2 KB', date: '2025-06-20' },
        { name: 'vite.config.js', type: 'file', size: '456 B', date: '2025-06-20' }
      ]}
    ]
  }
])

const selectedFolder = ref(tree.value[0])
const breadcrumbs = ref(['Home', 'Documents'])

function selectFolder(folder) {
  selectedFolder.value = folder
}

function getFiles(item) {
  if (item.children) {
    return item.children
  }
  return []
}

function toggleFolder(folder) {
  folder.open = !folder.open
}

const currentFiles = computed(() => {
  return selectedFolder.value.children || []
})
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('fileManager.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('fileManager.title') }}</h1>

    <div class="flex flex-col lg:flex-row gap-4">
      <!-- Folder Tree -->
      <div class="lg:w-56 flex-shrink-0">
        <Panel no-padding>
          <div class="p-3 border-b border-white/10">
            <button class="w-full px-3 py-1.5 bg-teal/10 text-teal text-sm rounded hover:bg-teal/20 transition-colors text-left">
              <i class="fa fa-folder-plus mr-2"></i>{{ t('fileManager.newFolder') }}
            </button>
          </div>
          <div class="p-2">
            <template v-for="folder in tree" :key="folder.name">
              <div>
                <button @click="toggleFolder(folder); selectFolder(folder)"
                  class="flex items-center w-full px-2 py-1.5 rounded text-sm transition-colors"
                  :class="selectedFolder === folder ? 'bg-teal/10 text-teal' : 'text-white/60 hover:text-white hover:bg-white/5'">
                  <i :class="['fa', folder.open ? 'fa-folder-open' : 'fa-folder', 'w-5 text-center mr-2 text-xs text-yellow-400']"></i>
                  <span class="flex-1 text-left">{{ folder.name }}</span>
                  <i v-if="folder.children" class="fa fa-caret-down text-[10px] text-white/30 transition-transform" :class="{ 'rotate-180': !folder.open }"></i>
                </button>
                <div v-if="folder.open && folder.children" class="ml-4">
                  <template v-for="child in folder.children" :key="child.name">
                    <button v-if="child.type === 'folder'" @click="toggleFolder(child); selectFolder(child)"
                      class="flex items-center w-full px-2 py-1 rounded text-xs transition-colors"
                      :class="selectedFolder === child ? 'bg-teal/10 text-teal' : 'text-white/50 hover:text-white hover:bg-white/5'">
                      <i :class="['fa', child.open ? 'fa-folder-open' : 'fa-folder', 'w-4 text-center mr-2 text-yellow-400']"></i>
                      {{ child.name }}
                    </button>
                    <div v-else class="flex items-center px-2 py-1 text-xs text-white/40">
                      <i class="fa fa-file w-4 text-center mr-2 text-white/20"></i>{{ child.name }}
                    </div>
                  </template>
                </div>
              </div>
            </template>
          </div>
        </Panel>
      </div>

      <!-- File List -->
      <div class="flex-1 min-w-0">
        <Panel>
          <!-- Breadcrumb & Actions -->
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-1 text-sm text-white/40">
              <span v-for="(b, i) in breadcrumbs" :key="i" class="flex items-center gap-1">
                <span v-if="i > 0" class="text-white/20">/</span>
                <span :class="i === breadcrumbs.length - 1 ? 'text-white' : 'hover:text-white cursor-pointer'">{{ b }}</span>
              </span>
            </div>
            <div class="flex gap-2">
              <button class="px-3 py-1.5 bg-white/10 text-white text-xs rounded hover:bg-white/20">
                <i class="fa fa-upload mr-1"></i>{{ t('fileManager.upload') }}
              </button>
            </div>
          </div>

          <!-- Files Table -->
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
              <thead class="text-xs text-white/40 border-b border-white/10">
                <tr>
                  <th class="pb-3 pr-4">{{ t('fileManager.name') }}</th>
                  <th class="pb-3 pr-4 w-24">{{ t('fileManager.size') }}</th>
                  <th class="pb-3 w-32">{{ t('fileManager.date') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="file in currentFiles" :key="file.name"
                  class="border-b border-white/5 hover:bg-white/[0.03] cursor-pointer"
                  @click="file.type === 'folder' ? (toggleFolder(file), selectFolder(file)) : null">
                  <td class="py-2.5 pr-4">
                    <div class="flex items-center gap-2">
                      <i :class="['fa', file.type === 'folder' ? 'fa-folder text-yellow-400' : 'fa-file text-white/30']"></i>
                      <span class="text-white/70">{{ file.name }}</span>
                    </div>
                  </td>
                  <td class="py-2.5 pr-4 text-white/40 text-xs">{{ file.size || '--' }}</td>
                  <td class="py-2.5 text-white/40 text-xs">{{ file.date || '--' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
