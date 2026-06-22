<script setup>
import CodeBlock from './CodeBlock.vue'

const notesCode = `<template>
  <div class="space-y-3">
    <!-- Note with icon -->
    <div class="flex gap-3 bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
      <div class="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
        <i class="fab fa-facebook-f text-blue-400"></i>
      </div>
      <div>
        <h4 class="text-sm font-bold text-white mb-1">Note with icon!</h4>
        <p class="text-sm text-white/60">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    
    <!-- Note with end icon -->
    <div class="flex gap-3 bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
      <div class="flex-1 text-right">
        <h4 class="text-sm font-bold text-white mb-1">Note with end icon!</h4>
        <p class="text-sm text-white/60">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
      <div class="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
        <i class="fa fa-lightbulb text-orange-400"></i>
      </div>
    </div>
  </div>
</template>`
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
    <div class="flex items-center justify-between px-5 py-3 border-b border-white/5">
      <h4 class="text-sm font-semibold text-white">Notes</h4>
    </div>
    <div class="p-5 space-y-3">
      <!-- Note with icon -->
      <div class="flex gap-3 bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
        <div class="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
          <i class="fab fa-facebook-f text-blue-400"></i>
        </div>
        <div>
          <h4 class="text-sm font-bold text-white mb-1">Note with icon!</h4>
          <p class="text-sm text-white/60">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas id gravida libero. Etiam semper id sem a ultricies.</p>
        </div>
      </div>

      <!-- Note with end icon -->
      <div class="flex gap-3 bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
        <div class="flex-1 text-right">
          <h4 class="text-sm font-bold text-white mb-1">Note with end icon!</h4>
          <p class="text-sm text-white/60">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas id gravida libero. Etiam semper id sem a ultricies.</p>
        </div>
        <div class="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
          <i class="fa fa-lightbulb text-orange-400"></i>
        </div>
      </div>

      <!-- Note without icon -->
      <div class="bg-gray-500/10 border border-gray-500/30 rounded-lg p-4">
        <h4 class="text-sm font-bold text-white mb-1">Note without icon!</h4>
        <p class="text-sm text-white/60">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas id gravida libero. Etiam semper id sem a ultricies.</p>
      </div>
    </div>
    <CodeBlock title="Vue Code" :code="notesCode" />
  </div>
</template>
