<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const dateValue = ref('')
const timeValue = ref('')
const colorValue = ref('#14b8a6')
const fileValue = ref(null)
const autoInput = ref('')
const autoSuggestions = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape']
const showSuggestions = ref(false)

const filteredSuggestions = autoSuggestions.filter(s => s.toLowerCase().includes(autoInput.value.toLowerCase()))

function selectSuggestion(s) {
  autoInput.value = s
  showSuggestions.value = false
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('formPlugins.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('formPlugins.title') }}</h1>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Panel :title="t('formPlugins.datePicker')">
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-white/60 mb-1">Select Date</label>
            <input v-model="dateValue" type="date"
              class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal [color-scheme:dark]" />
          </div>
          <div v-if="dateValue" class="text-sm text-white/50">Selected: {{ dateValue }}</div>
        </div>
      </Panel>

      <Panel :title="t('formPlugins.timePicker')">
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-white/60 mb-1">Select Time</label>
            <input v-model="timeValue" type="time"
              class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal [color-scheme:dark]" />
          </div>
          <div v-if="timeValue" class="text-sm text-white/50">Selected: {{ timeValue }}</div>
        </div>
      </Panel>

      <Panel :title="t('formPlugins.colorPicker')">
        <div class="space-y-4">
          <div class="flex items-center gap-4">
            <input v-model="colorValue" type="color" class="w-12 h-12 rounded cursor-pointer border-0 bg-transparent" />
            <div>
              <div class="text-sm text-white">Selected Color</div>
              <div class="text-xs text-white/40 font-mono">{{ colorValue }}</div>
            </div>
          </div>
          <div class="flex gap-2">
            <button v-for="c in ['#14b8a6','#3b82f6','#ef4444','#f59e0b','#8b5cf6','#ec4899']" :key="c"
              @click="colorValue = c" class="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
              :style="{ backgroundColor: c }" :class="colorValue === c ? 'border-white' : 'border-transparent'"></button>
          </div>
        </div>
      </Panel>

      <Panel :title="t('formPlugins.fileUpload')">
        <div class="space-y-4">
          <div class="border-2 border-dashed border-white/10 rounded-lg p-8 text-center hover:border-teal/50 transition-colors">
            <i class="fa fa-cloud-upload-alt text-3xl text-white/20 mb-2"></i>
            <p class="text-sm text-white/40 mb-2">Drag & drop files here</p>
            <label class="inline-block px-4 py-2 bg-teal/10 text-teal text-sm rounded cursor-pointer hover:bg-teal/20 transition-colors">
              Browse Files
              <input type="file" class="hidden" @change="e => fileValue = e.target.files[0]" />
            </label>
          </div>
          <div v-if="fileValue" class="flex items-center gap-2 text-sm text-white/70 bg-white/5 rounded px-3 py-2">
            <i class="fa fa-file text-teal"></i>
            <span>{{ fileValue.name }}</span>
            <span class="text-white/30 text-xs">({{ (fileValue.size / 1024).toFixed(1) }} KB)</span>
          </div>
        </div>
      </Panel>

      <div class="xl:col-span-2">
        <Panel :title="t('formPlugins.autocomplete')">
          <div class="max-w-md relative">
            <input v-model="autoInput" @focus="showSuggestions = true" @blur="setTimeout(() => showSuggestions = false, 200)"
              type="text" class="w-full h-10 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal"
              placeholder="Type to search..." />
            <div v-if="showSuggestions && filteredSuggestions.length" class="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-white/10 rounded-lg overflow-hidden z-10 shadow-xl">
              <button v-for="s in filteredSuggestions" :key="s" @mousedown="selectSuggestion(s)"
                class="w-full px-3 py-2 text-sm text-white/70 hover:bg-white/5 text-left transition-colors">
                {{ s }}
              </button>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
