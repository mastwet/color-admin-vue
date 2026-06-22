<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const billingCycle = ref('monthly')

const plans = {
  monthly: [
    { name: 'pricing.free', price: '$0', period: '/mo', features: ['1 User', '10 Projects', '1GB Storage', 'Email Support'], popular: false },
    { name: 'pricing.pro', price: '$29', period: '/mo', features: ['10 Users', '100 Projects', '50GB Storage', 'Priority Support', 'API Access'], popular: true },
    { name: 'pricing.enterprise', price: '$99', period: '/mo', features: ['Unlimited Users', 'Unlimited Projects', '500GB Storage', '24/7 Support', 'API Access', 'Custom Domain'], popular: false }
  ],
  yearly: [
    { name: 'pricing.free', price: '$0', period: '/yr', features: ['1 User', '10 Projects', '1GB Storage', 'Email Support'], popular: false },
    { name: 'pricing.pro', price: '$290', period: '/yr', features: ['10 Users', '100 Projects', '50GB Storage', 'Priority Support', 'API Access'], popular: true },
    { name: 'pricing.enterprise', price: '$990', period: '/yr', features: ['Unlimited Users', 'Unlimited Projects', '500GB Storage', '24/7 Support', 'API Access', 'Custom Domain'], popular: false }
  ]
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('pricing.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-2 clear-right">{{ t('pricing.title') }}</h1>
    <p class="text-white/40 text-sm mb-6">Choose the plan that fits your needs.</p>

    <!-- Billing Toggle -->
    <div class="flex items-center justify-center gap-3 mb-8">
      <span class="text-sm" :class="billingCycle === 'monthly' ? 'text-white' : 'text-white/40'">{{ t('pricing.monthly') }}</span>
      <button @click="billingCycle = billingCycle === 'monthly' ? 'yearly' : 'monthly'"
        class="relative w-14 h-7 rounded-full transition-colors" :class="billingCycle === 'yearly' ? 'bg-teal' : 'bg-white/20'">
        <span class="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform" :class="{ 'translate-x-7': billingCycle === 'yearly' }"></span>
      </button>
      <span class="text-sm" :class="billingCycle === 'yearly' ? 'text-white' : 'text-white/40'">{{ t('pricing.yearly') }}</span>
    </div>

    <!-- Pricing Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      <div v-for="plan in plans[billingCycle]" :key="plan.name"
        class="bg-gray-800 rounded-lg overflow-hidden transition-transform hover:-translate-y-1"
        :class="plan.popular ? 'ring-2 ring-teal' : ''">
        <!-- Popular Badge -->
        <div v-if="plan.popular" class="bg-teal text-white text-xs text-center py-1 font-medium">
          {{ t('pricing.mostPopular') }}
        </div>

        <div class="p-6">
          <h3 class="text-white font-medium text-lg mb-1">{{ t(plan.name) }}</h3>
          <div class="mb-6">
            <span class="text-4xl font-bold text-white">{{ plan.price }}</span>
            <span class="text-white/40 text-sm">{{ plan.period }}</span>
          </div>

          <ul class="space-y-3 mb-6">
            <li v-for="f in plan.features" :key="f" class="flex items-center gap-2 text-sm text-white/60">
              <i class="fa fa-check text-teal text-xs"></i> {{ f }}
            </li>
          </ul>

          <button class="w-full py-2.5 rounded-lg text-sm font-medium transition-colors"
            :class="plan.popular ? 'bg-teal text-white hover:bg-teal/90' : 'bg-white/10 text-white hover:bg-white/20'">
            {{ t('pricing.getStarted') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
