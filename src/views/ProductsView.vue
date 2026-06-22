<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const products = ref([
  { id: 1, name: 'Wireless Headphones', price: 79.99, category: 'Electronics', stock: true, rating: 4.5 },
  { id: 2, name: 'Leather Backpack', price: 129.00, category: 'Accessories', stock: true, rating: 4.8 },
  { id: 3, name: 'Smart Watch Pro', price: 249.99, category: 'Electronics', stock: false, rating: 4.2 },
  { id: 4, name: 'Running Shoes', price: 89.50, category: 'Sports', stock: true, rating: 4.6 },
  { id: 5, name: 'Coffee Maker Deluxe', price: 199.00, category: 'Home', stock: true, rating: 4.4 },
  { id: 6, name: 'Yoga Mat Premium', price: 45.00, category: 'Sports', stock: true, rating: 4.7 },
  { id: 7, name: 'Bluetooth Speaker', price: 59.99, category: 'Electronics', stock: true, rating: 4.3 },
  { id: 8, name: 'Desk Lamp LED', price: 34.99, category: 'Home', stock: false, rating: 4.1 }
])

const search = ref('')
const filtered = computed(() => products.value.filter(p => p.name.toLowerCase().includes(search.value.toLowerCase())))
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('products.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('products.title') }}</h1>

    <div class="mb-6">
      <input v-model="search" type="text" :placeholder="t('dataManagement.search')"
        class="w-full max-w-sm h-10 px-4 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal" />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <div v-for="p in filtered" :key="p.id" class="bg-gray-800 rounded-lg overflow-hidden group hover:-translate-y-1 transition-transform">
        <div class="aspect-square bg-gradient-to-br from-teal/10 to-blue-500/10 flex items-center justify-center">
          <i class="fa fa-box text-4xl text-white/20"></i>
        </div>
        <div class="p-4">
          <div class="text-xs text-white/40 mb-1">{{ p.category }}</div>
          <h3 class="text-white font-medium text-sm mb-1">{{ p.name }}</h3>
          <div class="flex items-center gap-1 mb-2">
            <i v-for="i in 5" :key="i" class="fa fa-star text-[10px]" :class="i <= Math.round(p.rating) ? 'text-yellow-400' : 'text-white/20'"></i>
            <span class="text-xs text-white/40 ml-1">{{ p.rating }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-white font-bold">${{ p.price.toFixed(2) }}</span>
            <span class="text-xs px-2 py-0.5 rounded" :class="p.stock ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'">
              {{ p.stock ? t('products.inStock') : t('products.outOfStock') }}
            </span>
          </div>
          <router-link to="/product-details" class="block mt-3 w-full py-2 text-center text-sm rounded transition-colors"
            :class="p.stock ? 'bg-teal text-white hover:bg-teal/90' : 'bg-white/10 text-white/40 cursor-not-allowed'">
            {{ p.stock ? t('products.addToCart') : t('products.viewDetails') }}
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
