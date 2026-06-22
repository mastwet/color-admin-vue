<script setup>
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const features = [
  { icon: 'fa-bolt', title: 'Lightning Fast', desc: 'Built with Vite for instant HMR and blazing fast builds.' },
  { icon: 'fa-mobile-alt', title: 'Fully Responsive', desc: 'Looks perfect on every device from mobile to desktop.' },
  { icon: 'fa-palette', title: 'Dark & Light Mode', desc: 'Switch between beautiful dark and light themes.' },
  { icon: 'fa-code', title: 'Clean Code', desc: 'Well-structured Vue 3 composition API code.' },
  { icon: 'fa-shield-alt', title: 'Secure', desc: 'Built with security best practices in mind.' },
  { icon: 'fa-chart-bar', title: 'Rich Charts', desc: 'Multiple charting libraries for data visualization.' }
]

const pricingPlans = [
  { name: 'Free', price: '$0', period: '/mo', features: ['1 User', '5 Projects', '1GB Storage'], popular: false },
  { name: 'Pro', price: '$29', period: '/mo', features: ['10 Users', '50 Projects', '25GB Storage', 'Priority Support'], popular: true },
  { name: 'Enterprise', price: '$99', period: '/mo', features: ['Unlimited', 'Unlimited', '500GB Storage', '24/7 Support', 'Custom Domain'], popular: false }
]
</script>

<template>
  <div class="-m-6">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-6 text-center overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(20,184,166,0.1),transparent)]"></div>
      <div class="relative max-w-3xl mx-auto">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
          Build Amazing <span class="text-teal">Dashboards</span>
        </h1>
        <p class="text-white/50 text-lg mb-8 max-w-xl mx-auto">
          Color Admin is the ultimate admin template built with Vue 3, Tailwind CSS, and modern web technologies.
        </p>
        <div class="flex justify-center gap-4">
          <button class="px-8 py-3 bg-teal text-white rounded-lg font-medium hover:bg-teal/90 transition-colors">
            {{ t('landing.getStarted') }} <i class="fa fa-arrow-right ml-2"></i>
          </button>
          <button class="px-8 py-3 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors">
            {{ t('landing.learnMore') }}
          </button>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 px-6">
      <div class="max-w-5xl mx-auto">
        <h2 class="text-2xl font-bold text-white text-center mb-3">Powerful Features</h2>
        <p class="text-white/40 text-center mb-10 max-w-md mx-auto">Everything you need to build modern admin dashboards.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="f in features" :key="f.title" class="bg-gray-800 rounded-lg p-6 hover:-translate-y-1 transition-transform">
            <div class="w-12 h-12 rounded-lg bg-teal/10 flex items-center justify-center mb-4">
              <i :class="['fa', f.icon, 'text-teal text-xl']"></i>
            </div>
            <h3 class="text-white font-medium mb-2">{{ f.title }}</h3>
            <p class="text-white/40 text-sm">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="py-16 px-6 bg-white/[0.02]">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-2xl font-bold text-white text-center mb-3">Simple Pricing</h2>
        <p class="text-white/40 text-center mb-10">No hidden fees. Cancel anytime.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="plan in pricingPlans" :key="plan.name"
            class="bg-gray-800 rounded-lg p-6 text-center transition-transform hover:-translate-y-1"
            :class="plan.popular ? 'ring-2 ring-teal' : ''">
            <div v-if="plan.popular" class="bg-teal text-white text-xs inline-block px-3 py-1 rounded-full mb-4">Most Popular</div>
            <h3 class="text-white font-medium text-lg mb-1">{{ plan.name }}</h3>
            <div class="mb-6"><span class="text-3xl font-bold text-white">{{ plan.price }}</span><span class="text-white/40 text-sm">{{ plan.period }}</span></div>
            <ul class="space-y-2 mb-6 text-sm text-white/60">
              <li v-for="f in plan.features" :key="f"><i class="fa fa-check text-teal mr-2"></i>{{ f }}</li>
            </ul>
            <button class="w-full py-2.5 rounded-lg text-sm font-medium transition-colors"
              :class="plan.popular ? 'bg-teal text-white hover:bg-teal/90' : 'bg-white/10 text-white hover:bg-white/20'">
              {{ t('landing.getStarted') }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-16 px-6">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-2xl font-bold text-white mb-10">What People Say</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="i in 3" :key="i" class="bg-gray-800 rounded-lg p-6">
            <div class="flex justify-center mb-3">
              <i v-for="s in 5" :key="s" class="fa fa-star text-yellow-400 text-sm"></i>
            </div>
            <p class="text-white/50 text-sm mb-4">"Amazing template! Saved us months of development time. The code quality is excellent."</p>
            <div class="w-10 h-10 rounded-full bg-teal/20 flex items-center justify-center text-teal font-bold mx-auto mb-2">
              {{ ['J', 'M', 'A'][i-1] }}
            </div>
            <div class="text-white text-sm font-medium">{{ ['John', 'Maria', 'Alex'][i-1] }}</div>
            <div class="text-white/30 text-xs">{{ ['CEO', 'Designer', 'Developer'][i-1] }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <section class="py-8 px-6 border-t border-white/10">
      <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-1">
          <span class="bg-teal text-white text-sm font-bold px-1.5 py-0.5 rounded">Color</span>
          <span class="text-white font-bold">Admin</span>
        </div>
        <div class="flex gap-4 text-white/30 text-sm">
          <a href="#" class="hover:text-white">About</a>
          <a href="#" class="hover:text-white">Blog</a>
          <a href="#" class="hover:text-white">Contact</a>
          <a href="#" class="hover:text-white">Privacy</a>
        </div>
        <div class="flex gap-3">
          <a href="#" class="text-white/30 hover:text-teal"><i class="fab fa-twitter"></i></a>
          <a href="#" class="text-white/30 hover:text-teal"><i class="fab fa-github"></i></a>
          <a href="#" class="text-white/30 hover:text-teal"><i class="fab fa-discord"></i></a>
        </div>
      </div>
    </section>
  </div>
</template>
