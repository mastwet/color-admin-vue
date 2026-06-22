<script setup>
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('emailSystem.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('emailSystem.title') }}</h1>

    <!-- Email Preview -->
    <div class="max-w-2xl mx-auto bg-white rounded-lg overflow-hidden text-gray-800">
      <!-- Header -->
      <div class="bg-gray-900 p-6 text-center">
        <h1 class="text-white text-xl font-bold"><span class="text-teal">Color</span> Admin</h1>
      </div>

      <!-- Body -->
      <div class="p-8">
        <h2 class="text-xl font-bold mb-4">Password Reset</h2>
        <p class="text-gray-600 mb-4">Hello John,</p>
        <p class="text-gray-600 mb-6">We received a request to reset your password. Click the button below to set a new password:</p>

        <div class="text-center mb-6">
          <a href="#" class="inline-block px-8 py-3 bg-teal text-white rounded-lg font-medium no-underline hover:bg-teal/90">Reset Password</a>
        </div>

        <p class="text-gray-500 text-sm mb-4">If you did not request a password reset, please ignore this email. This link will expire in 24 hours.</p>

        <hr class="border-gray-200 my-6" />

        <p class="text-gray-500 text-sm">Best Regards,<br /><strong>Color Admin Team</strong></p>
      </div>

      <!-- Footer -->
      <div class="bg-gray-100 p-6 text-center text-xs text-gray-400">
        <p>&copy; 2025 Color Admin. All rights reserved.</p>
        <p class="mt-1">123 Street Name, City, State, 12345</p>
        <div class="mt-3 flex justify-center gap-3">
          <a href="#" class="text-gray-400 hover:text-teal"><i class="fab fa-twitter"></i></a>
          <a href="#" class="text-gray-400 hover:text-teal"><i class="fab fa-facebook"></i></a>
          <a href="#" class="text-gray-400 hover:text-teal"><i class="fab fa-instagram"></i></a>
        </div>
      </div>
    </div>
  </div>
</template>
