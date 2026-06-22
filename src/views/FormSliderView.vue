<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const sliders = ref({ default: 50, min: 30, step: 25, custom: 60, vertical: 40 })
const switches = ref({ s1: true, s2: false, s3: true, s4: false, s5: true, s6: false })
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li><li>/</li>
      <li class="text-white/60">{{ t('formSlider.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('formSlider.title') }}</h1>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Panel :title="t('formSlider.defaultSlider')">
        <div class="space-y-6">
          <div>
            <div class="flex justify-between text-sm mb-2">
              <span class="text-white/60">Value</span>
              <span class="text-teal font-medium">{{ sliders.default }}%</span>
            </div>
            <input type="range" v-model="sliders.default" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal" />
          </div>
          <div>
            <div class="flex justify-between text-sm mb-2">
              <span class="text-white/60">{{ t('formSlider.minValue') }}</span>
              <span class="text-teal font-medium">{{ sliders.min }}</span>
            </div>
            <input type="range" v-model="sliders.min" min="0" max="100" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal" />
          </div>
          <div>
            <div class="flex justify-between text-sm mb-2">
              <span class="text-white/60">Stepped (25)</span>
              <span class="text-teal font-medium">{{ sliders.step }}</span>
            </div>
            <input type="range" v-model="sliders.step" min="0" max="100" step="25" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal" />
            <div class="flex justify-between text-[10px] text-white/30 mt-1">
              <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
            </div>
          </div>
        </div>
      </Panel>

      <Panel :title="t('formSlider.customHandle')">
        <div class="space-y-6">
          <div>
            <div class="flex justify-between text-sm mb-2">
              <span class="text-white/60">Custom Color</span>
              <span class="px-2 py-0.5 text-xs rounded bg-teal/20 text-teal">{{ sliders.custom }}</span>
            </div>
            <div class="relative">
              <input type="range" v-model="sliders.custom" class="w-full h-3 bg-gradient-to-r from-teal/20 to-teal rounded-lg appearance-none cursor-pointer accent-teal" />
            </div>
          </div>
          <div>
            <div class="flex justify-between text-sm mb-2">
              <span class="text-white/60">Gradient</span>
              <span class="px-2 py-0.5 text-xs rounded bg-purple-500/20 text-purple-400">{{ sliders.custom }}</span>
            </div>
            <input type="range" v-model="sliders.custom" class="w-full h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg appearance-none cursor-pointer accent-purple-500" />
          </div>
        </div>
      </Panel>

      <Panel :title="t('formSlider.verticalSlider')">
        <div class="flex items-end justify-center gap-8 h-48">
          <div v-for="(val, key) in { a: sliders.vertical, b: 70, c: 45 }" :key="key" class="flex flex-col items-center gap-2">
            <span class="text-xs text-teal font-medium">{{ val }}</span>
            <div class="w-2 h-32 bg-white/10 rounded-full relative">
              <div class="absolute bottom-0 left-0 right-0 bg-teal rounded-full transition-all" :style="{ height: val + '%' }"></div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel :title="t('formSlider.switcher')">
        <div class="space-y-4">
          <label v-for="(val, key) in switches" :key="key" class="flex items-center justify-between cursor-pointer">
            <span class="text-sm text-white/70">Switch {{ key.replace('s', '') }}</span>
            <button @click="switches[key] = !switches[key]" class="relative w-11 h-6 rounded-full transition-colors" :class="val ? 'bg-teal' : 'bg-white/20'">
              <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': val }"></span>
            </button>
          </label>
        </div>
      </Panel>
    </div>
  </div>
</template>
