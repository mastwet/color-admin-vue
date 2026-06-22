<template>
  <div class="min-h-screen bg-[#1a1d23] p-6">
    <div class="mb-6">
      <nav class="flex" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2 text-sm text-gray-400">
          <li>
            <router-link to="/" class="hover:text-white transition-colors">Home</router-link>
          </li>
          <li><span class="mx-2">/</span></li>
          <li>
            <span class="text-gray-500">UI Elements</span>
          </li>
          <li><span class="mx-2">/</span></li>
          <li class="text-white font-medium">Tabs & Accordions</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Tabs & Accordions</h1>
      <p class="text-gray-400 mt-1">Tabs and accordion components for organizing content.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Basic Tabs -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Basic Tabs</h2>
        <div class="border-b border-gray-700 mb-4">
          <div class="flex space-x-6">
            <button
              v-for="(tab, index) in basicTabs"
              :key="index"
              @click="activeBasicTab = index"
              :class="[
                'pb-3 text-sm font-medium border-b-2 transition-colors',
                activeBasicTab === index
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              ]"
            >
              {{ tab.title }}
            </button>
          </div>
        </div>
        <div class="text-gray-300">
          <p>{{ basicTabs[activeBasicTab].content }}</p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="basicTabsCode" language="html" />
        </div>
      </div>

      <!-- Tab Pills -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Tab Pills</h2>
        <div class="flex space-x-2 mb-4">
          <button
            v-for="(tab, index) in pillTabs"
            :key="index"
            @click="activePillTab = index"
            :class="[
              'px-4 py-2 text-sm font-medium rounded-md transition-colors',
              activePillTab === index
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-400 hover:text-white hover:bg-gray-600'
            ]"
          >
            {{ tab.title }}
          </button>
        </div>
        <div class="text-gray-300">
          <p>{{ pillTabs[activePillTab].content }}</p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="pillTabsCode" language="html" />
        </div>
      </div>

      <!-- Vertical Tabs -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Vertical Tabs</h2>
        <div class="flex">
          <div class="w-48 border-r border-gray-700 pr-4">
            <button
              v-for="(tab, index) in verticalTabs"
              :key="index"
              @click="activeVerticalTab = index"
              :class="[
                'w-full text-left px-4 py-2 text-sm font-medium rounded-md mb-1 transition-colors',
                activeVerticalTab === index
                  ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-500'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              ]"
            >
              {{ tab.title }}
            </button>
          </div>
          <div class="flex-1 pl-4 text-gray-300">
            <p>{{ verticalTabs[activeVerticalTab].content }}</p>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="verticalTabsCode" language="html" />
        </div>
      </div>

      <!-- Accordion -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Accordion</h2>
        <div class="space-y-2">
          <div
            v-for="(item, index) in accordionItems"
            :key="index"
            class="border border-gray-700 rounded-lg overflow-hidden"
          >
            <button
              @click="toggleAccordion(index)"
              :class="[
                'w-full px-4 py-3 text-left text-sm font-medium flex justify-between items-center transition-colors',
                openAccordion === index
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-750 text-gray-300 hover:bg-gray-700'
              ]"
            >
              <span>{{ item.title }}</span>
              <svg
                :class="[
                  'w-4 h-4 transition-transform',
                  openAccordion === index ? 'rotate-180' : ''
                ]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              v-show="openAccordion === index"
              class="px-4 py-3 bg-gray-750 text-gray-300 text-sm"
            >
              {{ item.content }}
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="accordionCode" language="html" />
        </div>
      </div>

      <!-- Collapse Component -->
      <div class="bg-gray-800 rounded-lg p-6 lg:col-span-2">
        <h2 class="text-xl font-semibold text-white mb-4">Collapse</h2>
        <div class="space-y-4">
          <div>
            <button
              @click="isCollapsed = !isCollapsed"
              class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
            >
              {{ isCollapsed ? 'Show Content' : 'Hide Content' }}
            </button>
          </div>
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            leave-active-class="transition-all duration-200 ease-in"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-40"
            leave-from-class="opacity-100 max-h-40"
            leave-to-class="opacity-0 max-h-0"
          >
            <div
              v-show="!isCollapsed"
              class="bg-gray-700 rounded-lg p-4 text-gray-300 text-sm overflow-hidden"
            >
              <p>Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.</p>
            </div>
          </transition>
        </div>
        <div class="mt-6">
          <CodeBlock :code="collapseCode" language="html" />
        </div>
      </div>

      <!-- Multiple Accordions -->
      <div class="bg-gray-800 rounded-lg p-6 lg:col-span-2">
        <h2 class="text-xl font-semibold text-white mb-4">Multiple Accordions</h2>
        <div class="space-y-2">
          <div
            v-for="(item, index) in multiAccordionItems"
            :key="index"
            class="border border-gray-700 rounded-lg overflow-hidden"
          >
            <button
              @click="toggleMultiAccordion(index)"
              :class="[
                'w-full px-4 py-3 text-left text-sm font-medium flex justify-between items-center transition-colors',
                openMultiAccordions.includes(index)
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-750 text-gray-300 hover:bg-gray-700'
              ]"
            >
              <span>{{ item.title }}</span>
              <svg
                :class="[
                  'w-4 h-4 transition-transform',
                  openMultiAccordions.includes(index) ? 'rotate-180' : ''
                ]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              v-show="openMultiAccordions.includes(index)"
              class="px-4 py-3 bg-gray-750 text-gray-300 text-sm"
            >
              {{ item.content }}
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="multiAccordionCode" language="html" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CodeBlock from '../../components/ui/CodeBlock.vue'

const activeBasicTab = ref(0)
const activePillTab = ref(0)
const activeVerticalTab = ref(0)
const openAccordion = ref<number | null>(0)
const isCollapsed = ref(false)
const openMultiAccordions = ref<number[]>([0])

const basicTabs = [
  { title: 'Home', content: 'Raw denim you probably haven\'t heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica.' },
  { title: 'Profile', content: 'Food truck fixie locavore, accusamus mcsweeney\'s marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table.' },
  { title: 'Contact', content: 'Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney\'s organic lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed craft beer.' }
]

const pillTabs = [
  { title: 'Home', content: 'Consequat occaecat ullamco amet non eiusmod nostrud dolore irure incididunt est duis anim sunt officia. Fugiat velit proident aliquip nisi incididunt nostrud exercitation proident est nisi.' },
  { title: 'Profile', content: 'Irure enim occaecat labore sit qui aliquip reprehenderit amet velit. Deserunt ullamco ex elit nostrud ut dolore nisi officia magna sit occaecat reprehenderit ea exercitation ipsum.' },
  { title: 'Settings', content: 'Voluptate adipisicing ullamco deserunt nisiisicing esse aliqua veniam veniam consectetur velit veniam fugiat commodo sit exercitation proident dolor consectetur eiusmod proident.' }
]

const verticalTabs = [
  { title: 'Dashboard', content: 'Dashboard content. Cillum adipisicing dolore ipsum commodo culpa excepteur commodo culpa dolor eiusmod deserunt exercitation dolor dolor dolore aliqua.' },
  { title: 'Users', content: 'Users content. Velit adipisicing dolore ipsum commodo culpa excepteur commodo culpa dolor eiusmod deserunt exercitation dolor dolor dolore aliqua.' },
  { title: 'Settings', content: 'Settings content. Elit adipisicing dolore ipsum commodo culpa excepteur commodo culpa dolor eiusmod deserunt exercitation dolor dolor dolore aliqua.' }
]

const accordionItems = [
  { title: 'Accordion Item #1', content: 'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch.' },
  { title: 'Accordion Item #2', content: 'Food truck fixie locavore, accusamus mcsweeney\'s marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson.' },
  { title: 'Accordion Item #3', content: 'Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney\'s organic lomo retro fanny pack lo-fi farm-to-table readymade messenger bag.' }
]

const multiAccordionItems = [
  { title: 'Collapsible Group Item #1', content: 'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch.' },
  { title: 'Collapsible Group Item #2', content: 'Food truck fixie locavore, accusamus mcsweeney\'s marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson.' },
  { title: 'Collapsible Group Item #3', content: 'Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney\'s organic lomo retro fanny pack lo-fi farm-to-table readymade messenger bag.' }
]

const toggleAccordion = (index: number) => {
  openAccordion.value = openAccordion.value === index ? null : index
}

const toggleMultiAccordion = (index: number) => {
  const i = openMultiAccordions.value.indexOf(index)
  if (i > -1) {
    openMultiAccordions.value.splice(i, 1)
  } else {
    openMultiAccordions.value.push(index)
  }
}

const basicTabsCode = `<div class="border-b border-gray-700 mb-4">
  <div class="flex space-x-6">
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      @click="activeTab = index"
      :class="[
        'pb-3 text-sm font-medium border-b-2 transition-colors',
        activeTab === index
          ? 'border-blue-500 text-blue-400'
          : 'border-transparent text-gray-400 hover:text-white'
      ]"
    >
      {{ tab.title }}
    </button>
  </div>
</div>`

const pillTabsCode = `<div class="flex space-x-2 mb-4">
  <button
    v-for="(tab, index) in tabs"
    :key="index"
    @click="activeTab = index"
    :class="[
      'px-4 py-2 text-sm font-medium rounded-md transition-colors',
      activeTab === index
        ? 'bg-blue-600 text-white'
        : 'bg-gray-700 text-gray-400 hover:text-white'
    ]"
  >
    {{ tab.title }}
  </button>
</div>`

const verticalTabsCode = `<div class="flex">
  <div class="w-48 border-r border-gray-700 pr-4">
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      @click="activeTab = index"
      :class="[
        'w-full text-left px-4 py-2 text-sm font-medium rounded-md mb-1',
        activeTab === index
          ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-500'
          : 'text-gray-400 hover:text-white'
      ]"
    >
      {{ tab.title }}
    </button>
  </div>
  <div class="flex-1 pl-4">
    <p>{{ tabs[activeTab].content }}</p>
  </div>
</div>`

const accordionCode = `<div class="space-y-2">
  <div v-for="(item, index) in items" :key="index"
    class="border border-gray-700 rounded-lg overflow-hidden">
    <button @click="toggle(index)"
      class="w-full px-4 py-3 text-left text-sm font-medium flex justify-between items-center">
      <span>{{ item.title }}</span>
      <svg :class="['w-4 h-4 transition-transform', open === index ? 'rotate-180' : '']">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    <div v-show="open === index" class="px-4 py-3 text-sm">
      {{ item.content }}
    </div>
  </div>
</div>`

const collapseCode = `<button @click="isCollapsed = !isCollapsed">
  {{ isCollapsed ? 'Show' : 'Hide' }}
</button>

<transition
  enter-active-class="transition-all duration-300 ease-out"
  leave-active-class="transition-all duration-200 ease-in"
  enter-from-class="opacity-0 max-h-0"
  enter-to-class="opacity-100 max-h-40"
  leave-from-class="opacity-100 max-h-40"
  leave-to-class="opacity-0 max-h-0"
>
  <div v-show="!isCollapsed">
    Collapsible content here...
  </div>
</transition>`

const multiAccordionCode = `<div class="space-y-2">
  <div v-for="(item, index) in items" :key="index"
    class="border border-gray-700 rounded-lg overflow-hidden">
    <button @click="toggleMulti(index)">
      {{ item.title }}
    </button>
    <div v-show="openItems.includes(index)">
      {{ item.content }}
    </div>
  </div>
</div>`
</script>
