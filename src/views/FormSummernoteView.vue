<script setup>
import Panel from '../components/ui/Panel.vue'
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">Home</a></li><li>/</li><li class="text-white/60">Summernote</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">Summernote</h1>
    <Panel>
      <div class="flex items-center gap-2 mb-4">
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20"><i class="fa fa-bold"></i></button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20"><i class="fa fa-italic"></i></button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20"><i class="fa fa-underline"></i></button>
        <div class="w-px h-6 bg-white/10"></div>
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20"><i class="fa fa-list-ul"></i></button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20"><i class="fa fa-list-ol"></i></button>
        <div class="w-px h-6 bg-white/10"></div>
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20"><i class="fa fa-image"></i></button>
        <button class="px-3 py-1.5 bg-white/10 text-white text-sm rounded hover:bg-white/20"><i class="fa fa-link"></i></button>
      </div>
      <div class="min-h-[300px] p-4 bg-white/5 border border-white/10 rounded-lg text-white/70 text-sm" contenteditable="true">
        <p>Start typing here. Summernote is a lightweight WYSIWYG editor.</p>
      </div>
    </Panel>
  </div>
</template>
