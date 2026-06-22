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
          <li class="text-white font-medium">Social Buttons</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Social Buttons</h1>
      <p class="text-gray-400 mt-1">Social brand buttons with Font Awesome icons for connecting to social platforms.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Social Brand Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Social Brand Buttons</h2>
        <div class="flex flex-wrap gap-3">
          <button class="px-4 py-2 bg-[#3b5998] text-white rounded hover:bg-[#344e86] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-facebook"></i> Facebook
          </button>
          <button class="px-4 py-2 bg-[#1da1f2] text-white rounded hover:bg-[#1a91da] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-twitter"></i> Twitter
          </button>
          <button class="px-4 py-2 bg-[#dd4b39] text-white rounded hover:bg-[#c54434] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-google"></i> Google
          </button>
          <button class="px-4 py-2 bg-[#0077b5] text-white rounded hover:bg-[#00669c] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-linkedin"></i> LinkedIn
          </button>
          <button class="px-4 py-2 bg-[#e4405f] text-white rounded hover:bg-[#cd3954] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-instagram"></i> Instagram
          </button>
          <button class="px-4 py-2 bg-[#ff0000] text-white rounded hover:bg-[#e00000] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-youtube"></i> YouTube
          </button>
          <button class="px-4 py-2 bg-[#25d366] text-white rounded hover:bg-[#20bd5a] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-whatsapp"></i> WhatsApp
          </button>
          <button class="px-4 py-2 bg-[#333] text-white rounded hover:bg-[#222] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-github"></i> GitHub
          </button>
          <button class="px-4 py-2 bg-[#bd081c] text-white rounded hover:bg-[#a50718] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-pinterest"></i> Pinterest
          </button>
          <button class="px-4 py-2 bg-[#6441a5] text-white rounded hover:bg-[#573891] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-twitch"></i> Twitch
          </button>
          <button class="px-4 py-2 bg-[#1db954] text-white rounded hover:bg-[#1aa34a] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-spotify"></i> Spotify
          </button>
          <button class="px-4 py-2 bg-[#ff6600] text-white rounded hover:bg-[#e05b00] transition-colors inline-flex items-center gap-2">
            <i class="fa fa-rss"></i> RSS
          </button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="socialBrandCode" title="Social Brand Buttons" />
        </div>
      </div>

      <!-- Outline Social Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Outline Social Buttons</h2>
        <div class="flex flex-wrap gap-3">
          <button class="px-4 py-2 border-2 border-[#3b5998] text-[#3b5998] rounded hover:bg-[#3b5998] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-facebook"></i> Facebook
          </button>
          <button class="px-4 py-2 border-2 border-[#1da1f2] text-[#1da1f2] rounded hover:bg-[#1da1f2] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-twitter"></i> Twitter
          </button>
          <button class="px-4 py-2 border-2 border-[#dd4b39] text-[#dd4b39] rounded hover:bg-[#dd4b39] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-google"></i> Google
          </button>
          <button class="px-4 py-2 border-2 border-[#0077b5] text-[#0077b5] rounded hover:bg-[#0077b5] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-linkedin"></i> LinkedIn
          </button>
          <button class="px-4 py-2 border-2 border-[#e4405f] text-[#e4405f] rounded hover:bg-[#e4405f] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-instagram"></i> Instagram
          </button>
          <button class="px-4 py-2 border-2 border-[#ff0000] text-[#ff0000] rounded hover:bg-[#ff0000] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-youtube"></i> YouTube
          </button>
          <button class="px-4 py-2 border-2 border-[#25d366] text-[#25d366] rounded hover:bg-[#25d366] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-whatsapp"></i> WhatsApp
          </button>
          <button class="px-4 py-2 border-2 border-[#333] text-[#333] rounded hover:bg-[#333] hover:text-white transition-colors inline-flex items-center gap-2">
            <i class="fa fa-github"></i> GitHub
          </button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="outlineSocialCode" title="Outline Social Buttons" />
        </div>
      </div>

      <!-- Button Sizes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Social Button Sizes</h2>
        <div class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <button class="px-2 py-1 text-sm bg-[#3b5998] text-white rounded hover:bg-[#344e86] transition-colors inline-flex items-center gap-1">
              <i class="fa fa-facebook"></i> Small
            </button>
            <button class="px-4 py-2 bg-[#3b5998] text-white rounded hover:bg-[#344e86] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-facebook"></i> Default
            </button>
            <button class="px-6 py-3 text-lg bg-[#3b5998] text-white rounded hover:bg-[#344e86] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-facebook"></i> Large
            </button>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button class="px-2 py-1 text-sm bg-[#1da1f2] text-white rounded hover:bg-[#1a91da] transition-colors inline-flex items-center gap-1">
              <i class="fa fa-twitter"></i> Small
            </button>
            <button class="px-4 py-2 bg-[#1da1f2] text-white rounded hover:bg-[#1a91da] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-twitter"></i> Default
            </button>
            <button class="px-6 py-3 text-lg bg-[#1da1f2] text-white rounded hover:bg-[#1a91da] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-twitter"></i> Large
            </button>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button class="px-2 py-1 text-sm bg-[#dd4b39] text-white rounded hover:bg-[#c54434] transition-colors inline-flex items-center gap-1">
              <i class="fa fa-google"></i> Small
            </button>
            <button class="px-4 py-2 bg-[#dd4b39] text-white rounded hover:bg-[#c54434] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-google"></i> Default
            </button>
            <button class="px-6 py-3 text-lg bg-[#dd4b39] text-white rounded hover:bg-[#c54434] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-google"></i> Large
            </button>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="sizeButtonsCode" title="Social Button Sizes" />
        </div>
      </div>

      <!-- Social Buttons with Icons Only -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Icon Only Social Buttons</h2>
        <div class="space-y-4">
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Rounded Square</h3>
            <div class="flex flex-wrap gap-3">
              <button class="p-3 bg-[#3b5998] text-white rounded hover:bg-[#344e86] transition-colors">
                <i class="fa fa-facebook"></i>
              </button>
              <button class="p-3 bg-[#1da1f2] text-white rounded hover:bg-[#1a91da] transition-colors">
                <i class="fa fa-twitter"></i>
              </button>
              <button class="p-3 bg-[#dd4b39] text-white rounded hover:bg-[#c54434] transition-colors">
                <i class="fa fa-google"></i>
              </button>
              <button class="p-3 bg-[#0077b5] text-white rounded hover:bg-[#00669c] transition-colors">
                <i class="fa fa-linkedin"></i>
              </button>
              <button class="p-3 bg-[#e4405f] text-white rounded hover:bg-[#cd3954] transition-colors">
                <i class="fa fa-instagram"></i>
              </button>
              <button class="p-3 bg-[#ff0000] text-white rounded hover:bg-[#e00000] transition-colors">
                <i class="fa fa-youtube"></i>
              </button>
              <button class="p-3 bg-[#25d366] text-white rounded hover:bg-[#20bd5a] transition-colors">
                <i class="fa fa-whatsapp"></i>
              </button>
              <button class="p-3 bg-[#333] text-white rounded hover:bg-[#222] transition-colors">
                <i class="fa fa-github"></i>
              </button>
            </div>
          </div>
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Circle</h3>
            <div class="flex flex-wrap gap-3">
              <button class="p-3 bg-[#3b5998] text-white rounded-full hover:bg-[#344e86] transition-colors">
                <i class="fa fa-facebook"></i>
              </button>
              <button class="p-3 bg-[#1da1f2] text-white rounded-full hover:bg-[#1a91da] transition-colors">
                <i class="fa fa-twitter"></i>
              </button>
              <button class="p-3 bg-[#dd4b39] text-white rounded-full hover:bg-[#c54434] transition-colors">
                <i class="fa fa-google"></i>
              </button>
              <button class="p-3 bg-[#0077b5] text-white rounded-full hover:bg-[#00669c] transition-colors">
                <i class="fa fa-linkedin"></i>
              </button>
              <button class="p-3 bg-[#e4405f] text-white rounded-full hover:bg-[#cd3954] transition-colors">
                <i class="fa fa-instagram"></i>
              </button>
              <button class="p-3 bg-[#ff0000] text-white rounded-full hover:bg-[#e00000] transition-colors">
                <i class="fa fa-youtube"></i>
              </button>
              <button class="p-3 bg-[#25d366] text-white rounded-full hover:bg-[#20bd5a] transition-colors">
                <i class="fa fa-whatsapp"></i>
              </button>
              <button class="p-3 bg-[#333] text-white rounded-full hover:bg-[#222] transition-colors">
                <i class="fa fa-github"></i>
              </button>
            </div>
          </div>
          <div>
            <h3 class="text-sm font-medium text-gray-400 mb-2">Large Circle</h3>
            <div class="flex flex-wrap gap-3">
              <button class="p-4 bg-[#3b5998] text-white rounded-full text-lg hover:bg-[#344e86] transition-colors">
                <i class="fa fa-facebook"></i>
              </button>
              <button class="p-4 bg-[#1da1f2] text-white rounded-full text-lg hover:bg-[#1a91da] transition-colors">
                <i class="fa fa-twitter"></i>
              </button>
              <button class="p-4 bg-[#dd4b39] text-white rounded-full text-lg hover:bg-[#c54434] transition-colors">
                <i class="fa fa-google"></i>
              </button>
              <button class="p-4 bg-[#0077b5] text-white rounded-full text-lg hover:bg-[#00669c] transition-colors">
                <i class="fa fa-linkedin"></i>
              </button>
              <button class="p-4 bg-[#e4405f] text-white rounded-full text-lg hover:bg-[#cd3954] transition-colors">
                <i class="fa fa-instagram"></i>
              </button>
              <button class="p-4 bg-[#ff0000] text-white rounded-full text-lg hover:bg-[#e00000] transition-colors">
                <i class="fa fa-youtube"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="iconOnlyCode" title="Icon Only Social Buttons" />
        </div>
      </div>

      <!-- Social Buttons with Labels -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Social Buttons with Labels</h2>
        <div class="space-y-3">
          <button class="w-full px-4 py-3 bg-[#3b5998] text-white rounded hover:bg-[#344e86] transition-colors inline-flex items-center gap-3">
            <i class="fa fa-facebook w-5 text-center"></i>
            <span>Sign in with Facebook</span>
          </button>
          <button class="w-full px-4 py-3 bg-[#1da1f2] text-white rounded hover:bg-[#1a91da] transition-colors inline-flex items-center gap-3">
            <i class="fa fa-twitter w-5 text-center"></i>
            <span>Sign in with Twitter</span>
          </button>
          <button class="w-full px-4 py-3 bg-[#dd4b39] text-white rounded hover:bg-[#c54434] transition-colors inline-flex items-center gap-3">
            <i class="fa fa-google w-5 text-center"></i>
            <span>Sign in with Google</span>
          </button>
          <button class="w-full px-4 py-3 bg-[#0077b5] text-white rounded hover:bg-[#00669c] transition-colors inline-flex items-center gap-3">
            <i class="fa fa-linkedin w-5 text-center"></i>
            <span>Sign in with LinkedIn</span>
          </button>
          <button class="w-full px-4 py-3 bg-[#333] text-white rounded hover:bg-[#222] transition-colors inline-flex items-center gap-3">
            <i class="fa fa-github w-5 text-center"></i>
            <span>Sign in with GitHub</span>
          </button>
        </div>
        <div class="mt-6">
          <CodeBlock :code="labelButtonsCode" title="Social Buttons with Labels" />
        </div>
      </div>

      <!-- Pill Social Buttons -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Pill Social Buttons</h2>
        <div class="space-y-4">
          <div class="flex flex-wrap gap-3">
            <button class="px-4 py-2 bg-[#3b5998] text-white rounded-full hover:bg-[#344e86] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-facebook"></i> Facebook
            </button>
            <button class="px-4 py-2 bg-[#1da1f2] text-white rounded-full hover:bg-[#1a91da] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-twitter"></i> Twitter
            </button>
            <button class="px-4 py-2 bg-[#dd4b39] text-white rounded-full hover:bg-[#c54434] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-google"></i> Google
            </button>
            <button class="px-4 py-2 bg-[#0077b5] text-white rounded-full hover:bg-[#00669c] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-linkedin"></i> LinkedIn
            </button>
            <button class="px-4 py-2 bg-[#e4405f] text-white rounded-full hover:bg-[#cd3954] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-instagram"></i> Instagram
            </button>
            <button class="px-4 py-2 bg-[#333] text-white rounded-full hover:bg-[#222] transition-colors inline-flex items-center gap-2">
              <i class="fa fa-github"></i> GitHub
            </button>
          </div>
          <div class="flex flex-wrap gap-3">
            <button class="px-4 py-2 border-2 border-[#3b5998] text-[#3b5998] rounded-full hover:bg-[#3b5998] hover:text-white transition-colors inline-flex items-center gap-2">
              <i class="fa fa-facebook"></i> Facebook
            </button>
            <button class="px-4 py-2 border-2 border-[#1da1f2] text-[#1da1f2] rounded-full hover:bg-[#1da1f2] hover:text-white transition-colors inline-flex items-center gap-2">
              <i class="fa fa-twitter"></i> Twitter
            </button>
            <button class="px-4 py-2 border-2 border-[#dd4b39] text-[#dd4b39] rounded-full hover:bg-[#dd4b39] hover:text-white transition-colors inline-flex items-center gap-2">
              <i class="fa fa-google"></i> Google
            </button>
            <button class="px-4 py-2 border-2 border-[#0077b5] text-[#0077b5] rounded-full hover:bg-[#0077b5] hover:text-white transition-colors inline-flex items-center gap-2">
              <i class="fa fa-linkedin"></i> LinkedIn
            </button>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="pillSocialCode" title="Pill Social Buttons" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../components/ui/CodeBlock.vue'

const socialBrandCode = `<button class="px-4 py-2 bg-[#3b5998] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-facebook"></i> Facebook
</button>
<button class="px-4 py-2 bg-[#1da1f2] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-twitter"></i> Twitter
</button>
<button class="px-4 py-2 bg-[#dd4b39] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-google"></i> Google
</button>
<button class="px-4 py-2 bg-[#0077b5] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-linkedin"></i> LinkedIn
</button>
<button class="px-4 py-2 bg-[#e4405f] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-instagram"></i> Instagram
</button>
<button class="px-4 py-2 bg-[#ff0000] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-youtube"></i> YouTube
</button>
<button class="px-4 py-2 bg-[#25d366] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-whatsapp"></i> WhatsApp
</button>
<button class="px-4 py-2 bg-[#333] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-github"></i> GitHub
</button>`

const outlineSocialCode = `<button class="px-4 py-2 border-2 border-[#3b5998] text-[#3b5998] rounded hover:bg-[#3b5998] hover:text-white inline-flex items-center gap-2">
  <i class="fa fa-facebook"></i> Facebook
</button>
<button class="px-4 py-2 border-2 border-[#1da1f2] text-[#1da1f2] rounded hover:bg-[#1da1f2] hover:text-white inline-flex items-center gap-2">
  <i class="fa fa-twitter"></i> Twitter
</button>
<button class="px-4 py-2 border-2 border-[#dd4b39] text-[#dd4b39] rounded hover:bg-[#dd4b39] hover:text-white inline-flex items-center gap-2">
  <i class="fa fa-google"></i> Google
</button>
<button class="px-4 py-2 border-2 border-[#0077b5] text-[#0077b5] rounded hover:bg-[#0077b5] hover:text-white inline-flex items-center gap-2">
  <i class="fa fa-linkedin"></i> LinkedIn
</button>`

const sizeButtonsCode = `<!-- Small -->
<button class="px-2 py-1 text-sm bg-[#3b5998] text-white rounded inline-flex items-center gap-1">
  <i class="fa fa-facebook"></i> Small
</button>

<!-- Default -->
<button class="px-4 py-2 bg-[#3b5998] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-facebook"></i> Default
</button>

<!-- Large -->
<button class="px-6 py-3 text-lg bg-[#3b5998] text-white rounded inline-flex items-center gap-2">
  <i class="fa fa-facebook"></i> Large
</button>`

const iconOnlyCode = `<!-- Rounded Square -->
<button class="p-3 bg-[#3b5998] text-white rounded">
  <i class="fa fa-facebook"></i>
</button>

<!-- Circle -->
<button class="p-3 bg-[#3b5998] text-white rounded-full">
  <i class="fa fa-facebook"></i>
</button>

<!-- Large Circle -->
<button class="p-4 bg-[#3b5998] text-white rounded-full text-lg">
  <i class="fa fa-facebook"></i>
</button>`

const labelButtonsCode = `<button class="w-full px-4 py-3 bg-[#3b5998] text-white rounded inline-flex items-center gap-3">
  <i class="fa fa-facebook w-5 text-center"></i>
  <span>Sign in with Facebook</span>
</button>
<button class="w-full px-4 py-3 bg-[#1da1f2] text-white rounded inline-flex items-center gap-3">
  <i class="fa fa-twitter w-5 text-center"></i>
  <span>Sign in with Twitter</span>
</button>
<button class="w-full px-4 py-3 bg-[#dd4b39] text-white rounded inline-flex items-center gap-3">
  <i class="fa fa-google w-5 text-center"></i>
  <span>Sign in with Google</span>
</button>
<button class="w-full px-4 py-3 bg-[#333] text-white rounded inline-flex items-center gap-3">
  <i class="fa fa-github w-5 text-center"></i>
  <span>Sign in with GitHub</span>
</button>`

const pillSocialCode = `<!-- Solid Pill -->
<button class="px-4 py-2 bg-[#3b5998] text-white rounded-full inline-flex items-center gap-2">
  <i class="fa fa-facebook"></i> Facebook
</button>
<button class="px-4 py-2 bg-[#1da1f2] text-white rounded-full inline-flex items-center gap-2">
  <i class="fa fa-twitter"></i> Twitter
</button>

<!-- Outline Pill -->
<button class="px-4 py-2 border-2 border-[#3b5998] text-[#3b5998] rounded-full hover:bg-[#3b5998] hover:text-white inline-flex items-center gap-2">
  <i class="fa fa-facebook"></i> Facebook
</button>
<button class="px-4 py-2 border-2 border-[#1da1f2] text-[#1da1f2] rounded-full hover:bg-[#1da1f2] hover:text-white inline-flex items-center gap-2">
  <i class="fa fa-twitter"></i> Twitter
</button>`
</script>
