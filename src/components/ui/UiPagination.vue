<script setup>
import { ref } from 'vue'
import CodeBlock from './CodeBlock.vue'

const currentPage = ref(1)
const totalPages = 5

function setPage(page) {
  if (page >= 1 && page <= totalPages) {
    currentPage.value = page
  }
}

const paginationCode = `<template>
  <nav>
    <ul class="flex items-center gap-1">
      <li>
        <button @click="setPage(currentPage - 1)" :disabled="currentPage === 1"
          class="w-9 h-9 flex items-center justify-center rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed">
          &laquo;
        </button>
      </li>
      <li v-for="page in totalPages" :key="page">
        <button @click="setPage(page)"
          :class="[page === currentPage ? 'bg-teal text-white' : 'text-white/60 hover:bg-white/5', 
                   'w-9 h-9 flex items-center justify-center rounded-lg text-sm transition-colors']">
          {{ page }}
        </button>
      </li>
      <li>
        <button @click="setPage(currentPage + 1)" :disabled="currentPage === totalPages"
          class="w-9 h-9 flex items-center justify-center rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed">
          &raquo;
        </button>
      </li>
    </ul>
  </nav>
</template>`
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
    <div class="flex items-center justify-between px-5 py-3 border-b border-white/5">
      <h4 class="text-sm font-semibold text-white">Pagination</h4>
    </div>
    <div class="p-5 space-y-6">
      <!-- Default Pagination -->
      <div>
        <div class="text-xs text-white/40 mb-3">Default</div>
        <nav>
          <ul class="flex items-center gap-1">
            <li>
              <button
                :disabled="currentPage === 1"
                class="w-9 h-9 flex items-center justify-center rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
                @click="setPage(currentPage - 1)"
              >
                &laquo;
              </button>
            </li>
            <li v-for="page in totalPages" :key="page">
              <button
                :class="[
                  page === currentPage ? 'bg-teal text-white' : 'text-white/60 hover:bg-white/5',
                  'w-9 h-9 flex items-center justify-center rounded-lg text-sm transition-colors'
                ]"
                @click="setPage(page)"
              >
                {{ page }}
              </button>
            </li>
            <li>
              <button
                :disabled="currentPage === totalPages"
                class="w-9 h-9 flex items-center justify-center rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
                @click="setPage(currentPage + 1)"
              >
                &raquo;
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <!-- Small Pagination -->
      <div>
        <div class="text-xs text-white/40 mb-3">Small</div>
        <nav>
          <ul class="flex items-center gap-1">
            <li>
              <button class="w-7 h-7 flex items-center justify-center rounded text-xs text-white/60 hover:text-white hover:bg-white/5">
                &laquo;
              </button>
            </li>
            <li v-for="page in 3" :key="page">
              <button
                :class="[
                  page === 1 ? 'bg-teal text-white' : 'text-white/60 hover:bg-white/5',
                  'w-7 h-7 flex items-center justify-center rounded text-xs transition-colors'
                ]"
              >
                {{ page }}
              </button>
            </li>
            <li>
              <button class="w-7 h-7 flex items-center justify-center rounded text-xs text-white/60 hover:text-white hover:bg-white/5">
                &raquo;
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <!-- Large Pagination -->
      <div>
        <div class="text-xs text-white/40 mb-3">Large</div>
        <nav>
          <ul class="flex items-center gap-1">
            <li>
              <button class="w-11 h-11 flex items-center justify-center rounded-lg text-base text-white/60 hover:text-white hover:bg-white/5">
                &laquo;
              </button>
            </li>
            <li v-for="page in 3" :key="page">
              <button
                :class="[
                  page === 1 ? 'bg-teal text-white' : 'text-white/60 hover:bg-white/5',
                  'w-11 h-11 flex items-center justify-center rounded-lg text-base transition-colors'
                ]"
              >
                {{ page }}
              </button>
            </li>
            <li>
              <button class="w-11 h-11 flex items-center justify-center rounded-lg text-base text-white/60 hover:text-white hover:bg-white/5">
                &raquo;
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
    <CodeBlock title="Vue Code" :code="paginationCode" />
  </div>
</template>
