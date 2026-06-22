<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()
const submitted = ref(false)

const form = reactive({ name: '', email: '', password: '', confirmPassword: '', url: '', phone: '' })
const errors = reactive({ name: '', email: '', password: '', confirmPassword: '', url: '', phone: '' })
const touched = reactive({ name: false, email: false, password: false, confirmPassword: false, url: false, phone: false })

function validate(field) {
  touched[field] = true
  errors.name = !form.name ? t('formValidation.required') : ''
  errors.email = !form.email ? t('formValidation.required') : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? t('formValidation.invalidEmail') : ''
  errors.password = !form.password ? t('formValidation.required') : form.password.length < 6 ? 'Min 6 characters' : ''
  errors.confirmPassword = !form.confirmPassword ? t('formValidation.required') : form.confirmPassword !== form.password ? t('formValidation.passwordMismatch') : ''
  errors.url = form.url && !/^https?:\/\/.+/.test(form.url) ? 'Enter a valid URL' : ''
  errors.phone = form.phone && !/^[\d\s\-+()]+$/.test(form.phone) ? 'Enter a valid phone' : ''
}

function validateAll() {
  ['name', 'email', 'password', 'confirmPassword', 'url', 'phone'].forEach(validate)
  return !errors.name && !errors.email && !errors.password && !errors.confirmPassword && !errors.url && !errors.phone
}

function handleSubmit() {
  if (validateAll()) submitted.value = true
}

function inputClass(field) {
  const base = 'w-full h-12 px-4 bg-white/5 border rounded-lg text-white text-sm focus:outline-none transition-colors placeholder-white/30'
  if (touched[field] && errors[field]) return base + ' border-red-500 focus:border-red-500'
  if (touched[field] && !errors[field] && form[field]) return base + ' border-green-500 focus:border-green-500'
  return base + ' border-white/10 focus:border-teal'
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('formValidation.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('formValidation.title') }}</h1>

    <!-- Success Message -->
    <div v-if="submitted" class="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6 flex items-center gap-3">
      <i class="fa fa-check-circle text-green-400 text-lg"></i>
      <span class="text-green-400 text-sm">{{ t('formValidation.success') }}</span>
      <button @click="submitted = false" class="ml-auto text-green-400/60 hover:text-green-400"><i class="fa fa-times"></i></button>
    </div>

    <div class="max-w-2xl">
      <Panel :title="t('formValidation.title')">
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Name -->
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formValidation.name') }} *</label>
            <input v-model="form.name" @blur="validate('name')" :class="inputClass('name')" placeholder="John Doe" />
            <p v-if="touched.name && errors.name" class="text-red-400 text-xs mt-1">{{ errors.name }}</p>
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formValidation.email') }} *</label>
            <input v-model="form.email" @blur="validate('email')" type="email" :class="inputClass('email')" placeholder="john@example.com" />
            <p v-if="touched.email && errors.email" class="text-red-400 text-xs mt-1">{{ errors.email }}</p>
          </div>

          <!-- Password -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm text-white/60 mb-1">{{ t('formValidation.password') }} *</label>
              <input v-model="form.password" @blur="validate('password')" type="password" :class="inputClass('password')" placeholder="Min 6 characters" />
              <p v-if="touched.password && errors.password" class="text-red-400 text-xs mt-1">{{ errors.password }}</p>
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-1">{{ t('formValidation.confirmPassword') }} *</label>
              <input v-model="form.confirmPassword" @blur="validate('confirmPassword')" type="password" :class="inputClass('confirmPassword')" placeholder="Re-enter password" />
              <p v-if="touched.confirmPassword && errors.confirmPassword" class="text-red-400 text-xs mt-1">{{ errors.confirmPassword }}</p>
            </div>
          </div>

          <!-- URL -->
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formValidation.url') }}</label>
            <input v-model="form.url" @blur="validate('url')" :class="inputClass('url')" placeholder="https://example.com" />
            <p v-if="touched.url && errors.url" class="text-red-400 text-xs mt-1">{{ errors.url }}</p>
          </div>

          <!-- Phone -->
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formValidation.phone') }}</label>
            <input v-model="form.phone" @blur="validate('phone')" :class="inputClass('phone')" placeholder="+1 234 567 890" />
            <p v-if="touched.phone && errors.phone" class="text-red-400 text-xs mt-1">{{ errors.phone }}</p>
          </div>

          <button type="submit" class="w-full h-12 bg-teal hover:bg-teal/90 text-white font-medium rounded-lg text-sm transition-colors">
            {{ t('formValidation.submit') }}
          </button>
        </form>
      </Panel>
    </div>
  </div>
</template>
