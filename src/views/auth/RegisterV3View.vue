<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../../composables/useI18n'
import LanguageSwitcher from '../../components/LanguageSwitcher.vue'

const router = useRouter()
const { t } = useI18n()
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreeTerms = ref(false)

function handleRegister(e) {
  e.preventDefault()
  router.push('/login-v3')
}
</script>

<template>
  <div class="min-h-screen bg-[#1a1d23] flex">
    <!-- Left panel -->
    <div class="hidden lg:flex lg:w-1/2 bg-teal/10 items-center justify-center p-12">
      <div class="text-center max-w-md">
        <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-teal/20 flex items-center justify-center">
          <i class="fa fa-user-plus text-4xl text-teal"></i>
        </div>
        <h2 class="text-2xl font-bold text-white mb-3">{{ t('register.createAccount') }}</h2>
        <p class="text-white/50">{{ t('login.appDesc') }}</p>
      </div>
    </div>

    <!-- Right form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-6">
      <div class="w-full max-w-md">
        <div class="flex justify-end mb-8">
          <LanguageSwitcher />
        </div>

        <div class="mb-8">
          <div class="flex items-center gap-1 mb-2">
            <span class="bg-teal text-white text-lg font-bold px-2 py-0.5 rounded">Color</span>
            <h1 class="text-2xl font-bold text-white m-0">Admin</h1>
          </div>
          <p class="text-white/40 text-sm">{{ t('register.createAccount') }}</p>
        </div>

        <form @submit="handleRegister">
          <div class="mb-4">
            <label class="block text-sm text-white/60 mb-2">Name</label>
            <input v-model="name" type="text" placeholder="Name"
              class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal transition-colors" />
          </div>
          <div class="mb-4">
            <label class="block text-sm text-white/60 mb-2">{{ t('login.email') }}</label>
            <input v-model="email" type="text" :placeholder="t('login.email')"
              class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal transition-colors" />
          </div>
          <div class="mb-4">
            <label class="block text-sm text-white/60 mb-2">{{ t('login.password') }}</label>
            <input v-model="password" type="password" :placeholder="t('login.password')"
              class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal transition-colors" />
          </div>
          <div class="mb-4">
            <label class="block text-sm text-white/60 mb-2">Confirm Password</label>
            <input v-model="confirmPassword" type="password" placeholder="Confirm Password"
              class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal transition-colors" />
          </div>
          <div class="mb-6">
            <label class="flex items-start gap-2 cursor-pointer">
              <input v-model="agreeTerms" type="checkbox" class="w-4 h-4 mt-0.5 rounded border-white/20 bg-white/5 text-teal focus:ring-teal" />
              <span class="text-sm text-white/60">{{ t('register.agreeTerms') }}</span>
            </label>
          </div>
          <button type="submit" class="w-full h-12 bg-teal hover:bg-teal/90 text-white font-medium rounded-lg text-sm transition-colors">
            {{ t('register.createAccount') }}
          </button>
        </form>

        <div class="mt-6 text-center text-sm text-white/40">
          {{ t('register.alreadyMember') }}
          <router-link to="/login-v3" class="text-teal hover:text-teal/80">{{ t('register.signIn') }}</router-link>
        </div>

        <p class="text-center text-xs text-white/30 mt-12">{{ t('login.copyright') }}</p>
      </div>
    </div>
  </div>
</template>
