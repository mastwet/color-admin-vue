<script setup>
import AppHeader from '../components/AppHeader.vue'
import AppSidebar from '../components/AppSidebar.vue'
import ThemePanel from '../components/ThemePanel.vue'
import ScrollTopButton from '../components/ScrollTopButton.vue'
import { ref } from 'vue'

const sidebarMinified = ref(false)
const sidebarMobileOpen = ref(false)

function toggleSidebarMinify() {
  sidebarMinified.value = !sidebarMinified.value
}

function toggleSidebarMobile() {
  sidebarMobileOpen.value = !sidebarMobileOpen.value
}
</script>

<template>
  <div class="min-h-screen bg-[#1a1d23]">
    <AppHeader @toggle-sidebar-mobile="toggleSidebarMobile" />
    <AppSidebar
      :minified="sidebarMinified"
      :mobile-open="sidebarMobileOpen"
      @toggle-minify="toggleSidebarMinify"
      @close-mobile="sidebarMobileOpen = false"
    />
    <div
      class="transition-all duration-300 pt-[50px]"
      :class="sidebarMinified ? 'lg:pl-[50px]' : 'lg:pl-[250px]'"
    >
      <div class="p-6">
        <router-view />
      </div>
    </div>
    <ThemePanel />
    <ScrollTopButton />
  </div>
</template>
