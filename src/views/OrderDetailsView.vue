<script setup>
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const order = {
  id: 'ORD-001', date: '2025-06-20', status: 'completed',
  customer: 'John Smith', email: 'john@example.com', phone: '+1 234 567 890',
  address: '123 Street Name, San Francisco, CA 94103',
  payment: 'Visa ending in 4242',
  items: [
    { name: 'Color Admin License', qty: 1, price: 29.00 },
    { name: 'Extended Support (6 months)', qty: 1, price: 49.00 },
    { name: 'Premium Template Pack', qty: 2, price: 19.50 }
  ]
}
const subtotal = order.items.reduce((s, i) => s + i.price * i.qty, 0)
const shipping = 5.00
const tax = Math.round(subtotal * 0.08 * 100) / 100
const total = subtotal + shipping + tax
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('orderDetails.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('orderDetails.title') }}</h1>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div class="xl:col-span-2 space-y-6">
        <Panel :title="t('orderDetails.orderInfo')">
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div><span class="text-white/40">{{ t('orders.orderId') }}:</span> <span class="text-white">{{ order.id }}</span></div>
            <div><span class="text-white/40">{{ t('orders.date') }}:</span> <span class="text-white">{{ order.date }}</span></div>
            <div><span class="text-white/40">{{ t('orders.customer') }}:</span> <span class="text-white">{{ order.customer }}</span></div>
            <div><span class="text-white/40">{{ t('orders.status') }}:</span> <span class="px-2 py-0.5 text-xs rounded bg-green-500/20 text-green-400 capitalize">{{ order.status }}</span></div>
          </div>
        </Panel>

        <Panel :title="t('orderDetails.orderItems')">
          <table class="w-full text-sm text-left">
            <thead class="text-xs text-white/40 border-b border-white/10">
              <tr><th class="pb-3">Product</th><th class="pb-3 text-center">Qty</th><th class="pb-3 text-right">Price</th><th class="pb-3 text-right">Total</th></tr>
            </thead>
            <tbody>
              <tr v-for="item in order.items" :key="item.name" class="border-b border-white/5">
                <td class="py-3 text-white">{{ item.name }}</td>
                <td class="py-3 text-center text-white/70">{{ item.qty }}</td>
                <td class="py-3 text-right text-white/70">${{ item.price.toFixed(2) }}</td>
                <td class="py-3 text-right text-white">${{ (item.price * item.qty).toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </Panel>
      </div>

      <div class="space-y-6">
        <Panel :title="t('orderDetails.shippingAddress')">
          <div class="text-sm text-white/70">
            <div class="text-white font-medium">{{ order.customer }}</div>
            <div>{{ order.address }}</div>
            <div class="mt-1">{{ order.email }}</div>
            <div>{{ order.phone }}</div>
          </div>
        </Panel>

        <Panel :title="t('orderDetails.paymentMethod')">
          <div class="flex items-center gap-2 text-sm text-white/70">
            <i class="fa fa-credit-card text-white/40"></i> {{ order.payment }}
          </div>
        </Panel>

        <Panel :title="t('orderDetails.orderSummary')">
          <div class="space-y-2 text-sm">
            <div class="flex justify-between text-white/60"><span>{{ t('orderDetails.subtotal') }}</span><span class="text-white">${{ subtotal.toFixed(2) }}</span></div>
            <div class="flex justify-between text-white/60"><span>{{ t('orderDetails.shipping') }}</span><span class="text-white">${{ shipping.toFixed(2) }}</span></div>
            <div class="flex justify-between text-white/60"><span>{{ t('orderDetails.tax') }}</span><span class="text-white">${{ tax.toFixed(2) }}</span></div>
            <hr class="border-white/10" />
            <div class="flex justify-between font-medium"><span class="text-white">{{ t('orders.total') }}</span><span class="text-teal text-lg">${{ total.toFixed(2) }}</span></div>
          </div>
        </Panel>
      </div>
    </div>
  </div>
</template>
