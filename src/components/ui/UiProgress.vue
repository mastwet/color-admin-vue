<script setup>
import CodeBlock from './CodeBlock.vue'

const progressBars = [
  { label: 'Default', value: 25, color: 'bg-teal' },
  { label: 'Success', value: 40, color: 'bg-green-500' },
  { label: 'Info', value: 55, color: 'bg-cyan-500' },
  { label: 'Warning', value: 70, color: 'bg-orange-500' },
  { label: 'Danger', value: 85, color: 'bg-red-500' }
]

const progressCode = `<template>
  <div class="space-y-3">
    <div v-for="bar in progressBars" :key="bar.label">
      <div class="flex items-center justify-between text-xs text-white/40 mb-1">
        <span>{{ bar.label }}</span>
        <span>{{ bar.value }}%</span>
      </div>
      <div class="h-2 bg-white/5 rounded-full overflow-hidden">
        <div :class="[bar.color, 'h-full rounded-full transition-all duration-500']"
          :style="{ width: bar.value + '%' }"></div>
      </div>
    </div>
  </div>
</template>`
</script>

<template>
  <div class="bg-gray-800 rounded-lg overflow-hidden mb-6">
    <div class="flex items-center justify-between px-5 py-3 border-b border-white/5">
      <h4 class="text-sm font-semibold text-white">Progress bar</h4>
    </div>
    <div class="p-5 space-y-6">
      <!-- Default Progress Bars -->
      <div>
        <div class="text-xs text-white/40 mb-3">Default</div>
        <div class="space-y-3">
          <div v-for="bar in progressBars" :key="bar.label">
            <div class="flex items-center justify-between text-xs text-white/40 mb-1">
              <span>{{ bar.label }}</span>
              <span>{{ bar.value }}%</span>
            </div>
            <div class="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                :class="[bar.color, 'h-full rounded-full transition-all duration-500']"
                :style="{ width: bar.value + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Striped Progress Bars -->
      <div>
        <div class="text-xs text-white/40 mb-3">Striped</div>
        <div class="space-y-3">
          <div v-for="bar in progressBars" :key="bar.label">
            <div class="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                :class="[bar.color, 'h-full rounded-full']"
                :style="{
                  width: bar.value + '%',
                  backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)',
                  backgroundSize: '1rem 1rem'
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Animated Progress Bars -->
      <div>
        <div class="text-xs text-white/40 mb-3">Animated</div>
        <div class="space-y-3">
          <div v-for="bar in progressBars" :key="bar.label">
            <div class="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                :class="[bar.color, 'h-full rounded-full animate-progress']"
                :style="{
                  width: bar.value + '%',
                  backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)',
                  backgroundSize: '1rem 1rem'
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sizes -->
      <div>
        <div class="text-xs text-white/40 mb-3">Sizes</div>
        <div class="space-y-3">
          <div>
            <div class="text-xs text-white/40 mb-1">Extra Small</div>
            <div class="h-1 bg-white/5 rounded-full overflow-hidden">
              <div class="h-full bg-teal rounded-full" style="width: 60%"></div>
            </div>
          </div>
          <div>
            <div class="text-xs text-white/40 mb-1">Small</div>
            <div class="h-2 bg-white/5 rounded-full overflow-hidden">
              <div class="h-full bg-teal rounded-full" style="width: 60%"></div>
            </div>
          </div>
          <div>
            <div class="text-xs text-white/40 mb-1">Default</div>
            <div class="h-3 bg-white/5 rounded-full overflow-hidden">
              <div class="h-full bg-teal rounded-full" style="width: 60%"></div>
            </div>
          </div>
          <div>
            <div class="text-xs text-white/40 mb-1">Large</div>
            <div class="h-5 bg-white/5 rounded-full overflow-hidden">
              <div class="h-full bg-teal rounded-full text-xs text-white flex items-center justify-center" style="width: 60%">60%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <CodeBlock title="Vue Code" :code="progressCode" />
  </div>
</template>

<style scoped>
@keyframes progress {
  0% { background-position: 1rem 0; }
  100% { background-position: 0 0; }
}
.animate-progress {
  animation: progress 1s linear infinite;
}
</style>
