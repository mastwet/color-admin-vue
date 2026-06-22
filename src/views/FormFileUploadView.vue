<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()
const files = ref([])

function handleDrop(e) {
  e.preventDefault()
  const dropped = Array.from(e.dataTransfer.files).map(f => ({
    name: f.name, size: (f.size / 1024).toFixed(1) + ' KB', type: f.type || 'unknown', progress: 100
  }))
  files.value.push(...dropped)
}

function handleFileSelect(e) {
  const selected = Array.from(e.target.files).map(f => ({
    name: f.name, size: (f.size / 1024).toFixed(1) + ' KB', type: f.type || 'unknown', progress: 100
  }))
  files.value.push(...selected)
}

function removeFile(i) { files.value.splice(i, 1) }
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('formFileUpload.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('formFileUpload.title') }}</h1>

    <Panel>
      <!-- Drop Zone -->
      <div @dragover.prevent @drop="handleDrop"
        class="border-2 border-dashed border-white/10 rounded-lg p-12 text-center hover:border-teal/50 transition-colors cursor-pointer">
        <i class="fa fa-cloud-upload-alt text-5xl text-white/15 mb-4 block"></i>
        <p class="text-white/50 text-sm mb-2">{{ t('formFileUpload.dragDrop') }}</p>
        <label class="inline-block px-6 py-2.5 bg-teal/10 text-teal text-sm rounded cursor-pointer hover:bg-teal/20 transition-colors">
          {{ t('formFileUpload.browse') }}
          <input type="file" multiple class="hidden" @change="handleFileSelect" />
        </label>
      </div>

      <!-- File List -->
      <div v-if="files.length" class="mt-4 space-y-2">
        <div v-for="(f, i) in files" :key="i" class="flex items-center gap-3 bg-white/5 rounded-lg px-4 py-3">
          <i class="fa fa-file text-teal"></i>
          <div class="flex-1 min-w-0">
            <div class="text-sm text-white truncate">{{ f.name }}</div>
            <div class="text-xs text-white/40">{{ f.size }}</div>
          </div>
          <div class="w-32">
            <div class="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="h-full bg-teal rounded-full" :style="{ width: f.progress + '%' }"></div>
            </div>
          </div>
          <button @click="removeFile(i)" class="text-white/30 hover:text-red-400 transition-colors">
            <i class="fa fa-times"></i>
          </button>
        </div>
      </div>
    </Panel>
  </div>
</template>
