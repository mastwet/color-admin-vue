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
          <li class="text-white font-medium">Media Object</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Media Object</h1>
      <p class="text-gray-400 mt-1">Documentation and examples for Bootstrap's media object to build various types of components.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Basic Media Object -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Basic Media Object</h2>
        <div class="space-y-6">
          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-16 h-16 rounded bg-blue-500/20 flex items-center justify-center">
                <i class="fa fa-user text-blue-400 text-2xl"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium mb-1">Media heading</h3>
              <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="basicMediaCode" title="Vue Code" />
        </div>
      </div>

      <!-- Nested Media -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Nested Media</h2>
        <div class="space-y-6">
          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-16 h-16 rounded bg-blue-500/20 flex items-center justify-center">
                <i class="fa fa-user text-blue-400 text-2xl"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium mb-1">Media heading</h3>
              <p class="text-gray-400 text-sm mb-3">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin.</p>

              <div class="flex gap-4 ml-4">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 rounded bg-green-500/20 flex items-center justify-center">
                    <i class="fa fa-user text-green-400 text-lg"></i>
                  </div>
                </div>
                <div class="flex-1">
                  <h3 class="text-white font-medium mb-1">Nested media heading</h3>
                  <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="nestedMediaCode" title="Vue Code" />
        </div>
      </div>

      <!-- Media List -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Media List</h2>
        <div class="space-y-4">
          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-16 h-16 rounded bg-purple-500/20 flex items-center justify-center">
                <i class="fa fa-user text-purple-400 text-2xl"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium mb-1">Media heading</h3>
              <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis.</p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-16 h-16 rounded bg-orange-500/20 flex items-center justify-center">
                <i class="fa fa-user text-orange-400 text-2xl"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium mb-1">Media heading</h3>
              <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis.</p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-16 h-16 rounded bg-pink-500/20 flex items-center justify-center">
                <i class="fa fa-user text-pink-400 text-2xl"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium mb-1">Media heading</h3>
              <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis.</p>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="mediaListCode" title="Vue Code" />
        </div>
      </div>

      <!-- Media Alignment - Top -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Media Alignment</h2>
        <div class="space-y-6">
          <div>
            <h3 class="text-lg font-medium text-gray-300 mb-2">Top aligned</h3>
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0">
                <div class="w-16 h-16 rounded bg-blue-500/20 flex items-center justify-center">
                  <i class="fa fa-user text-blue-400 text-2xl"></i>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-white font-medium mb-1">Top aligned media</h3>
                <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-medium text-gray-300 mb-2">Middle aligned</h3>
            <div class="flex items-center gap-4">
              <div class="flex-shrink-0">
                <div class="w-16 h-16 rounded bg-green-500/20 flex items-center justify-center">
                  <i class="fa fa-user text-green-400 text-2xl"></i>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-white font-medium mb-1">Middle aligned media</h3>
                <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-medium text-gray-300 mb-2">Bottom aligned</h3>
            <div class="flex items-end gap-4">
              <div class="flex-shrink-0">
                <div class="w-16 h-16 rounded bg-red-500/20 flex items-center justify-center">
                  <i class="fa fa-user text-red-400 text-2xl"></i>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="text-white font-medium mb-1">Bottom aligned media</h3>
                <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="alignmentCode" title="Vue Code" />
        </div>
      </div>

      <!-- Media with Order -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Media with Order</h2>
        <div class="space-y-6">
          <div class="flex gap-4">
            <div class="flex-1">
              <h3 class="text-white font-medium mb-1">Right aligned media</h3>
              <p class="text-gray-400 text-sm">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla.</p>
            </div>
            <div class="flex-shrink-0">
              <div class="w-16 h-16 rounded bg-yellow-500/20 flex items-center justify-center">
                <i class="fa fa-user text-yellow-400 text-2xl"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="orderCode" title="Vue Code" />
        </div>
      </div>

      <!-- Media with List Group -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Media with List Group</h2>
        <div class="space-y-0 divide-y divide-gray-700">
          <div class="flex gap-4 py-3 first:pt-0 last:pb-0">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 rounded bg-indigo-500/20 flex items-center justify-center">
                <i class="fa fa-user text-indigo-400 text-lg"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium text-sm mb-0.5">List-based media object</h3>
              <p class="text-gray-400 text-xs">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin.</p>
            </div>
          </div>
          <div class="flex gap-4 py-3">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 rounded bg-teal-500/20 flex items-center justify-center">
                <i class="fa fa-user text-teal-400 text-lg"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium text-sm mb-0.5">List-based media object</h3>
              <p class="text-gray-400 text-xs">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin.</p>
            </div>
          </div>
          <div class="flex gap-4 py-3 last:pb-0">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 rounded bg-cyan-500/20 flex items-center justify-center">
                <i class="fa fa-user text-cyan-400 text-lg"></i>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-white font-medium text-sm mb-0.5">List-based media object</h3>
              <p class="text-gray-400 text-xs">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin.</p>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="listGroupCode" title="Vue Code" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../components/ui/CodeBlock.vue'

const basicMediaCode = `<div class="flex gap-4">
  <div class="flex-shrink-0">
    <img src="..." class="w-16 h-16 rounded" alt="..." />
  </div>
  <div class="flex-1">
    <h3 class="font-medium mb-1">Media heading</h3>
    <p class="text-sm">Cras sit amet nibh libero, in gravida nulla.</p>
  </div>
</div>`

const nestedMediaCode = `<div class="flex gap-4">
  <div class="flex-shrink-0">
    <img src="..." class="w-16 h-16 rounded" alt="..." />
  </div>
  <div class="flex-1">
    <h3 class="font-medium mb-1">Media heading</h3>
    <p class="text-sm mb-3">Cras sit amet nibh libero...</p>
    <div class="flex gap-4 ml-4">
      <div class="flex-shrink-0">
        <img src="..." class="w-12 h-12 rounded" alt="..." />
      </div>
      <div class="flex-1">
        <h3 class="font-medium mb-1">Nested media heading</h3>
        <p class="text-sm">Cras sit amet nibh libero...</p>
      </div>
    </div>
  </div>
</div>`

const mediaListCode = `<ul class="space-y-4">
  <li class="flex gap-4">
    <div class="flex-shrink-0">
      <img src="..." class="w-16 h-16 rounded" alt="..." />
    </div>
    <div class="flex-1">
      <h3 class="font-medium mb-1">Media heading</h3>
      <p class="text-sm">Cras sit amet nibh libero...</p>
    </div>
  </li>
  <li class="flex gap-4">
    <div class="flex-shrink-0">
      <img src="..." class="w-16 h-16 rounded" alt="..." />
    </div>
    <div class="flex-1">
      <h3 class="font-medium mb-1">Media heading</h3>
      <p class="text-sm">Cras sit amet nibh libero...</p>
    </div>
  </li>
</ul>`

const alignmentCode = `<!-- Top aligned -->
<div class="flex items-start gap-4">
  <img src="..." class="w-16 h-16 rounded" alt="..." />
  <div class="flex-1">...</div>
</div>

<!-- Middle aligned -->
<div class="flex items-center gap-4">
  <img src="..." class="w-16 h-16 rounded" alt="..." />
  <div class="flex-1">...</div>
</div>

<!-- Bottom aligned -->
<div class="flex items-end gap-4">
  <img src="..." class="w-16 h-16 rounded" alt="..." />
  <div class="flex-1">...</div>
</div>`

const orderCode = `<div class="flex gap-4">
  <div class="flex-1">
    <h3 class="font-medium mb-1">Right aligned media</h3>
    <p class="text-sm">Cras sit amet nibh libero...</p>
  </div>
  <div class="flex-shrink-0">
    <img src="..." class="w-16 h-16 rounded" alt="..." />
  </div>
</div>`

const listGroupCode = `<ul class="divide-y divide-gray-700">
  <li class="flex gap-4 py-3">
    <div class="flex-shrink-0">
      <img src="..." class="w-12 h-12 rounded" alt="..." />
    </div>
    <div class="flex-1">
      <h3 class="font-medium text-sm">List-based media object</h3>
      <p class="text-xs">Cras sit amet nibh libero...</p>
    </div>
  </li>
</ul>`
</script>
