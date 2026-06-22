<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const props = defineProps({
  minified: Boolean,
  mobileOpen: Boolean
})
const emit = defineEmits(['toggle-minify', 'close-mobile'])
const { t } = useI18n()

const showProfile = ref(false)
const openMenus = ref(['Dashboard'])

const menuItems = [
  { labelKey: 'sidebar.menu.dashboard', icon: 'fa-sitemap', sub: [
    { labelKey: 'sidebar.menu.dashboardV1', to: '/dashboard-v1' },
    { labelKey: 'sidebar.menu.dashboardV2', to: '/dashboard-v2' },
    { labelKey: 'sidebar.menu.dashboardV3', active: true, to: '/' }
  ]},
  { labelKey: 'sidebar.menu.aiStudio', icon: 'fa-microchip', badge: 'NEW', sub: [
    { labelKey: 'sidebar.menu.aiChat', to: '/ai-chat' },
    { labelKey: 'sidebar.menu.aiImage', to: '/ai-image-generator' }
  ]},
  { labelKey: 'sidebar.menu.email', icon: 'fa-hdd', count: 10, sub: [
    { labelKey: 'sidebar.menu.inbox', to: '/email/inbox' },
    { labelKey: 'sidebar.menu.compose', to: '/email/compose' },
    { labelKey: 'sidebar.menu.detail', to: '/email/detail' }
  ]},
  { labelKey: 'sidebar.menu.emailTemplate', icon: 'fa-envelope', sub: [
    { labelKey: 'sidebar.menu.systemTemplate', to: '/email-system' },
    { labelKey: 'sidebar.menu.newsletterTemplate', to: '/email-newsletter' }
  ]},
  { labelKey: 'sidebar.menu.widgets', icon: 'fab fa-simplybuilt', badge: 'NEW', to: '/widgets' },
  { labelKey: 'sidebar.menu.uiElements', icon: 'fa-gem', badge: 'NEW', sub: [
    { labelKey: 'sidebar.menu.general', to: '/ui-general' },
    { labelKey: 'sidebar.menu.typography', to: '/ui-typography' },
    { labelKey: 'sidebar.menu.tabsAccordions', to: '/ui-tabs-accordions' },
    { labelKey: 'sidebar.menu.unlimitedNavTabs', to: '/ui-unlimited-tabs' },
    { labelKey: 'sidebar.menu.modalNotification', to: '/ui-modal-notification' },
    { labelKey: 'sidebar.menu.widgetBoxes', to: '/ui-widget-boxes' },
    { labelKey: 'sidebar.menu.mediaObject', to: '/ui-media-object' },
    { labelKey: 'sidebar.menu.buttons', to: '/ui-buttons' },
    { labelKey: 'sidebar.menu.fontawesome', to: '/ui-fontawesome' },
    { labelKey: 'sidebar.menu.bootstrapIcons', to: '/ui-bootstrap-icons' },
    { labelKey: 'sidebar.menu.duotoneIcons', to: '/ui-duotone-icons' },
    { labelKey: 'sidebar.menu.simpleLineIcons', to: '/ui-simple-line-icons' },
    { labelKey: 'sidebar.menu.ionicons', to: '/ui-ionicons' },
    { labelKey: 'sidebar.menu.treeView', to: '/ui-tree' },
    { labelKey: 'sidebar.menu.languageBar', to: '/ui-language-bar' },
    { labelKey: 'sidebar.menu.socialButtons', to: '/ui-social-buttons' },
    { labelKey: 'sidebar.menu.introJs', to: '/ui-intro-js' },
    { labelKey: 'sidebar.menu.offcanvasToasts', to: '/ui-offcanvas-toasts' }
  ]},
  { labelKey: 'sidebar.menu.formStuff', icon: 'fa-list-ol', badge: 'NEW', sub: [
    { labelKey: 'sidebar.menu.formElements', to: '/form-elements' }, { labelKey: 'sidebar.menu.formPlugins', to: '/form-plugins' },
    { labelKey: 'sidebar.menu.formSlider', to: '/form-slider' },     { labelKey: 'sidebar.menu.formValidation', to: '/form-validation' },
    { labelKey: 'sidebar.menu.wizards', to: '/form-wizards' }, { labelKey: 'sidebar.menu.wysiwyg', to: '/form-wysiwyg' }, { labelKey: 'sidebar.menu.xEditable', to: '/form-x-editable' },
    { labelKey: 'sidebar.menu.multipleFileUpload', to: '/form-file-upload' }, { labelKey: 'sidebar.menu.summernote', to: '/form-summernote' }, { labelKey: 'sidebar.menu.dropzone', to: '/form-dropzone' }
  ]},
  { labelKey: 'sidebar.menu.tables', icon: 'fa-table', sub: [
    { labelKey: 'sidebar.menu.basicTables', to: '/table-basic' },
    { labelKey: 'sidebar.menu.managedTables', sub: [
      { labelKey: 'sidebar.menu.default', to: '/table-managed' }, { labelKey: 'sidebar.menu.buttons', to: '/table-buttons' }, { labelKey: 'sidebar.menu.colReorder', to: '/table-colreorder' },
      { labelKey: 'sidebar.menu.fixedColumn', to: '/table-fixed-column' }, { labelKey: 'sidebar.menu.fixedHeader', to: '/table-fixed-header' }, { labelKey: 'sidebar.menu.keyTable', to: '/table-keytable' },
      { labelKey: 'sidebar.menu.responsive', to: '/table-responsive' }, { labelKey: 'sidebar.menu.rowReorder', to: '/table-rowreorder' }, { labelKey: 'sidebar.menu.scroller', to: '/table-scroller' },
      { labelKey: 'sidebar.menu.select', to: '/table-select' }, { labelKey: 'sidebar.menu.extensionCombination', to: '/table-combine' }
    ]}
  ]},
  { labelKey: 'sidebar.menu.posSystem', icon: 'fa-cash-register', badge: 'NEW', sub: [
    { labelKey: 'sidebar.menu.customerOrder', to: '/pos/customer-order' }, { labelKey: 'sidebar.menu.kitchenOrder', to: '/pos/kitchen-order' },
    { labelKey: 'sidebar.menu.counterCheckout', to: '/pos/counter-checkout' }, { labelKey: 'sidebar.menu.tableBooking', to: '/pos/table-booking' }, { labelKey: 'sidebar.menu.menuStock', to: '/pos/menu-stock' }
  ]},
  { labelKey: 'sidebar.menu.chart', icon: 'fa-chart-pie', sub: [
    { labelKey: 'sidebar.menu.flotChart', to: '/chart-flot' }, { labelKey: 'sidebar.menu.chartJs', to: '/chart-js' }, { labelKey: 'sidebar.menu.d3Chart', to: '/chart-d3' }, { labelKey: 'sidebar.menu.apexChart', to: '/chart-apex' }
  ]},
  { labelKey: 'sidebar.menu.calendar', icon: 'fa-calendar', to: '/calendar' },
  { labelKey: 'sidebar.menu.map', icon: 'fa-map', sub: [
    { labelKey: 'sidebar.menu.vectorMap', to: '/map-vector' }, { labelKey: 'sidebar.menu.googleMap', to: '/map-google' }
  ]},
  { labelKey: 'sidebar.menu.gallery', icon: 'fa-image', sub: [
    { labelKey: 'sidebar.menu.galleryV1', to: '/gallery' }, { labelKey: 'sidebar.menu.galleryV2', to: '/gallery-v2' }
  ]},
  { labelKey: 'sidebar.menu.pageOptions', icon: 'fa-cogs', badge: 'NEW', sub: [
    { labelKey: 'sidebar.menu.blankPage', to: '/page-blank' }, { labelKey: 'sidebar.menu.pageWithFooter', to: '/page-footer' },
    { labelKey: 'sidebar.menu.pageWithFixedFooter', to: '/page-fixed-footer' }, { labelKey: 'sidebar.menu.pageWithoutSidebar', to: '/page-no-sidebar' },
    { labelKey: 'sidebar.menu.pageWithRightSidebar', to: '/page-right-sidebar' }, { labelKey: 'sidebar.menu.pageWithMinifiedSidebar', to: '/page-minified-sidebar' },
    { labelKey: 'sidebar.menu.pageWithTwoSidebar', to: '/page-two-sidebar' }, { labelKey: 'sidebar.menu.fullHeightContent', to: '/page-full-height' },
    { labelKey: 'sidebar.menu.pageWithWideSidebar', to: '/page-wide-sidebar' }, { labelKey: 'sidebar.menu.pageWithLightSidebar', to: '/page-light-sidebar' },
    { labelKey: 'sidebar.menu.pageWithMegaMenu', to: '/page-mega-menu' }, { labelKey: 'sidebar.menu.pageWithTopMenu', to: '/page-top-menu' },
    { labelKey: 'sidebar.menu.pageWithBoxedLayout', to: '/page-boxed-layout' }, { labelKey: 'sidebar.menu.pageWithMixedMenu', to: '/page-mixed-menu' },
    { labelKey: 'sidebar.menu.boxedLayoutWithMixedMenu', to: '/page-boxed-mixed' }, { labelKey: 'sidebar.menu.pageWithTransparentSidebar', to: '/page-transparent-sidebar' },
    { labelKey: 'sidebar.menu.pageWithSearchSidebar', to: '/page-search-sidebar' }, { labelKey: 'sidebar.menu.pageWithHoverSidebar', to: '/page-hover-sidebar' }
  ]},
  { labelKey: 'sidebar.menu.extra', icon: 'fa-gift', badge: 'NEW', sub: [
    { labelKey: 'sidebar.menu.timeline', to: '/timeline' }, { labelKey: 'sidebar.menu.comingSoon', to: '/coming-soon' }, { labelKey: 'sidebar.menu.searchResults', to: '/search-results' },
    { labelKey: 'sidebar.menu.invoice', to: '/invoice' }, { labelKey: 'sidebar.menu.error404', to: '/404' }, { labelKey: 'sidebar.menu.profilePage', to: '/profile' },
    { labelKey: 'sidebar.menu.scrumBoard', to: '/scrum-board' }, { labelKey: 'sidebar.menu.orders', to: '/orders' }, { labelKey: 'sidebar.menu.orderDetails', to: '/order-details' },
    { labelKey: 'sidebar.menu.products', to: '/products' }, { labelKey: 'sidebar.menu.productDetails', to: '/product-details' },
    { labelKey: 'sidebar.menu.dataManagement', to: '/data-management' },
    { labelKey: 'sidebar.menu.fileManager', to: '/file-manager' }, { labelKey: 'sidebar.menu.cookieBanner', to: '/cookie-banner' },
    { labelKey: 'sidebar.menu.pricingPage', to: '/pricing' },
    { labelKey: 'sidebar.menu.messengerPage', to: '/messenger' }, { labelKey: 'sidebar.menu.settingsPage', to: '/settings' }
  ]},
  { labelKey: 'sidebar.menu.loginRegister', icon: 'fa-key', sub: [
    { labelKey: 'sidebar.menu.login', to: '/login' }, { labelKey: 'sidebar.menu.loginV2', to: '/login-v2' }, { labelKey: 'sidebar.menu.loginV3', to: '/login-v3' }, { labelKey: 'sidebar.menu.registerV3', to: '/register-v3' }
  ]},
  { labelKey: 'sidebar.menu.landingPage', icon: 'fa-crown', to: '/landing' },
  { labelKey: 'sidebar.menu.helper', icon: 'fa-medkit', sub: [
    { labelKey: 'sidebar.menu.predefinedCss', to: '/helper-css' }
  ]}
]

function getLabel(item) {
  return item.labelKey ? t(item.labelKey) : item.label
}

function toggleMenu(labelKey) {
  const idx = openMenus.value.indexOf(labelKey)
  if (idx >= 0) openMenus.value.splice(idx, 1)
  else openMenus.value.push(labelKey)
}

function isOpen(labelKey) {
  return openMenus.value.includes(labelKey)
}
</script>

<template>
  <div v-if="mobileOpen" class="fixed inset-0 bg-black/50 z-40 lg:hidden" @click="emit('close-mobile')" />

  <aside
    class="fixed top-[50px] left-0 bottom-0 bg-[#1a1d23] z-40 transition-all duration-300 flex flex-col border-r border-white/5"
    :class="[
      minified ? 'w-[50px]' : 'w-[250px]',
      mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
    ]"
  >
    <div v-if="!minified" class="p-4 border-b border-white/5">
      <button class="flex items-center gap-3 w-full text-left" @click="showProfile = !showProfile">
        <div class="flex-shrink-0">
          <img src="/img/user/user-13.svg" class="w-10 h-10 rounded object-cover" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium text-white flex items-center">
            <span class="truncate">Sean Ngu</span>
            <i class="fa fa-caret-down ml-auto text-white/40 text-xs transition-transform" :class="{ 'rotate-180': showProfile }"></i>
          </div>
          <div class="text-[11px] text-white/40">Frontend developer</div>
        </div>
      </button>
      <div v-if="showProfile" class="mt-3 space-y-1">
        <a href="#" class="flex items-center gap-2 px-2 py-1.5 text-sm text-white/60 hover:text-white rounded hover:bg-white/5">
          <i class="fa fa-cog w-4 text-center"></i> {{ t('sidebar.profile.settings') }}
        </a>
        <a href="#" class="flex items-center gap-2 px-2 py-1.5 text-sm text-white/60 hover:text-white rounded hover:bg-white/5">
          <i class="fa fa-pencil-alt w-4 text-center"></i> {{ t('sidebar.profile.feedback') }}
        </a>
        <a href="#" class="flex items-center gap-2 px-2 py-1.5 text-sm text-white/60 hover:text-white rounded hover:bg-white/5">
          <i class="fa fa-question-circle w-4 text-center"></i> {{ t('sidebar.profile.helps') }}
        </a>
      </div>
    </div>

    <nav class="flex-1 overflow-y-auto py-2">
      <div v-if="!minified" class="px-4 py-1.5 text-[10px] font-bold text-white/30 uppercase tracking-wider">{{ t('sidebar.navigation') }}</div>

      <template v-for="item in menuItems" :key="item.labelKey || item.label">
        <div>
          <router-link
            v-if="item.to && !item.sub"
            :to="item.to"
            class="flex items-center w-full px-4 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            :class="{ 'justify-center': minified }"
          >
            <i :class="['fa', item.icon, minified ? '' : 'w-5 text-center mr-3']"></i>
            <span v-if="!minified" class="flex-1 text-left">{{ getLabel(item) }}</span>
            <span v-if="!minified && item.badge" class="ml-1 px-1.5 py-0.5 bg-teal/20 text-teal text-[10px] rounded font-semibold">{{ item.badge }}</span>
          </router-link>
          <button
            v-else
            class="flex items-center w-full px-4 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            :class="{ 'justify-center': minified }"
            @click="item.sub ? toggleMenu(item.labelKey || item.label) : null"
          >
            <i :class="['fa', item.icon, minified ? '' : 'w-5 text-center mr-3']"></i>
            <span v-if="!minified" class="flex-1 text-left">{{ getLabel(item) }}</span>
            <span v-if="!minified && item.badge" class="ml-1 px-1.5 py-0.5 bg-teal/20 text-teal text-[10px] rounded font-semibold">{{ item.badge }}</span>
            <span v-if="!minified && item.count" class="ml-1 px-1.5 py-0.5 bg-red-500/20 text-red-400 text-[10px] rounded font-semibold">{{ item.count }}</span>
            <i v-if="!minified && item.sub" class="fa fa-caret-down ml-auto text-[10px] text-white/30 transition-transform" :class="{ 'rotate-180': isOpen(item.labelKey || item.label) }"></i>
          </button>

          <div v-if="item.sub && isOpen(item.labelKey || item.label) && !minified" class="bg-white/[0.02]">
            <template v-for="child in item.sub" :key="child.labelKey || child.label">
              <div>
                <button
                  v-if="child.sub"
                  class="flex items-center w-full pl-12 pr-4 py-1.5 text-sm text-white/50 hover:text-white hover:bg-white/5"
                  @click="toggleMenu(child.labelKey || child.label)"
                >
                  <span class="flex-1 text-left">{{ getLabel(child) }}</span>
                  <i class="fa fa-caret-down ml-auto text-[10px] text-white/30 transition-transform" :class="{ 'rotate-180': isOpen(child.labelKey || child.label) }"></i>
                </button>
                <router-link
                  v-else-if="child.to"
                  :to="child.to"
                  class="flex items-center pl-12 pr-4 py-1.5 text-sm hover:bg-white/5"
                  :class="child.active ? 'text-teal' : 'text-white/50 hover:text-white'"
                >
                  {{ getLabel(child) }}
                </router-link>
                <a
                  v-else
                  href="#"
                  class="flex items-center pl-12 pr-4 py-1.5 text-sm hover:bg-white/5"
                  :class="child.active ? 'text-teal' : 'text-white/50 hover:text-white'"
                >
                  {{ getLabel(child) }}
                </a>
                <div v-if="child.sub && isOpen(child.labelKey || child.label)">
                  <a
                    v-for="gc in child.sub" :key="gc.labelKey || gc.label"
                    href="#"
                    class="flex items-center pl-20 pr-4 py-1.5 text-sm text-white/40 hover:text-white hover:bg-white/5"
                  >
                    {{ getLabel(gc) }}
                  </a>
                </div>
              </div>
            </template>
          </div>
        </div>
      </template>
    </nav>

    <div class="p-2 border-t border-white/5 hidden lg:flex justify-end">
      <button
        class="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white rounded hover:bg-white/5"
        @click="emit('toggle-minify')"
      >
        <i class="fa fa-angle-double-left text-sm" :class="{ 'rotate-180': minified }"></i>
      </button>
    </div>
  </aside>
</template>
