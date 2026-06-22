<script setup>
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const lineItems = [
  { task: 'Website Design', desc: 'Landing page design with Figma', rate: 100, hours: 80 },
  { task: 'Branding', desc: 'Logo and brand identity package', rate: 75, hours: 48 },
  { task: 'Redesign Service', desc: 'Website redesign and optimization', rate: 150, hours: 24 }
]

const subtotal = lineItems.reduce((sum, i) => sum + i.rate * i.hours, 0)
const fee = Math.round(subtotal * 0.029 * 100) / 100
const total = subtotal + fee
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('invoice.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('invoice.title') }}</h1>

    <div class="bg-gray-800 rounded-lg overflow-hidden">
      <!-- Invoice Header -->
      <div class="p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold text-white">Company Name, Inc</h2>
          <p class="text-sm text-white/40">123 Street Name, City, State, 12345</p>
        </div>
        <div class="flex gap-2">
          <button class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/80 transition-colors">
            <i class="fa fa-file-pdf mr-1"></i> {{ t('invoice.exportPdf') }}
          </button>
          <button onclick="window.print()" class="px-4 py-2 bg-white/10 text-white text-sm rounded hover:bg-white/20 transition-colors">
            <i class="fa fa-print mr-1"></i> {{ t('invoice.print') }}
          </button>
        </div>
      </div>

      <!-- Invoice Info -->
      <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-white/10">
        <div>
          <h5 class="text-xs text-white/40 uppercase mb-2">{{ t('invoice.from') }}</h5>
          <div class="text-white text-sm font-medium">Twitter, Inc.</div>
          <div class="text-white/50 text-sm">1355 Market Street, Suite 900</div>
          <div class="text-white/50 text-sm">San Francisco, CA 94103</div>
          <div class="text-white/50 text-sm mt-1">Phone: (123) 456-7890</div>
        </div>
        <div>
          <h5 class="text-xs text-white/40 uppercase mb-2">{{ t('invoice.to') }}</h5>
          <div class="text-white text-sm font-medium">Company Name, Inc.</div>
          <div class="text-white/50 text-sm">456 Street Name, City</div>
          <div class="text-white/50 text-sm">State, 12345</div>
          <div class="text-white/50 text-sm mt-1">Phone: (123) 456-7890</div>
        </div>
        <div>
          <h5 class="text-xs text-white/40 uppercase mb-2">{{ t('invoice.invoiceDate') }}</h5>
          <div class="text-white text-sm">August 3, 2025</div>
          <h5 class="text-xs text-white/40 uppercase mb-2 mt-4">{{ t('invoice.invoiceNo') }}</h5>
          <div class="text-white text-sm">#0000123DSS</div>
        </div>
      </div>

      <!-- Line Items Table -->
      <div class="p-6 overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-white/40 uppercase border-b border-white/10">
            <tr>
              <th class="pb-3 pr-4">{{ t('invoice.taskDescription') }}</th>
              <th class="pb-3 pr-4 text-right">{{ t('invoice.rate') }}</th>
              <th class="pb-3 pr-4 text-right">{{ t('invoice.hours') }}</th>
              <th class="pb-3 text-right">{{ t('invoice.lineTotal') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in lineItems" :key="item.task" class="border-b border-white/5">
              <td class="py-3 pr-4">
                <div class="text-white font-medium">{{ item.task }}</div>
                <div class="text-white/40 text-xs">{{ item.desc }}</div>
              </td>
              <td class="py-3 pr-4 text-right text-white/70">${{ item.rate.toFixed(2) }}</td>
              <td class="py-3 pr-4 text-right text-white/70">{{ item.hours }}</td>
              <td class="py-3 text-right text-white font-medium">${{ (item.rate * item.hours).toLocaleString() }}.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Price Summary -->
      <div class="p-6 bg-white/[0.03] flex flex-wrap items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2 text-sm text-white/50">
            <i class="fa fa-plus text-[10px]"></i> {{ t('invoice.subtotal') }}: <span class="text-white">${{ subtotal.toLocaleString() }}.00</span>
          </div>
          <div class="flex items-center gap-2 text-sm text-white/50">
            <i class="fa fa-plus text-[10px]"></i> PayPal Fee (2.9%): <span class="text-white">${{ fee.toFixed(2) }}</span>
          </div>
        </div>
        <div class="text-right">
          <div class="text-xs text-white/40 uppercase">{{ t('invoice.total') }}</div>
          <div class="text-3xl font-bold text-teal">${{ total.toLocaleString(undefined, { minimumFractionDigits: 2 }) }}</div>
        </div>
      </div>

      <!-- Footer -->
      <div class="p-6 border-t border-white/10 text-center">
        <p class="text-sm text-white/60 mb-2">{{ t('invoice.thankYou') }}</p>
        <div class="flex justify-center gap-4 text-xs text-white/40">
          <span><i class="fa fa-globe mr-1"></i> www.company.com</span>
          <span><i class="fa fa-phone mr-1"></i> (123) 456-7890</span>
          <span><i class="fa fa-envelope mr-1"></i> email@company.com</span>
        </div>
      </div>
    </div>
  </div>
</template>
