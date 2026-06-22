<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()
const editorRef = ref(null)

function exec(cmd, value = null) {
  document.execCommand(cmd, false, value)
  editorRef.value?.focus()
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('formWysiwyg.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('formWysiwyg.title') }}</h1>

    <Panel no-padding>
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center gap-1 px-4 py-2 border-b border-white/10">
        <button @click="exec('bold')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10" :title="t('formWysiwyg.bold')">
          <i class="fa fa-bold text-sm"></i>
        </button>
        <button @click="exec('italic')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10" :title="t('formWysiwyg.italic')">
          <i class="fa fa-italic text-sm"></i>
        </button>
        <button @click="exec('underline')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10" :title="t('formWysiwyg.underline')">
          <i class="fa fa-underline text-sm"></i>
        </button>
        <div class="w-px h-6 bg-white/10 mx-1"></div>
        <button @click="exec('insertOrderedList')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10" :title="t('formWysiwyg.orderedList')">
          <i class="fa fa-list-ol text-sm"></i>
        </button>
        <button @click="exec('insertUnorderedList')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10" :title="t('formWysiwyg.unorderedList')">
          <i class="fa fa-list-ul text-sm"></i>
        </button>
        <div class="w-px h-6 bg-white/10 mx-1"></div>
        <button @click="exec('formatBlock', 'H1')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10 text-xs font-bold" :title="t('formWysiwyg.heading') + ' 1'">
          H1
        </button>
        <button @click="exec('formatBlock', 'H2')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10 text-xs font-bold" :title="t('formWysiwyg.heading') + ' 2'">
          H2
        </button>
        <button @click="exec('formatBlock', 'H3')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10 text-xs font-bold" :title="t('formWysiwyg.heading') + ' 3'">
          H3
        </button>
        <div class="w-px h-6 bg-white/10 mx-1"></div>
        <button @click="exec('createLink', prompt('URL:'))" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10" :title="t('formWysiwyg.link')">
          <i class="fa fa-link text-sm"></i>
        </button>
        <button @click="exec('removeFormat')" class="w-8 h-8 flex items-center justify-center rounded text-white/60 hover:text-white hover:bg-white/10" title="Clear formatting">
          <i class="fa fa-eraser text-sm"></i>
        </button>
      </div>

      <!-- Editor -->
      <div ref="editorRef" contenteditable="true"
        class="p-6 min-h-[300px] text-white/70 text-sm leading-relaxed outline-none focus:outline-none"
        style="caret-color: white;">
        <h2 class="text-white text-lg font-semibold mb-2">Welcome to the WYSIWYG Editor</h2>
        <p class="mb-2">Start typing here to edit content. Use the toolbar above to format your text.</p>
        <p>You can make text <b>bold</b>, <i>italic</i>, or <u>underlined</u>.</p>
        <ul class="list-disc ml-6 mt-2 space-y-1">
          <li>Create ordered and unordered lists</li>
          <li>Add headings of different sizes</li>
          <li>Insert links</li>
        </ul>
      </div>
    </Panel>
  </div>
</template>
