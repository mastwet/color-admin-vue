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
          <li class="text-white font-medium">Buttons</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Buttons</h1>
      <p class="text-gray-400 mt-1">Use Bootstrap's custom button styles for actions in forms, dialogs, and more with support for multiple sizes, states, and more.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Default Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Default Buttons</h2>
        <div class="flex flex-wrap gap-3">
          <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">Primary</button>
          <button class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors">Secondary</button>
          <button class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors">Success</button>
          <button class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors">Danger</button>
          <button class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors">Warning</button>
          <button class="px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors">Info</button>
          <button class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">Light</button>
          <button class="px-4 py-2 bg-gray-900 text-white rounded hover:bg-black transition-colors">Dark</button>
          <button class="px-4 py-2 text-blue-500 hover:underline transition-colors">Link</button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="defaultButtonsCode" title="Default Buttons" />
        </div>
      </div>

      <!-- Outline Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Outline Buttons</h2>
        <div class="flex flex-wrap gap-3">
          <button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors">Primary</button>
          <button class="px-4 py-2 border-2 border-gray-500 text-gray-500 rounded hover:bg-gray-500 hover:text-white transition-colors">Secondary</button>
          <button class="px-4 py-2 border-2 border-green-500 text-green-500 rounded hover:bg-green-500 hover:text-white transition-colors">Success</button>
          <button class="px-4 py-2 border-2 border-red-500 text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors">Danger</button>
          <button class="px-4 py-2 border-2 border-yellow-500 text-yellow-500 rounded hover:bg-yellow-500 hover:text-white transition-colors">Warning</button>
          <button class="px-4 py-2 border-2 border-cyan-500 text-cyan-500 rounded hover:bg-cyan-500 hover:text-white transition-colors">Info</button>
          <button class="px-4 py-2 border-2 border-gray-200 text-gray-200 rounded hover:bg-gray-200 hover:text-gray-800 transition-colors">Light</button>
          <button class="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded hover:bg-gray-900 hover:text-white transition-colors">Dark</button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="outlineButtonsCode" title="Outline Buttons" />
        </div>
      </div>

      <!-- Button Sizes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Button Sizes</h2>
        <div class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <button class="px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">Small</button>
            <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">Default</button>
            <button class="px-6 py-3 text-lg bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">Large</button>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button class="px-2 py-1 text-sm border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors">Small Outline</button>
            <button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors">Default Outline</button>
            <button class="px-6 py-3 text-lg border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors">Large Outline</button>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="buttonSizesCode" title="Button Sizes" />
        </div>
      </div>

      <!-- Buttons with Icons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Buttons with Icons</h2>
        <div class="flex flex-wrap gap-3">
          <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors inline-flex items-center gap-2">
            <i class="fa fa-search"></i> Search
          </button>
          <button class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors inline-flex items-center gap-2">
            <i class="fa fa-download"></i> Download
          </button>
          <button class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors inline-flex items-center gap-2">
            <i class="fa fa-trash"></i> Delete
          </button>
          <button class="px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors inline-flex items-center gap-2">
            <i class="fa fa-plus"></i> Add New
          </button>
          <button class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors inline-flex items-center gap-2">
            <i class="fa fa-edit"></i> Edit
          </button>
          <button class="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors inline-flex items-center gap-2">
            <i class="fa fa-upload"></i> Upload
          </button>
        </div>
        <div class="mt-4">
          <h3 class="text-lg font-medium text-white mb-3">Icon Only</h3>
          <div class="flex flex-wrap gap-3">
            <button class="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
              <i class="fa fa-search"></i>
            </button>
            <button class="p-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors">
              <i class="fa fa-heart"></i>
            </button>
            <button class="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors">
              <i class="fa fa-trash"></i>
            </button>
            <button class="p-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors">
              <i class="fa fa-cog"></i>
            </button>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconButtonsCode" title="Buttons with Icons" />
        </div>
      </div>

      <!-- Button Group -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Button Group</h2>
        <div class="space-y-4">
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Basic</h3>
            <div class="inline-flex rounded-md shadow-sm">
              <button class="px-4 py-2 bg-blue-500 text-white rounded-l-lg hover:bg-blue-600 transition-colors">Left</button>
              <button class="px-4 py-2 bg-blue-500 text-white border-l border-blue-600 hover:bg-blue-600 transition-colors">Middle</button>
              <button class="px-4 py-2 bg-blue-500 text-white rounded-r-lg border-l border-blue-600 hover:bg-blue-600 transition-colors">Right</button>
            </div>
          </div>
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Toolbar</h3>
            <div class="inline-flex rounded-md shadow-sm gap-1">
              <div class="inline-flex rounded-md shadow-sm">
                <button class="px-3 py-2 bg-gray-600 text-white rounded-l-lg hover:bg-gray-700 transition-colors"><i class="fa fa-bold"></i></button>
                <button class="px-3 py-2 bg-gray-600 text-white border-l border-gray-700 hover:bg-gray-700 transition-colors"><i class="fa fa-italic"></i></button>
                <button class="px-3 py-2 bg-gray-600 text-white rounded-r-lg border-l border-gray-700 hover:bg-gray-700 transition-colors"><i class="fa fa-underline"></i></button>
              </div>
              <div class="inline-flex rounded-md shadow-sm">
                <button class="px-3 py-2 bg-gray-600 text-white rounded-l-lg hover:bg-gray-700 transition-colors"><i class="fa fa-align-left"></i></button>
                <button class="px-3 py-2 bg-gray-600 text-white border-l border-gray-700 hover:bg-gray-700 transition-colors"><i class="fa fa-align-center"></i></button>
                <button class="px-3 py-2 bg-gray-600 text-white rounded-r-lg border-l border-gray-700 hover:bg-gray-700 transition-colors"><i class="fa fa-align-right"></i></button>
              </div>
            </div>
          </div>
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Sizing</h3>
            <div class="flex flex-wrap gap-3">
              <div class="inline-flex rounded-md shadow-sm">
                <button class="px-2 py-1 text-sm bg-blue-500 text-white rounded-l-lg hover:bg-blue-600 transition-colors">Left</button>
                <button class="px-2 py-1 text-sm bg-blue-500 text-white border-l border-blue-600 hover:bg-blue-600 transition-colors">Middle</button>
                <button class="px-2 py-1 text-sm bg-blue-500 text-white rounded-r-lg border-l border-blue-600 hover:bg-blue-600 transition-colors">Right</button>
              </div>
              <div class="inline-flex rounded-md shadow-sm">
                <button class="px-6 py-3 text-lg bg-blue-500 text-white rounded-l-lg hover:bg-blue-600 transition-colors">Left</button>
                <button class="px-6 py-3 text-lg bg-blue-500 text-white border-l border-blue-600 hover:bg-blue-600 transition-colors">Middle</button>
                <button class="px-6 py-3 text-lg bg-blue-500 text-white rounded-r-lg border-l border-blue-600 hover:bg-blue-600 transition-colors">Right</button>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="buttonGroupCode" title="Button Group" />
        </div>
      </div>

      <!-- Block Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Block Buttons</h2>
        <div class="space-y-3">
          <button class="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">Block level button</button>
          <button class="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors">Block level button</button>
          <button class="w-full px-4 py-2 border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors">Block level outline button</button>
          <button class="w-full px-4 py-3 text-lg bg-red-500 text-white rounded hover:bg-red-600 transition-colors">Large block button</button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="blockButtonsCode" title="Block Buttons" />
        </div>
      </div>

      <!-- Pill Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Pill Buttons</h2>
        <div class="space-y-4">
          <div class="flex flex-wrap gap-3">
            <button class="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">Primary</button>
            <button class="px-4 py-2 bg-gray-500 text-white rounded-full hover:bg-gray-600 transition-colors">Secondary</button>
            <button class="px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors">Success</button>
            <button class="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors">Danger</button>
            <button class="px-4 py-2 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors">Warning</button>
            <button class="px-4 py-2 bg-cyan-500 text-white rounded-full hover:bg-cyan-600 transition-colors">Info</button>
          </div>
          <div class="flex flex-wrap gap-3">
            <button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded-full hover:bg-blue-500 hover:text-white transition-colors">Primary</button>
            <button class="px-4 py-2 border-2 border-gray-500 text-gray-500 rounded-full hover:bg-gray-500 hover:text-white transition-colors">Secondary</button>
            <button class="px-4 py-2 border-2 border-green-500 text-green-500 rounded-full hover:bg-green-500 hover:text-white transition-colors">Success</button>
            <button class="px-4 py-2 border-2 border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-colors">Danger</button>
            <button class="px-4 py-2 border-2 border-yellow-500 text-yellow-500 rounded-full hover:bg-yellow-500 hover:text-white transition-colors">Warning</button>
            <button class="px-4 py-2 border-2 border-cyan-500 text-cyan-500 rounded-full hover:bg-cyan-500 hover:text-white transition-colors">Info</button>
          </div>
          <div class="flex flex-wrap gap-3">
            <button class="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors inline-flex items-center gap-2">
              <i class="fa fa-check"></i> Success
            </button>
            <button class="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors inline-flex items-center gap-2">
              <i class="fa fa-times"></i> Danger
            </button>
            <button class="px-3 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors">
              <i class="fa fa-heart"></i>
            </button>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="pillButtonsCode" title="Pill Buttons" />
        </div>
      </div>

      <!-- Disabled & Active States -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Disabled & Active States</h2>
        <div class="space-y-4">
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Active</h3>
            <div class="flex flex-wrap gap-3">
              <button class="px-4 py-2 bg-blue-600 text-white rounded ring-2 ring-blue-400 ring-offset-2 ring-offset-gray-800 transition-colors">Active</button>
              <button class="px-4 py-2 border-2 border-blue-500 bg-blue-500 text-white rounded transition-colors">Active Outline</button>
            </div>
          </div>
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Disabled</h3>
            <div class="flex flex-wrap gap-3">
              <button class="px-4 py-2 bg-blue-500 text-white rounded opacity-50 cursor-not-allowed" disabled>Disabled</button>
              <button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded opacity-50 cursor-not-allowed" disabled>Disabled Outline</button>
              <button class="px-4 py-2 bg-green-500 text-white rounded opacity-50 cursor-not-allowed" disabled>Success</button>
              <button class="px-4 py-2 bg-red-500 text-white rounded opacity-50 cursor-not-allowed" disabled>Danger</button>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="disabledActiveCode" title="Disabled & Active States" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../components/ui/CodeBlock.vue'

const defaultButtonsCode = `<button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Primary</button>
<button class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">Secondary</button>
<button class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Success</button>
<button class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Danger</button>
<button class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">Warning</button>
<button class="px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600">Info</button>
<button class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">Light</button>
<button class="px-4 py-2 bg-gray-900 text-white rounded hover:bg-black">Dark</button>
<button class="px-4 py-2 text-blue-500 hover:underline">Link</button>`

const outlineButtonsCode = `<button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white">Primary</button>
<button class="px-4 py-2 border-2 border-gray-500 text-gray-500 rounded hover:bg-gray-500 hover:text-white">Secondary</button>
<button class="px-4 py-2 border-2 border-green-500 text-green-500 rounded hover:bg-green-500 hover:text-white">Success</button>
<button class="px-4 py-2 border-2 border-red-500 text-red-500 rounded hover:bg-red-500 hover:text-white">Danger</button>
<button class="px-4 py-2 border-2 border-yellow-500 text-yellow-500 rounded hover:bg-yellow-500 hover:text-white">Warning</button>
<button class="px-4 py-2 border-2 border-cyan-500 text-cyan-500 rounded hover:bg-cyan-500 hover:text-white">Info</button>
<button class="px-4 py-2 border-2 border-gray-200 text-gray-200 rounded hover:bg-gray-200 hover:text-gray-800">Light</button>
<button class="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded hover:bg-gray-900 hover:text-white">Dark</button>`

const buttonSizesCode = `<!-- Small -->
<button class="px-2 py-1 text-sm bg-blue-500 text-white rounded">Small</button>

<!-- Default -->
<button class="px-4 py-2 bg-blue-500 text-white rounded">Default</button>

<!-- Large -->
<button class="px-6 py-3 text-lg bg-blue-500 text-white rounded">Large</button>

<!-- Outline Sizes -->
<button class="px-2 py-1 text-sm border-2 border-blue-500 text-blue-500 rounded">Small</button>
<button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded">Default</button>
<button class="px-6 py-3 text-lg border-2 border-blue-500 text-blue-500 rounded">Large</button>`

const iconButtonsCode = `<!-- With Text -->
<button class="px-4 py-2 bg-blue-500 text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-search"></i> Search
</button>

<!-- Icon Only -->
<button class="p-2 bg-blue-500 text-white rounded">
  <i class="fa fa-search"></i>
</button>

<!-- More Examples -->
<button class="px-4 py-2 bg-green-500 text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-download"></i> Download
</button>
<button class="px-4 py-2 bg-red-500 text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-trash"></i> Delete
</button>`

const buttonGroupCode = `<!-- Basic -->
<div class="inline-flex rounded-md shadow-sm">
  <button class="px-4 py-2 bg-blue-500 text-white rounded-l-lg">Left</button>
  <button class="px-4 py-2 bg-blue-500 text-white border-l border-blue-600">Middle</button>
  <button class="px-4 py-2 bg-blue-500 text-white rounded-r-lg border-l border-blue-600">Right</button>
</div>

<!-- Toolbar -->
<div class="inline-flex rounded-md shadow-sm">
  <button class="px-3 py-2 bg-gray-600 text-white rounded-l-lg"><i class="fa fa-bold"></i></button>
  <button class="px-3 py-2 bg-gray-600 text-white"><i class="fa fa-italic"></i></button>
  <button class="px-3 py-2 bg-gray-600 text-white rounded-r-lg"><i class="fa fa-underline"></i></button>
</div>

<!-- Sizing -->
<div class="inline-flex rounded-md shadow-sm">
  <button class="px-2 py-1 text-sm bg-blue-500 text-white rounded-l-lg">Left</button>
  <button class="px-2 py-1 text-sm bg-blue-500 text-white">Middle</button>
  <button class="px-2 py-1 text-sm bg-blue-500 text-white rounded-r-lg">Right</button>
</div>`

const blockButtonsCode = `<!-- Full Width -->
<button class="w-full px-4 py-2 bg-blue-500 text-white rounded">Block level button</button>
<button class="w-full px-4 py-2 bg-green-500 text-white rounded">Block level button</button>
<button class="w-full px-4 py-2 border-2 border-blue-500 text-blue-500 rounded">Block level outline button</button>
<button class="w-full px-4 py-3 text-lg bg-red-500 text-white rounded">Large block button</button>`

const pillButtonsCode = `<!-- Solid Pill -->
<button class="px-4 py-2 bg-blue-500 text-white rounded-full">Primary</button>
<button class="px-4 py-2 bg-gray-500 text-white rounded-full">Secondary</button>
<button class="px-4 py-2 bg-green-500 text-white rounded-full">Success</button>
<button class="px-4 py-2 bg-red-500 text-white rounded-full">Danger</button>

<!-- Outline Pill -->
<button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded-full">Primary</button>
<button class="px-4 py-2 border-2 border-gray-500 text-gray-500 rounded-full">Secondary</button>
<button class="px-4 py-2 border-2 border-green-500 text-green-500 rounded-full">Success</button>
<button class="px-4 py-2 border-2 border-red-500 text-red-500 rounded-full">Danger</button>

<!-- Pill with Icons -->
<button class="px-4 py-2 bg-blue-500 text-white rounded-full inline-flex items-center gap-2">
  <i class="fa fa-check"></i> Success
</button>
<button class="px-4 py-2 bg-red-500 text-white rounded-full inline-flex items-center gap-2">
  <i class="fa fa-times"></i> Danger
</button>`

const disabledActiveCode = `<!-- Active -->
<button class="px-4 py-2 bg-blue-600 text-white rounded ring-2 ring-blue-400 ring-offset-2 ring-offset-gray-800">Active</button>
<button class="px-4 py-2 border-2 border-blue-500 bg-blue-500 text-white rounded">Active Outline</button>

<!-- Disabled -->
<button class="px-4 py-2 bg-blue-500 text-white rounded opacity-50 cursor-not-allowed" disabled>Disabled</button>
<button class="px-4 py-2 border-2 border-blue-500 text-blue-500 rounded opacity-50 cursor-not-allowed" disabled>Disabled Outline</button>
<button class="px-4 py-2 bg-green-500 text-white rounded opacity-50 cursor-not-allowed" disabled>Success</button>
<button class="px-4 py-2 bg-red-500 text-white rounded opacity-50 cursor-not-allowed" disabled>Danger</button>`
</script>
