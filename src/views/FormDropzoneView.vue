<script setup>
import { ref } from 'vue'
import Panel from '../components/ui/Panel.vue'
const files = ref([])
function handleDrop(e) {
  e.preventDefault()
  files.value.push(...Array.from(e.dataTransfer.files).map(f => ({ name: f.name, size: (f.size/1024).toFixed(1)+'KB' })))
}
function handleSelect(e) {
  files.value.push(...Array.from(e.target.files).map(f => ({ name: f.name, size: (f.size/1024).toFixed(1)+'KB' })))
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Dropzone</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Dropzone</h1>
    <Panel>
      <div @dragover.prevent @drop="handleDrop"
        class="border-2 border-dashed border-white/10 rounded-lg p-12 text-center hover:border-teal/50 transition-colors">
        <i class="fa fa-cloud-upload-alt text-5xl text-white/15 mb-4 block"></i>
        <p class="text-white/50 text-sm mb-2">Drag & drop files here or click to browse</p>
        <label class="inline-block px-6 py-2.5 bg-teal/10 text-teal text-sm rounded cursor-pointer hover:bg-teal/20">
          Browse Files
          <input type="file" multiple class="hidden" @change="handleSelect" />
        </label>
      </div>
      <div v-if="files.length" class="mt-4 space-y-2">
        <div v-for="(f,i) in files" :key="i" class="flex items-center gap-3 bg-white/5 rounded px-4 py-3">
          <i class="fa fa-file text-teal"></i>
          <span class="text-sm text-white flex-1">{{ f.name }}</span>
          <span class="text-xs text-white/40">{{ f.size }}</span>
          <button @click="files.splice(i,1)" class="text-white/30 hover:text-red-400"><i class="fa fa-times"></i></button>
        </div>
      </div>
    </Panel>
  </div>
</template>
