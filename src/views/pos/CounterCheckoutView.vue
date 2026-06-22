<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()

const products = [
  { id: 1, name: 'Classic Burger', price: 8.99, category: 'Burgers' },
  { id: 2, name: 'Cheese Burger', price: 9.99, category: 'Burgers' },
  { id: 3, name: 'Margherita Pizza', price: 12.99, category: 'Pizza' },
  { id: 4, name: 'Pepperoni Pizza', price: 14.99, category: 'Pizza' },
  { id: 5, name: 'Cola', price: 2.99, category: 'Drinks' },
  { id: 6, name: 'Orange Juice', price: 3.99, category: 'Drinks' },
  { id: 7, name: 'Chocolate Cake', price: 6.99, category: 'Desserts' },
  { id: 8, name: 'Ice Cream', price: 4.99, category: 'Desserts' }
]

const cart = ref([])
const discount = ref(0)
const paymentMethod = ref('cash')

const subtotal = computed(() => cart.value.reduce((s, c) => s + c.price * c.qty, 0))
const tax = computed(() => subtotal.value * 0.08)
const total = computed(() => subtotal.value + tax.value - discount.value)

function addToCart(p) {
  const existing = cart.value.find(c => c.id === p.id)
  if (existing) existing.qty++
  else cart.value.push({ ...p, qty: 1 })
}

function removeFromCart(id) { cart.value = cart.value.filter(c => c.id !== id) }
function clearCart() { cart.value = [] }
</script>

<template>
  <div class="flex flex-col lg:flex-row gap-6">
    <!-- Products -->
    <div class="flex-1">
      <h1 class="text-xl font-semibold text-white mb-4">{{ t('pos.counterCheckout') }}</h1>
      <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
        <button v-for="p in products" :key="p.id" @click="addToCart(p)"
          class="bg-gray-800 rounded-lg p-4 text-left hover:bg-gray-700 transition-colors">
          <div class="text-sm text-white font-medium mb-1 truncate">{{ p.name }}</div>
          <div class="text-teal font-bold">${{ p.price.toFixed(2) }}</div>
        </button>
      </div>
    </div>

    <!-- Checkout Panel -->
    <div class="lg:w-80 flex-shrink-0">
      <div class="bg-gray-800 rounded-lg p-4">
        <h2 class="text-white font-medium mb-3">{{ t('pos.cart') }}</h2>

        <div v-if="cart.length === 0" class="text-center text-white/30 text-sm py-4">{{ t('pos.emptyCart') }}</div>
        <div v-else class="space-y-2 mb-4 max-h-48 overflow-y-auto">
          <div v-for="item in cart" :key="item.id" class="flex items-center justify-between text-sm">
            <div class="flex-1 min-w-0">
              <span class="text-white/70 truncate">{{ item.name }}</span>
              <span class="text-white/30"> x{{ item.qty }}</span>
            </div>
            <span class="text-white ml-2">${{ (item.price * item.qty).toFixed(2) }}</span>
            <button @click="removeFromCart(item.id)" class="ml-2 text-white/30 hover:text-red-400"><i class="fa fa-times text-xs"></i></button>
          </div>
        </div>

        <hr class="border-white/10 mb-3" />

        <div class="space-y-1 text-sm mb-4">
          <div class="flex justify-between text-white/50"><span>Subtotal</span><span class="text-white">${{ subtotal.toFixed(2) }}</span></div>
          <div class="flex justify-between text-white/50"><span>Tax (8%)</span><span class="text-white">${{ tax.toFixed(2) }}</span></div>
          <div class="flex justify-between text-white/50"><span>Discount</span><span class="text-white">-${{ discount.toFixed(2) }}</span></div>
          <hr class="border-white/10" />
          <div class="flex justify-between text-lg font-bold"><span class="text-white">{{ t('pos.total') }}</span><span class="text-teal">${{ total.toFixed(2) }}</span></div>
        </div>

        <div class="mb-3">
          <select v-model="paymentMethod" class="w-full h-9 px-3 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-teal">
            <option value="cash">Cash</option><option value="card">Credit Card</option><option value="mobile">Mobile Pay</option>
          </select>
        </div>

        <button :disabled="cart.length === 0" @click="clearCart"
          class="w-full py-3 bg-teal text-white rounded-lg font-medium text-sm hover:bg-teal/90 disabled:opacity-50 disabled:cursor-not-allowed">
          {{ t('pos.checkout') }}
        </button>
      </div>
    </div>
  </div>
</template>
