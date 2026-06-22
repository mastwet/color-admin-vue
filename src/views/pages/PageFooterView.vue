<script setup>
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col min-h-[calc(100vh-150px)]">
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pageOptions.footer') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pageOptions.footer') }}</h1>

    <div class="flex-1">
      <Panel title="Content Area">
        <p class="text-white/50 text-sm">This page demonstrates a page with a footer. Scroll down to see the footer section.</p>
        <div class="mt-4 space-y-4">
          <div v-for="i in 5" :key="i" class="bg-white/5 rounded-lg p-4">
            <div class="text-white text-sm font-medium">Section {{ i }}</div>
            <div class="text-white/40 text-xs mt-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</div>
          </div>
        </div>
      </Panel>
    </div>

    <!-- Footer -->
    <footer class="mt-6 py-6 border-t border-white/10 text-center">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl mx-auto">
        <div class="flex items-center gap-1">
          <span class="bg-teal text-white text-sm font-bold px-1.5 py-0.5 rounded">Color</span>
          <span class="text-white font-bold">Admin</span>
        </div>
        <div class="text-xs text-white/30">&copy; 2025 Color Admin. All rights reserved.</div>
        <div class="flex gap-3 text-white/30">
          <a href="#" class="hover:text-white"><i class="fab fa-twitter"></i></a>
          <a href="#" class="hover:text-white"><i class="fab fa-github"></i></a>
          <a href="#" class="hover:text-white"><i class="fab fa-discord"></i></a>
        </div>
      </div>
    </footer>
  </div>
</template>
