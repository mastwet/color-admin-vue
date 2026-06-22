<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()
const currentStep = ref(1)
const submitted = ref(false)

const form = ref({
  firstName: '', lastName: '', email: '', phone: '',
  username: '', password: '', confirmPassword: '',
  agreeTerms: false
})

const steps = [
  { num: 1, titleKey: 'formWizards.step1', icon: 'fa-user' },
  { num: 2, titleKey: 'formWizards.step2', icon: 'fa-key' },
  { num: 3, titleKey: 'formWizards.step3', icon: 'fa-check' }
]

const canNext = computed(() => {
  if (currentStep.value === 1) return form.value.firstName && form.value.lastName && form.value.email
  if (currentStep.value === 2) return form.value.username && form.value.password && form.value.password === form.value.confirmPassword
  return true
})

function next() { if (currentStep.value < 3 && canNext.value) currentStep.value++ }
function prev() { if (currentStep.value > 1) currentStep.value-- }
function submit() { submitted.value = true }
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('formWizards.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('formWizards.title') }}</h1>

    <div class="max-w-2xl">
      <!-- Step Indicator -->
      <div class="flex items-center justify-between mb-8">
        <template v-for="(step, i) in steps" :key="step.num">
          <div class="flex items-center gap-2" :class="currentStep >= step.num ? 'text-teal' : 'text-white/30'">
            <div class="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors"
              :class="currentStep >= step.num ? 'border-teal bg-teal/10' : 'border-white/20'">
              <i v-if="currentStep > step.num" class="fa fa-check text-sm"></i>
              <i v-else :class="['fa', step.icon, 'text-sm']"></i>
            </div>
            <span class="text-sm font-medium hidden sm:block">{{ t(step.titleKey) }}</span>
          </div>
          <div v-if="i < steps.length - 1" class="flex-1 h-px mx-4" :class="currentStep > step.num ? 'bg-teal' : 'bg-white/10'"></div>
        </template>
      </div>

      <Panel>
        <!-- Step 1: Personal Info -->
        <div v-if="currentStep === 1 && !submitted" class="space-y-4">
          <h3 class="text-white font-medium mb-4">{{ t('formWizards.step1') }}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm text-white/60 mb-1">First Name *</label>
              <input v-model="form.firstName" class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal" placeholder="John" />
            </div>
            <div>
              <label class="block text-sm text-white/60 mb-1">Last Name *</label>
              <input v-model="form.lastName" class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal" placeholder="Doe" />
            </div>
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">Email *</label>
            <input v-model="form.email" type="email" class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal" placeholder="john@example.com" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">Phone</label>
            <input v-model="form.phone" class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal" placeholder="+1 234 567 890" />
          </div>
        </div>

        <!-- Step 2: Account -->
        <div v-if="currentStep === 2 && !submitted" class="space-y-4">
          <h3 class="text-white font-medium mb-4">{{ t('formWizards.step2') }}</h3>
          <div>
            <label class="block text-sm text-white/60 mb-1">Username *</label>
            <input v-model="form.username" class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal" placeholder="johndoe" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">Password *</label>
            <input v-model="form.password" type="password" class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal" placeholder="Min 6 characters" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">Confirm Password *</label>
            <input v-model="form.confirmPassword" type="password" class="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal" placeholder="Re-enter password" />
            <p v-if="form.confirmPassword && form.password !== form.confirmPassword" class="text-red-400 text-xs mt-1">Passwords do not match</p>
          </div>
        </div>

        <!-- Step 3: Confirmation -->
        <div v-if="currentStep === 3 && !submitted" class="space-y-4">
          <h3 class="text-white font-medium mb-4">{{ t('formWizards.step3') }}</h3>
          <div class="bg-white/5 rounded-lg p-4 space-y-2 text-sm">
            <div class="flex justify-between"><span class="text-white/40">Name</span><span class="text-white">{{ form.firstName }} {{ form.lastName }}</span></div>
            <div class="flex justify-between"><span class="text-white/40">Email</span><span class="text-white">{{ form.email }}</span></div>
            <div class="flex justify-between"><span class="text-white/40">Phone</span><span class="text-white">{{ form.phone || '-' }}</span></div>
            <hr class="border-white/10" />
            <div class="flex justify-between"><span class="text-white/40">Username</span><span class="text-white">{{ form.username }}</span></div>
          </div>
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="form.agreeTerms" type="checkbox" class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal" />
            <span class="text-sm text-white/60">I agree to the Terms of Use</span>
          </label>
        </div>

        <!-- Success -->
        <div v-if="submitted" class="text-center py-8">
          <div class="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
            <i class="fa fa-check text-2xl text-green-400"></i>
          </div>
          <h3 class="text-white text-lg font-medium mb-2">Registration Complete!</h3>
          <p class="text-white/50 text-sm">Your account has been created successfully.</p>
        </div>

        <!-- Navigation -->
        <div v-if="!submitted" class="flex justify-between mt-6 pt-4 border-t border-white/10">
          <button v-if="currentStep > 1" @click="prev" class="px-6 py-2.5 bg-white/10 text-white text-sm rounded-lg hover:bg-white/20 transition-colors">
            <i class="fa fa-arrow-left mr-1"></i> {{ t('formWizards.previous') }}
          </button>
          <div v-else></div>
          <button v-if="currentStep < 3" @click="next" :disabled="!canNext"
            class="px-6 py-2.5 bg-teal text-white text-sm rounded-lg hover:bg-teal/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {{ t('formWizards.next') }} <i class="fa fa-arrow-right ml-1"></i>
          </button>
          <button v-else @click="submit" :disabled="!form.agreeTerms"
            class="px-6 py-2.5 bg-teal text-white text-sm rounded-lg hover:bg-teal/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {{ t('formWizards.submit') }} <i class="fa fa-check ml-1"></i>
          </button>
        </div>
      </Panel>
    </div>
  </div>
</template>
