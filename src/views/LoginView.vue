<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'

const router = useRouter()
const { t } = useI18n()
const email = ref('')
const password = ref('')
const rememberMe = ref(false)

function handleLogin(e) {
  e.preventDefault()
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen flex bg-[#1a1d23]">
    <!-- Left Side - News Feed -->
    <div class="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden">
      <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('/img/login-bg.svg')"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[#1a1d23]/80 to-transparent"></div>
      <div class="relative z-10 flex flex-col justify-end p-12 xl:p-16">
        <h4 class="text-3xl xl:text-4xl font-bold text-white mb-4">
          <span class="text-teal font-normal">{{ t('login.appName').split(' ')[0] }}</span>
          {{ t('login.appName').split(' ').slice(1).join(' ') }}
        </h4>
        <p class="text-white/60 text-base xl:text-lg max-w-md leading-relaxed">
          {{ t('login.appDesc') }}
        </p>
      </div>
    </div>

    <!-- Right Side - Login Form -->
    <div class="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-6 sm:p-8 lg:p-12">
      <div class="w-full max-w-md">
        <!-- Language Switcher -->
        <div class="flex justify-end mb-8">
          <LanguageSwitcher />
        </div>

        <!-- Brand Header -->
        <div class="flex items-start justify-between mb-10">
          <div>
            <div class="flex items-center gap-1 mb-3">
              <span class="bg-teal text-white text-lg font-bold px-2 py-0.5 rounded">Color</span>
              <h1 class="text-2xl font-bold text-white m-0">Admin</h1>
            </div>
            <p class="text-white/40 text-sm">{{ t('login.brandDesc') }}</p>
          </div>
          <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0">
            <i class="fa fa-sign-in-alt text-xl sm:text-2xl text-teal"></i>
          </div>
        </div>

        <!-- Login Form -->
        <form @submit="handleLogin">
          <div class="mb-4">
            <label for="email" class="block text-sm text-white/60 mb-2">{{ t('login.email') }}</label>
            <input
              id="email"
              v-model="email"
              type="text"
              :placeholder="t('login.email')"
              class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal transition-colors"
            />
          </div>

          <div class="mb-4">
            <label for="password" class="block text-sm text-white/60 mb-2">{{ t('login.password') }}</label>
            <input
              id="password"
              v-model="password"
              type="password"
              :placeholder="t('login.password')"
              class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal transition-colors"
            />
          </div>

          <div class="mb-6">
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                v-model="rememberMe"
                type="checkbox"
                class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal focus:ring-teal focus:ring-offset-0 cursor-pointer"
              />
              <span class="text-sm text-white/60">{{ t('login.rememberMe') }}</span>
            </label>
          </div>

          <button
            type="submit"
            class="w-full h-12 bg-teal hover:bg-teal/90 text-white font-medium rounded-lg text-sm transition-colors"
          >
            {{ t('login.signIn') }}
          </button>

          <div class="mt-6 text-center text-sm text-white/40">
            {{ t('login.notMember') }}
            <a href="#" class="text-teal hover:text-teal/80 transition-colors">{{ t('login.clickHere') }}</a>
          </div>
        </form>

        <!-- Footer -->
        <div class="mt-12 pt-6 border-t border-white/5">
          <p class="text-center text-xs text-white/30">{{ t('login.copyright') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
