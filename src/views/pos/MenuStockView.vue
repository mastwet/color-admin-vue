<script setup>
import { ref } from 'vue'
import { useI18n } from '../../composables/useI18n'
import Panel from '../../components/ui/Panel.vue'

const { t } = useI18n()

const items = ref([
  { id: 1, name: 'Classic Burger', category: 'Burgers', price: 8.99, stock: 25 },
  { id: 2, name: 'Cheese Burger', category: 'Burgers', price: 9.99, stock: 18 },
  { id: 3, name: 'Chicken Burger', category: 'Burgers', price: 10.99, stock: 12 },
  { id: 4, name: 'Margherita Pizza', category: 'Pizza', price: 12.99, stock: 30 },
  { id: 5, name: 'Pepperoni Pizza', category: 'Pizza', price: 14.99, stock: 22 },
  { id: 6, name: 'BBQ Chicken Pizza', category: 'Pizza', price: 15.99, stock: 8 },
  { id: 7, name: 'Cola', category: 'Drinks', price: 2.99, stock: 50 },
  { id: 8, name: 'Orange Juice', category: 'Drinks', price: 3.99, stock: 35 },
  { id: 9, name: 'Chocolate Cake', category: 'Desserts', price: 6.99, stock: 15 },
  { id: 10, name: 'Ice Cream', category: 'Desserts', price: 4.99, stock: 20 }
])

const editingId = ref(null)
const editStock = ref(0)

function startEdit(item) {
  editingId.value = item.id
  editStock.value = item.stock
}

function saveEdit(item) {
  item.stock = editStock.value
  editingId.value = null
}

function stockColor(stock) {
  if (stock <= 10) return 'text-red-400'
  if (stock <= 20) return 'text-yellow-400'
  return 'text-green-400'
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('pos.menuStock') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('pos.menuStock') }}</h1>

    <Panel>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Item</th>
              <th class="px-4 py-3">Category</th>
              <th class="px-4 py-3 text-right">Price</th>
              <th class="px-4 py-3 text-center">Stock</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item.id" class="border-b border-white/5 hover:bg-white/[0.03]">
              <td class="px-4 py-3 text-white/40">{{ item.id }}</td>
              <td class="px-4 py-3 text-white">{{ item.name }}</td>
              <td class="px-4 py-3 text-white/70">{{ item.category }}</td>
              <td class="px-4 py-3 text-white text-right">${{ item.price.toFixed(2) }}</td>
              <td class="px-4 py-3 text-center">
                <input v-if="editingId === item.id" v-model.number="editStock" type="number"
                  class="w-16 h-7 px-2 bg-white/5 border border-white/10 rounded text-white text-sm text-center focus:outline-none focus:border-teal" />
                <span v-else :class="stockColor(item.stock)" class="font-medium">{{ item.stock }}</span>
              </td>
              <td class="px-4 py-3">
                <span class="px-2 py-0.5 text-xs rounded"
                  :class="item.stock <= 10 ? 'bg-red-500/20 text-red-400' : item.stock <= 20 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'">
                  {{ item.stock <= 10 ? 'Low' : item.stock <= 20 ? 'Medium' : 'In Stock' }}
                </span>
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-1">
                  <button v-if="editingId === item.id" @click="saveEdit(item)" class="px-2 py-1 bg-teal text-white text-xs rounded hover:bg-teal/90">Save</button>
                  <button v-else @click="startEdit(item)" class="px-2 py-1 bg-white/10 text-white text-xs rounded hover:bg-white/20"><i class="fa fa-edit"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>
  </div>
</template>
