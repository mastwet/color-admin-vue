<script setup>
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('emailNewsletter.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('emailNewsletter.title') }}</h1>

    <div class="max-w-2xl mx-auto bg-white rounded-lg overflow-hidden text-gray-800">
      <!-- Header Banner -->
      <div class="bg-gradient-to-r from-teal to-blue-500 p-8 text-center">
        <h1 class="text-white text-2xl font-bold mb-2"><span class="text-white/80">Color</span> Admin</h1>
        <p class="text-white/80 text-sm">Monthly Newsletter - June 2025</p>
      </div>

      <!-- Main Content -->
      <div class="p-8">
        <!-- Featured Article -->
        <div class="mb-8">
          <div class="bg-gray-100 rounded-lg h-48 flex items-center justify-center mb-4">
            <i class="fa fa-image text-4xl text-gray-300"></i>
          </div>
          <h2 class="text-xl font-bold mb-2">New Dashboard Features Released</h2>
          <p class="text-gray-600 text-sm mb-3">We are excited to announce the latest updates to our dashboard platform, including real-time analytics, customizable widgets, and improved performance.</p>
          <a href="#" class="text-teal text-sm font-medium hover:text-teal/80">Read More &rarr;</a>
        </div>

        <!-- Articles Grid -->
        <div class="grid grid-cols-2 gap-6 mb-8">
          <div>
            <div class="bg-gray-100 rounded-lg h-32 flex items-center justify-center mb-3">
              <i class="fa fa-chart-bar text-3xl text-gray-300"></i>
            </div>
            <h3 class="font-bold text-sm mb-1">Analytics Update</h3>
            <p class="text-gray-500 text-xs">New charts and reporting tools for better insights.</p>
          </div>
          <div>
            <div class="bg-gray-100 rounded-lg h-32 flex items-center justify-center mb-3">
              <i class="fa fa-shield-alt text-3xl text-gray-300"></i>
            </div>
            <h3 class="font-bold text-sm mb-1">Security Enhancements</h3>
            <p class="text-gray-500 text-xs">Two-factor authentication and improved encryption.</p>
          </div>
        </div>

        <!-- Tips Section -->
        <div class="bg-teal/5 border-l-4 border-teal p-4 rounded-r-lg mb-8">
          <h3 class="font-bold text-sm mb-1 text-teal">Pro Tip</h3>
          <p class="text-gray-600 text-sm">Use keyboard shortcuts to navigate faster. Press <kbd class="px-1.5 py-0.5 bg-gray-200 rounded text-xs">Ctrl+K</kbd> to open the command palette.</p>
        </div>

        <hr class="border-gray-200 my-6" />

        <p class="text-gray-500 text-sm">Thanks for reading! Stay tuned for next month's updates.</p>
      </div>

      <!-- Footer -->
      <div class="bg-gray-900 p-6 text-center">
        <p class="text-white/60 text-xs mb-3">You received this email because you subscribed to our newsletter.</p>
        <a href="#" class="text-teal text-xs hover:text-teal/80">Unsubscribe</a>
        <span class="text-white/30 mx-2">|</span>
        <a href="#" class="text-teal text-xs hover:text-teal/80">View in browser</a>
        <p class="text-white/30 text-xs mt-3">&copy; 2025 Color Admin. All rights reserved.</p>
      </div>
    </div>
  </div>
</template>
