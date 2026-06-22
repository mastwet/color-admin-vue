<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()

const categories = ['All', 'Burgers', 'Pizza', 'Drinks', 'Desserts']
const activeCategory = ref('All')

const menuItems = ref([
  { id: 1, name: 'Classic Burger', price: 8.99, category: 'Burgers', icon: 'fa-hamburger' },
  { id: 2, name: 'Cheese Burger', price: 9.99, category: 'Burgers', icon: 'fa-hamburger' },
  { id: 3, name: 'Chicken Burger', price: 10.99, category: 'Burgers', icon: 'fa-hamburger' },
  { id: 4, name: 'Margherita Pizza', price: 12.99, category: 'Pizza', icon: 'fa-pizza-slice' },
  { id: 5, name: 'Pepperoni Pizza', price: 14.99, category: 'Pizza', icon: 'fa-pizza-slice' },
  { id: 6, name: 'BBQ Chicken Pizza', price: 15.99, category: 'Pizza', icon: 'fa-pizza-slice' },
  { id: 7, name: 'Cola', price: 2.99, category: 'Drinks', icon: 'fa-glass-whiskey' },
  { id: 8, name: 'Orange Juice', price: 3.99, category: 'Drinks', icon: 'fa-glass-whiskey' },
  { id: 9, name: 'Chocolate Cake', price: 6.99, category: 'Desserts', icon: 'fa-birthday-cake' },
  { id: 10, name: 'Ice Cream', price: 4.99, category: 'Desserts', icon: 'fa-ice-cream' }
])

const filteredItems = computed(() =>
  activeCategory.value === 'All' ? menuItems.value : menuItems.value.filter(i => i.category === activeCategory.value)
)

const cart = ref([])

function addToCart(item) {
  const existing = cart.value.find(c => c.id === item.id)
  if (existing) { existing.qty++ }
  else { cart.value.push({ ...item, qty: 1 }) }
}

function removeFromCart(item) {
  const existing = cart.value.find(c => c.id === item.id)
  if (existing) {
    if (existing.qty > 1) existing.qty--
    else cart.value = cart.value.filter(c => c.id !== item.id)
  }
}

const cartTotal = computed(() => cart.value.reduce((sum, c) => sum + c.price * c.qty, 0))
const cartCount = computed(() => cart.value.reduce((sum, c) => sum + c.qty, 0))
</script>

<template>
  <div class="flex flex-col lg:flex-row -m-6 min-h-[calc(100vh-50px)]">
    <!-- Menu Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Header -->
      <div class="px-6 py-4 border-b border-white/10">
        <h1 class="text-xl font-semibold text-white">{{ t('pos.title') }}</h1>
        <div class="flex gap-2 mt-3 overflow-x-auto">
          <button v-for="cat in categories" :key="cat" @click="activeCategory = cat"
            class="px-3 py-1.5 text-sm rounded-full whitespace-nowrap transition-colors"
            :class="activeCategory === cat ? 'bg-teal text-white' : 'bg-white/10 text-white/50 hover:bg-white/20'">
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Menu Grid -->
      <div class="flex-1 overflow-y-auto p-4">
        <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
          <button v-for="item in filteredItems" :key="item.id" @click="addToCart(item)"
            class="bg-gray-800 rounded-lg p-4 text-left hover:bg-gray-700 transition-colors group">
            <div class="w-12 h-12 rounded-lg bg-teal/10 flex items-center justify-center mb-3 group-hover:bg-teal/20 transition-colors">
              <i :class="['fa', item.icon, 'text-teal text-xl']"></i>
            </div>
            <div class="text-sm text-white font-medium mb-1 truncate">{{ item.name }}</div>
            <div class="text-teal font-bold">${{ item.price.toFixed(2) }}</div>
          </button>
        </div>
      </div>
    </div>

    <!-- Cart Sidebar -->
    <div class="w-full lg:w-80 flex-shrink-0 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col bg-gray-800/50">
      <div class="px-4 py-3 border-b border-white/10 flex items-center justify-between">
        <h2 class="text-white font-medium"><i class="fa fa-shopping-cart mr-2 text-teal"></i>{{ t('pos.cart') }}</h2>
        <span class="text-xs px-2 py-0.5 rounded bg-teal/20 text-teal">{{ cartCount }}</span>
      </div>

      <div class="flex-1 overflow-y-auto p-4">
        <div v-if="cart.length === 0" class="text-center text-white/30 text-sm py-8">
          <i class="fa fa-shopping-basket text-3xl mb-2 block"></i>
          {{ t('pos.emptyCart') }}
        </div>
        <div v-else class="space-y-3">
          <div v-for="item in cart" :key="item.id" class="flex items-center gap-3 bg-white/5 rounded-lg p-3">
            <div class="flex-1 min-w-0">
              <div class="text-sm text-white truncate">{{ item.name }}</div>
              <div class="text-xs text-white/40">${{ item.price.toFixed(2) }} each</div>
            </div>
            <div class="flex items-center gap-2">
              <button @click="removeFromCart(item)" class="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20">
                <i class="fa fa-minus text-[10px]"></i>
              </button>
              <span class="text-white text-sm w-6 text-center">{{ item.qty }}</span>
              <button @click="addToCart(item)" class="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20">
                <i class="fa fa-plus text-[10px]"></i>
              </button>
            </div>
            <div class="text-white font-medium text-sm w-16 text-right">${{ (item.price * item.qty).toFixed(2) }}</div>
          </div>
        </div>
      </div>

      <!-- Cart Footer -->
      <div class="p-4 border-t border-white/10">
        <div class="flex justify-between mb-1 text-sm">
          <span class="text-white/60">Subtotal</span>
          <span class="text-white">${{ cartTotal.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between mb-3 text-sm">
          <span class="text-white/60">Tax (8%)</span>
          <span class="text-white">${{ (cartTotal * 0.08).toFixed(2) }}</span>
        </div>
        <hr class="border-white/10 mb-3" />
        <div class="flex justify-between mb-4">
          <span class="text-white font-medium">{{ t('pos.total') }}</span>
          <span class="text-teal text-xl font-bold">${{ (cartTotal * 1.08).toFixed(2) }}</span>
        </div>
        <button :disabled="cart.length === 0"
          class="w-full py-3 bg-teal text-white rounded-lg font-medium text-sm hover:bg-teal/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          {{ t('pos.checkout') }} ({{ cartCount }} items)
        </button>
      </div>
    </div>
  </div>
</template>
