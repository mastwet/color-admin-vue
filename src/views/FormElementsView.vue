<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const selectedOption = ref('')
const selectedMulti = ref([])
const rangeValue = ref(50)
const switchValues = ref({ s1: true, s2: false, s3: true })
const checkValues = ref({ c1: true, c2: false, c3: true })
const radioValue = ref('option1')
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('formElements.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-1 clear-right">{{ t('formElements.title') }}</h1>
    <p class="text-white/40 text-sm mb-6">{{ t('formElements.subtitle') }}</p>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <!-- Form Controls -->
      <Panel :title="t('formElements.formControls')">
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formElements.email') }}</label>
            <input type="email" class="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Enter email" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formElements.password') }}</label>
            <input type="password" class="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Password" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formElements.select') }}</label>
            <select v-model="selectedOption" class="w-full bg-gray-800 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-teal focus:outline-none">
              <option value="" disabled>Please select</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </select>
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">{{ t('formElements.textarea') }}</label>
            <textarea rows="3" class="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Enter text..."></textarea>
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">File Input</label>
            <input type="file" class="w-full text-sm text-white/60 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:bg-teal/20 file:text-teal hover:file:bg-teal/30" />
          </div>
        </div>
      </Panel>

      <!-- Readonly & Disabled -->
      <Panel :title="t('formElements.readonly')">
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-white/60 mb-1">Readonly</label>
            <input type="text" value="Readonly input value" readonly class="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white/50 text-sm cursor-not-allowed" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">Readonly Plaintext</label>
            <input type="text" value="Readonly plaintext" readonly class="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-white/50 text-sm cursor-not-allowed" />
          </div>
          <div>
            <label class="block text-sm text-white/60 mb-1">Disabled</label>
            <input type="text" value="Disabled input" disabled class="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white/30 text-sm cursor-not-allowed" />
          </div>
        </div>
      </Panel>

      <!-- Floating Label -->
      <Panel :title="t('formElements.floatingLabel')">
        <div class="space-y-4">
          <div class="relative">
            <input type="text" id="float1" class="peer w-full bg-white/5 border border-white/10 rounded px-3 pt-5 pb-2 text-white text-sm focus:border-teal focus:outline-none placeholder-transparent" placeholder="Email address" />
            <label for="float1" class="absolute left-3 top-1 text-[10px] text-white/40 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[10px]">Email address</label>
          </div>
          <div class="relative">
            <input type="password" id="float2" class="peer w-full bg-white/5 border border-white/10 rounded px-3 pt-5 pb-2 text-white text-sm focus:border-teal focus:outline-none placeholder-transparent" placeholder="Password" />
            <label for="float2" class="absolute left-3 top-1 text-[10px] text-white/40 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[10px]">Password</label>
          </div>
        </div>
      </Panel>

      <!-- Sizing -->
      <Panel :title="t('formElements.sizing')">
        <div class="space-y-4">
          <input type="text" class="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Large input" />
          <input type="text" class="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Default input" />
          <input type="text" class="w-full bg-white/5 border border-white/10 rounded px-2 py-1 text-white text-xs focus:border-teal focus:outline-none placeholder-white/30" placeholder="Small input" />
          <div class="grid grid-cols-3 gap-2">
            <input type="text" class="bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="col-4" />
            <input type="text" class="col-span-2 bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="col-8" />
          </div>
        </div>
      </Panel>

      <!-- Checkboxes & Radios -->
      <Panel :title="t('formElements.checkboxes')">
        <div class="grid grid-cols-2 gap-6">
          <div>
            <h5 class="text-white/60 text-sm mb-3">Checkboxes</h5>
            <div class="space-y-2">
              <label class="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
                <input type="checkbox" v-model="checkValues.c1" class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal focus:ring-teal" />
                Checkbox 1
              </label>
              <label class="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
                <input type="checkbox" v-model="checkValues.c2" class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal focus:ring-teal" />
                Checkbox 2
              </label>
              <label class="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
                <input type="checkbox" v-model="checkValues.c3" class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal focus:ring-teal" />
                Checkbox 3
              </label>
            </div>
          </div>
          <div>
            <h5 class="text-white/60 text-sm mb-3">Radios</h5>
            <div class="space-y-2">
              <label class="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
                <input type="radio" v-model="radioValue" value="option1" name="radio" class="w-4 h-4 border-white/20 bg-white/5 text-teal focus:ring-teal" />
                Radio 1
              </label>
              <label class="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
                <input type="radio" v-model="radioValue" value="option2" name="radio" class="w-4 h-4 border-white/20 bg-white/5 text-teal focus:ring-teal" />
                Radio 2
              </label>
              <label class="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
                <input type="radio" v-model="radioValue" value="option3" name="radio" class="w-4 h-4 border-white/20 bg-white/5 text-teal focus:ring-teal" />
                Radio 3
              </label>
            </div>
          </div>
        </div>
      </Panel>

      <!-- Input Group -->
      <Panel :title="t('formElements.inputGroup')">
        <div class="space-y-4">
          <div class="flex">
            <span class="flex items-center px-3 bg-white/10 border border-r-0 border-white/10 rounded-l text-sm text-white/40">@</span>
            <input type="text" class="flex-1 bg-white/5 border border-white/10 rounded-r px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Username" />
          </div>
          <div class="flex">
            <input type="text" class="flex-1 bg-white/5 border border-white/10 rounded-l px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Recipient" />
            <span class="flex items-center px-3 bg-white/10 border border-l-0 border-white/10 rounded-r text-sm text-white/40">@example.com</span>
          </div>
          <div class="flex">
            <span class="flex items-center px-3 bg-white/10 border border-r-0 border-white/10 rounded-l text-sm text-white/40">$</span>
            <input type="text" class="flex-1 bg-white/5 border border-white/10 px-3 py-2 text-white text-sm focus:border-teal focus:outline-none placeholder-white/30" placeholder="Amount" />
            <span class="flex items-center px-3 bg-white/10 border border-l-0 border-white/10 rounded-r text-sm text-white/40">.00</span>
          </div>
        </div>
      </Panel>

      <!-- Form Range -->
      <Panel title="Form Range">
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-white/60 mb-2">Range: {{ rangeValue }}%</label>
            <input type="range" v-model="rangeValue" min="0" max="100" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal" />
          </div>
        </div>
      </Panel>

      <!-- Switches -->
      <Panel :title="t('formElements.switches')">
        <div class="space-y-4">
          <label class="flex items-center justify-between cursor-pointer">
            <span class="text-sm text-white/70">Switch 1</span>
            <button @click="switchValues.s1 = !switchValues.s1" class="relative w-11 h-6 rounded-full transition-colors" :class="switchValues.s1 ? 'bg-teal' : 'bg-white/20'">
              <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': switchValues.s1 }"></span>
            </button>
          </label>
          <label class="flex items-center justify-between cursor-pointer">
            <span class="text-sm text-white/70">Switch 2</span>
            <button @click="switchValues.s2 = !switchValues.s2" class="relative w-11 h-6 rounded-full transition-colors" :class="switchValues.s2 ? 'bg-teal' : 'bg-white/20'">
              <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': switchValues.s2 }"></span>
            </button>
          </label>
          <label class="flex items-center justify-between cursor-pointer">
            <span class="text-sm text-white/70">Switch 3</span>
            <button @click="switchValues.s3 = !switchValues.s3" class="relative w-11 h-6 rounded-full transition-colors" :class="switchValues.s3 ? 'bg-teal' : 'bg-white/20'">
              <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform" :class="{ 'translate-x-5': switchValues.s3 }"></span>
            </button>
          </label>
        </div>
      </Panel>
    </div>
  </div>
</template>
