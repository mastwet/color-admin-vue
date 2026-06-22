<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()
const qty = ref(1)
const activeTab = ref('description')

const product = {
  name: 'Wireless Headphones Pro',
  price: 79.99,
  rating: 4.5,
  reviews: 128,
  stock: true,
  category: 'Electronics',
  sku: 'WH-PRO-001',
  description: 'Experience premium sound quality with our Wireless Headphones Pro. Featuring advanced noise cancellation technology, 30-hour battery life, and ultra-comfortable memory foam ear cushions. Perfect for music lovers, gamers, and professionals.',
  specs: [
    { label: 'Driver Size', value: '40mm' },
    { label: 'Frequency Response', value: '20Hz - 20kHz' },
    { label: 'Battery Life', value: '30 hours' },
    { label: 'Charging Time', value: '2 hours' },
    { label: 'Weight', value: '250g' },
    { label: 'Connectivity', value: 'Bluetooth 5.2' }
  ]
}

const related = [
  { id: 2, name: 'Bluetooth Speaker', price: 59.99 },
  { id: 3, name: 'Wireless Earbuds', price: 49.99 },
  { id: 4, name: 'Headphone Stand', price: 24.99 }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('productDetails.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('productDetails.title') }}</h1>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Product Image -->
      <div class="bg-gray-800 rounded-lg aspect-square flex items-center justify-center">
        <i class="fa fa-headphones text-8xl text-white/10"></i>
      </div>

      <!-- Product Info -->
      <div>
        <div class="text-xs text-white/40 mb-1">{{ product.category }}</div>
        <h2 class="text-2xl font-bold text-white mb-2">{{ product.name }}</h2>
        <div class="flex items-center gap-2 mb-4">
          <div class="flex gap-0.5">
            <i v-for="i in 5" :key="i" class="fa fa-star text-sm" :class="i <= Math.round(product.rating) ? 'text-yellow-400' : 'text-white/20'"></i>
          </div>
          <span class="text-sm text-white/40">{{ product.reviews }} {{ t('productDetails.reviews') }}</span>
        </div>
        <div class="text-3xl font-bold text-teal mb-4">${{ product.price.toFixed(2) }}</div>
        <div class="text-sm text-white/60 mb-6 leading-relaxed">{{ product.description }}</div>

        <div class="flex items-center gap-3 mb-6">
          <span class="text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400">{{ t('products.inStock') }}</span>
          <span class="text-xs text-white/40">SKU: {{ product.sku }}</span>
        </div>

        <div class="flex items-center gap-4 mb-6">
          <div class="flex items-center bg-white/5 rounded-lg border border-white/10">
            <button @click="qty = Math.max(1, qty - 1)" class="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white"><i class="fa fa-minus text-xs"></i></button>
            <span class="w-12 text-center text-white text-sm">{{ qty }}</span>
            <button @click="qty++" class="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white"><i class="fa fa-plus text-xs"></i></button>
          </div>
          <button class="flex-1 h-10 bg-teal text-white rounded-lg hover:bg-teal/90 transition-colors text-sm font-medium">
            <i class="fa fa-shopping-cart mr-2"></i> {{ t('products.addToCart') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <Panel no-padding>
      <div class="flex border-b border-white/10">
        <button v-for="tab in ['description', 'specifications', 'reviews']" :key="tab" @click="activeTab = tab"
          class="px-6 py-3 text-sm font-medium border-b-2 transition-colors capitalize"
          :class="activeTab === tab ? 'text-teal border-teal' : 'text-white/50 border-transparent hover:text-white/80'">
          {{ t('productDetails.' + tab) }}
        </button>
      </div>
      <div class="p-6">
        <div v-if="activeTab === 'description'" class="text-sm text-white/70 leading-relaxed">{{ product.description }}</div>
        <div v-if="activeTab === 'specifications'" class="space-y-2">
          <div v-for="s in product.specs" :key="s.label" class="flex justify-between text-sm py-2 border-b border-white/5">
            <span class="text-white/40">{{ s.label }}</span><span class="text-white">{{ s.value }}</span>
          </div>
        </div>
        <div v-if="activeTab === 'reviews'" class="text-sm text-white/50">No reviews yet.</div>
      </div>
    </Panel>

    <!-- Related Products -->
    <h3 class="text-lg font-semibold text-white mt-8 mb-4">{{ t('productDetails.relatedProducts') }}</h3>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div v-for="r in related" :key="r.id" class="bg-gray-800 rounded-lg p-4 flex items-center gap-3">
        <div class="w-12 h-12 bg-white/5 rounded flex items-center justify-center"><i class="fa fa-box text-white/20"></i></div>
        <div class="flex-1"><div class="text-sm text-white">{{ r.name }}</div><div class="text-teal font-bold">${{ r.price.toFixed(2) }}</div></div>
      </div>
    </div>
  </div>
</template>
