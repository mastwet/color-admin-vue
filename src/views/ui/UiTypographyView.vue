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
          <li class="text-white font-medium">Typography</li>
        </ol>
      </nav>
      <h1 class="text-3xl font-bold text-white mt-4">Typography</h1>
      <p class="text-gray-400 mt-1">Documentation and examples for typography, headings, body text, lists, and more.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Headings -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Headings</h2>
        <div class="space-y-4">
          <div>
            <h1 class="text-4xl font-bold text-white">h1. Bootstrap heading</h1>
          </div>
          <div>
            <h2 class="text-3xl font-bold text-white">h2. Bootstrap heading</h2>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-white">h3. Bootstrap heading</h3>
          </div>
          <div>
            <h4 class="text-xl font-bold text-white">h4. Bootstrap heading</h4>
          </div>
          <div>
            <h5 class="text-lg font-bold text-white">h5. Bootstrap heading</h5>
          </div>
          <div>
            <h6 class="text-base font-bold text-white">h6. Bootstrap heading</h6>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="headingsCode" language="html" />
        </div>
      </div>

      <!-- Customizing Headings -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Customizing Headings</h2>
        <div class="space-y-4">
          <div>
            <h3 class="text-2xl font-bold text-white">
              Fancy display heading
              <small class="text-sm font-normal text-gray-400">With faded secondary text</small>
            </h3>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-white">
              Fancy display heading
              <small class="text-sm font-normal text-gray-400">With muted secondary text</small>
            </h3>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-white">
              Fancy display heading
              <small class="text-sm font-normal text-gray-400">With subtle secondary text</small>
            </h3>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="customHeadingsCode" language="html" />
        </div>
      </div>

      <!-- Display Headings -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Display Headings</h2>
        <div class="space-y-6">
          <div>
            <h1 class="text-8xl font-bold text-white">Display 1</h1>
          </div>
          <div>
            <h2 class="text-7xl font-bold text-white">Display 2</h2>
          </div>
          <div>
            <h3 class="text-6xl font-bold text-white">Display 3</h3>
          </div>
          <div>
            <h4 class="text-5xl font-bold text-white">Display 4</h4>
          </div>
          <div>
            <h5 class="text-4xl font-bold text-white">Display 5</h5>
          </div>
          <div>
            <h6 class="text-3xl font-bold text-white">Display 6</h6>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="displayHeadingsCode" language="html" />
        </div>
      </div>

      <!-- Lead & Blockquotes -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Lead & Blockquotes</h2>
        <div class="space-y-6">
          <p class="text-lg text-gray-300">
            Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Duis mollis, est non commodo luctus.
          </p>
          <blockquote class="border-l-4 border-blue-500 pl-4 italic text-gray-300">
            <p class="mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <footer class="text-sm text-gray-400">
              — Someone famous in <cite>Source Title</cite>
            </footer>
          </blockquote>
          <blockquote class="border-l-4 border-blue-500 pl-4 text-center italic text-gray-300">
            <p class="mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <footer class="text-sm text-gray-400">
              — Someone famous in <cite>Source Title</cite>
            </footer>
          </blockquote>
        </div>
        <div class="mt-6">
          <CodeBlock :code="blockquotesCode" language="html" />
        </div>
      </div>

      <!-- Lists - Unordered -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Lists</h2>
        <div class="grid grid-cols-2 gap-6">
          <div>
            <h3 class="text-lg font-medium text-white mb-2">Unordered</h3>
            <ul class="list-disc list-inside text-gray-300 space-y-1">
              <li>Lorem ipsum dolor sit amet</li>
              <li>Consectetur adipiscing elit</li>
              <li>Integer molestie lorem at massa</li>
              <li>Facilisis in pretium nisl aliquet</li>
              <li>
                Nulla volutpat aliquam velit
                <ul class="list-disc list-inside ml-4 mt-1 space-y-1">
                  <li>Phasellus iaculis neque</li>
                  <li>Purus sodales ultricies</li>
                  <li>Vestibulum laoreet porttitor sem</li>
                </ul>
              </li>
              <li>Faucibus porta lacus fringilla vel</li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-medium text-white mb-2">Ordered</h3>
            <ol class="list-decimal list-inside text-gray-300 space-y-1">
              <li>Lorem ipsum dolor sit amet</li>
              <li>Consectetur adipiscing elit</li>
              <li>Integer molestie lorem at massa</li>
              <li>Facilisis in pretium nisl aliquet</li>
              <li>Nulla volutpat aliquam velit</li>
              <li>Faucibus porta lacus fringilla vel</li>
            </ol>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="listsCode" language="html" />
        </div>
      </div>

      <!-- Unstyled & Inline Lists -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Unstyled & Inline Lists</h2>
        <div class="space-y-6">
          <div>
            <h3 class="text-lg font-medium text-white mb-2">Unstyled</h3>
            <ul class="text-gray-300 space-y-1">
              <li>Lorem ipsum dolor sit amet</li>
              <li>Consectetur adipiscing elit</li>
              <li>Integer molestie lorem at massa</li>
              <li>Facilisis in pretium nisl aliquet</li>
              <li>Nulla volutpat aliquam velit</li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-medium text-white mb-2">Inline</h3>
            <ul class="flex flex-wrap gap-4 text-gray-300">
              <li>Lorem ipsum</li>
              <li>·</li>
              <li>Consectetur adipiscing</li>
              <li>·</li>
              <li>Integer molestie</li>
            </ul>
          </div>
        </div>
        <div class="mt-6">
          <CodeBlock :code="unstyledListsCode" language="html" />
        </div>
      </div>

      <!-- Inline Text Elements -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Inline Text Elements</h2>
        <div class="space-y-4 text-gray-300">
          <p>
            You can use the mark tag to <mark class="bg-yellow-500/30 text-yellow-200 px-1 rounded">highlight</mark> text.
          </p>
          <p><del>This line of text is meant to be treated as deleted text.</del></p>
          <p><s>This line of text is meant to be treated as no longer accurate.</s></p>
          <p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
          <p><u>This line of text will render as underlined.</u></p>
          <p><small class="text-sm">This line of text is meant to be treated as fine print.</small></p>
          <p><strong>This line rendered as bold text.</strong></p>
          <p><em>This line rendered as italicized text.</em></p>
          <p>
            <abbr title="attribute" class="underline decoration-dotted cursor-help">attr</abbr>
          </p>
          <p>
            <span class="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-xs font-medium">NEW</span>
            Example of a custom inline badge element.
          </p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="inlineElementsCode" language="html" />
        </div>
      </div>

      <!-- Text Utilities -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Text Utilities</h2>
        <div class="space-y-4">
          <p class="text-left text-gray-300">Left aligned text on all viewport sizes.</p>
          <p class="text-center text-gray-300">Center aligned text on all viewport sizes.</p>
          <p class="text-right text-gray-300">Right aligned text on all viewport sizes.</p>
          <p class="text-gray-300">
            <span class="font-bold text-white">Font weight:</span>
            <span class="font-light ml-2">Light</span>
            <span class="font-normal ml-2">Normal</span>
            <span class="font-medium ml-2">Medium</span>
            <span class="font-semibold ml-2">Semibold</span>
            <span class="font-bold ml-2">Bold</span>
          </p>
          <p class="text-gray-300">
            <span class="font-bold text-white">Text transform:</span>
            <span class="lowercase ml-2">lowercase</span>
            <span class="uppercase ml-2">uppercase</span>
            <span class="capitalize ml-2">capitalize</span>
          </p>
          <p class="text-gray-300">
            <span class="font-bold text-white">Monospace:</span>
            <code class="bg-gray-700 px-2 py-0.5 rounded text-sm ml-2 font-mono">inline code</code>
          </p>
        </div>
        <div class="mt-6">
          <CodeBlock :code="textUtilitiesCode" language="html" />
        </div>
      </div>

      <!-- Description List -->
      <div class="bg-gray-800 rounded-lg p-6">
        <h2 class="text-xl font-semibold text-white mb-4">Description List Alignment</h2>
        <dl class="space-y-3">
          <div class="flex">
            <dt class="w-1/3 text-gray-400 font-medium">Description lists</dt>
            <dd class="w-2/3 text-gray-300">A description list is perfect for defining terms.</dd>
          </div>
          <div class="flex">
            <dt class="w-1/3 text-gray-400 font-medium">Euismod</dt>
            <dd class="w-2/3 text-gray-300">Vestibulum id ligula porta felis euismod semper eget lacinia odio sem nec elit.</dd>
          </div>
          <div class="flex">
            <dt class="w-1/3 text-gray-400 font-medium">Malesuada porta</dt>
            <dd class="w-2/3 text-gray-300">Etiam porta sem malesuada magna mollis euismod.</dd>
          </div>
          <div class="flex">
            <dt class="w-1/3 text-gray-400 font-medium">Truncated term</dt>
            <dd class="w-2/3 text-gray-300 truncate">Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.</dd>
          </div>
          <div class="flex">
            <dt class="w-1/3 text-gray-400 font-medium">Nesting</dt>
            <dd class="w-2/3 text-gray-300">
              <dl class="space-y-2">
                <div class="flex">
                  <dt class="w-1/3 text-gray-400">Nested definition list</dt>
                  <dd class="w-2/3 text-gray-300">Aenean posuere, tortor sed cursus feugiat nunc augue.</dd>
                </div>
              </dl>
            </dd>
          </div>
        </dl>
        <div class="mt-6">
          <CodeBlock :code="descriptionListCode" language="html" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../components/ui/CodeBlock.vue'

const headingsCode = `<h1>h1. Bootstrap heading</h1>
<h2>h2. Bootstrap heading</h2>
<h3>h3. Bootstrap heading</h3>
<h4>h4. Bootstrap heading</h4>
<h5>h5. Bootstrap heading</h5>
<h6>h6. Bootstrap heading</h6>`

const customHeadingsCode = `<h3>
  Fancy display heading
  <small class="text-muted">With faded secondary text</small>
</h3>`

const displayHeadingsCode = `<h1 class="display-1">Display 1</h1>
<h2 class="display-2">Display 2</h2>
<h3 class="display-3">Display 3</h3>
<h4 class="display-4">Display 4</h4>
<h5 class="display-5">Display 5</h5>
<h6 class="display-6">Display 6</h6>`

const blockquotesCode = `<blockquote class="border-l-4 border-blue-500 pl-4 italic">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  <footer>
    — Someone famous in <cite>Source Title</cite>
  </footer>
</blockquote>

<!-- Center aligned -->
<blockquote class="border-l-4 border-blue-500 pl-4 text-center italic">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  <footer>
    — Someone famous in <cite>Source Title</cite>
  </footer>
</blockquote>`

const listsCode = `<!-- Unordered -->
<ul class="list-disc list-inside">
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
  <li>Nulla volutpat aliquam velit
    <ul class="list-disc list-inside ml-4">
      <li>Phasellus iaculis neque</li>
    </ul>
  </li>
</ul>

<!-- Ordered -->
<ol class="list-decimal list-inside">
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
</ol>`

const unstyledListsCode = `<!-- Unstyled -->
<ul>
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
  <li>Integer molestie lorem at massa</li>
</ul>

<!-- Inline -->
<ul class="flex flex-wrap gap-4">
  <li>Lorem ipsum</li>
  <li>·</li>
  <li>Consectetur adipiscing</li>
  <li>·</li>
  <li>Integer molestie</li>
</ul>`

const inlineElementsCode = `<p>You can use the mark tag to <mark>highlight</mark> text.</p>
<p><del>This line of text is meant to be treated as deleted text.</del></p>
<p><s>This line of text is meant to be treated as no longer accurate.</s></p>
<p><ins>This line of text is meant to be treated as an addition.</ins></p>
<p><u>This line of text will render as underlined.</u></p>
<p><small>This line of text is meant to be treated as fine print.</small></p>
<p><strong>This line rendered as bold text.</strong></p>
<p><em>This line rendered as italicized text.</em></p>
<p><abbr title="attribute">attr</abbr></p>`

const textUtilitiesCode = `<!-- Text alignment -->
<p class="text-left">Left aligned text</p>
<p class="text-center">Center aligned text</p>
<p class="text-right">Right aligned text</p>

<!-- Font weight -->
<span class="font-light">Light</span>
<span class="font-normal">Normal</span>
<span class="font-medium">Medium</span>
<span class="font-semibold">Semibold</span>
<span class="font-bold">Bold</span>

<!-- Text transform -->
<span class="lowercase">lowercase</span>
<span class="uppercase">uppercase</span>
<span class="capitalize">capitalize</span>

<!-- Inline code -->
<code class="bg-gray-700 px-2 py-0.5 rounded text-sm font-mono">inline code</code>`

const descriptionListCode = `<dl class="space-y-3">
  <div class="flex">
    <dt class="w-1/3">Description lists</dt>
    <dd class="w-2/3">A description list is perfect for defining terms.</dd>
  </div>
  <div class="flex">
    <dt class="w-1/3">Euismod</dt>
    <dd class="w-2/3">Vestibulum id ligula porta felis euismod semper.</dd>
  </div>
  <div class="flex">
    <dt class="w-1/3">Truncated term</dt>
    <dd class="w-2/3 truncate">Long description that will be truncated...</dd>
  </div>
</dl>`
</script>
