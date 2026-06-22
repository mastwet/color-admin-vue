import { createRouter, createWebHistory } from 'vue-router'

const AdminLayout = () => import('../layouts/AdminLayout.vue')
const uiView = (name) => () => import(`../views/ui/${name}.vue`)

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/',
    component: AdminLayout,
    children: [
      { path: '', name: 'dashboard', component: () => import('../views/DashboardView.vue') },
      { path: 'ai-chat', name: 'ai-chat', component: () => import('../views/AiChatView.vue') },
      { path: 'ui-general', name: 'ui-general', component: () => import('../views/UiGeneralView.vue') },
      { path: 'ui-typography', name: 'ui-typography', component: uiView('UiTypographyView') },
      { path: 'ui-tabs-accordions', name: 'ui-tabs-accordions', component: uiView('UiTabsAccordionsView') },
      { path: 'ui-unlimited-tabs', name: 'ui-unlimited-tabs', component: uiView('UiUnlimitedTabsView') },
      { path: 'ui-modal-notification', name: 'ui-modal-notification', component: uiView('UiModalNotificationView') },
      { path: 'ui-widget-boxes', name: 'ui-widget-boxes', component: uiView('UiWidgetBoxesView') },
      { path: 'ui-media-object', name: 'ui-media-object', component: uiView('UiMediaObjectView') },
      { path: 'ui-buttons', name: 'ui-buttons', component: uiView('UiButtonsView') },
      { path: 'ui-fontawesome', name: 'ui-fontawesome', component: uiView('UiFontawesomeView') },
      { path: 'ui-bootstrap-icons', name: 'ui-bootstrap-icons', component: uiView('UiBootstrapIconsView') },
      { path: 'ui-duotone-icons', name: 'ui-duotone-icons', component: uiView('UiDuotoneIconsView') },
      { path: 'ui-simple-line-icons', name: 'ui-simple-line-icons', component: uiView('UiSimpleLineIconsView') },
      { path: 'ui-ionicons', name: 'ui-ionicons', component: uiView('UiIoniconsView') },
      { path: 'ui-tree', name: 'ui-tree', component: uiView('UiTreeView') },
      { path: 'ui-language-bar', name: 'ui-language-bar', component: uiView('UiLanguageBarView') },
      { path: 'ui-social-buttons', name: 'ui-social-buttons', component: uiView('UiSocialButtonsView') },
      { path: 'ui-intro-js', name: 'ui-intro-js', component: uiView('UiIntroJsView') },
      { path: 'ui-offcanvas-toasts', name: 'ui-offcanvas-toasts', component: uiView('UiOffcanvasToastsView') },

      // Email
      { path: 'email/inbox', name: 'email-inbox', component: () => import('../views/email/EmailInboxView.vue') },
      { path: 'email/compose', name: 'email-compose', component: () => import('../views/email/EmailComposeView.vue') },
      { path: 'email/detail', name: 'email-detail', component: () => import('../views/email/EmailDetailView.vue') },

      // Tables
      { path: 'table-basic', name: 'table-basic', component: () => import('../views/TableBasicView.vue') },

      // Forms
      { path: 'form-elements', name: 'form-elements', component: () => import('../views/FormElementsView.vue') },

      // Calendar
      { path: 'calendar', name: 'calendar', component: () => import('../views/CalendarView.vue') },

      // Widgets
      { path: 'widgets', name: 'widgets', component: () => import('../views/WidgetsView.vue') },

      // Invoice
      { path: 'invoice', name: 'invoice', component: () => import('../views/InvoiceView.vue') },

      // Profile
      { path: 'profile', name: 'profile', component: () => import('../views/ProfileView.vue') },

      // Extra
      { path: 'timeline', name: 'timeline', component: () => import('../views/TimelineView.vue') },
      { path: 'search-results', name: 'search-results', component: () => import('../views/SearchResultsView.vue') },
      { path: 'pricing', name: 'pricing', component: () => import('../views/PricingView.vue') },
      { path: 'settings', name: 'settings', component: () => import('../views/SettingsView.vue') },

      // Gallery
      { path: 'gallery', name: 'gallery', component: () => import('../views/GalleryView.vue') },

      // Charts
      { path: 'chart-apex', name: 'chart-apex', component: () => import('../views/ChartApexView.vue') },
      { path: 'chart-js', name: 'chart-js', component: () => import('../views/ChartJsView.vue') },

      // Charts (continued)
      { path: 'chart-flot', name: 'chart-flot', component: () => import('../views/ChartFlotView.vue') },
      { path: 'chart-d3', name: 'chart-d3', component: () => import('../views/ChartD3View.vue') },

      // Forms
      { path: 'form-validation', name: 'form-validation', component: () => import('../views/FormValidationView.vue') },
      { path: 'form-wizards', name: 'form-wizards', component: () => import('../views/FormWizardsView.vue') },

      // Error
      { path: '404', name: 'error-404', component: () => import('../views/Error404View.vue') },

      // Extra
      { path: 'coming-soon', name: 'coming-soon', component: () => import('../views/ComingSoonView.vue') },
      { path: 'messenger', name: 'messenger', component: () => import('../views/MessengerView.vue') },
      { path: 'data-management', name: 'data-management', component: () => import('../views/DataManagementView.vue') },
      { path: 'orders', name: 'orders', component: () => import('../views/OrdersView.vue') },
      { path: 'order-details', name: 'order-details', component: () => import('../views/OrderDetailsView.vue') },
      { path: 'products', name: 'products', component: () => import('../views/ProductsView.vue') },
      { path: 'product-details', name: 'product-details', component: () => import('../views/ProductDetailsView.vue') },

      // Forms
      { path: 'form-plugins', name: 'form-plugins', component: () => import('../views/FormPluginsView.vue') },
      { path: 'form-slider', name: 'form-slider', component: () => import('../views/FormSliderView.vue') },

      // POS
      { path: 'pos/customer-order', name: 'pos-customer-order', component: () => import('../views/pos/CustomerOrderView.vue') },

      // Landing (inside AdminLayout for sidebar access)
      { path: 'landing', name: 'landing', component: () => import('../views/LandingView.vue') },

      // Scrum Board
      { path: 'scrum-board', name: 'scrum-board', component: () => import('../views/ScrumBoardView.vue') },

      // File Manager
      { path: 'file-manager', name: 'file-manager', component: () => import('../views/FileManagerView.vue') },

      // Gallery
      { path: 'gallery-v2', name: 'gallery-v2', component: () => import('../views/GalleryV2View.vue') },

      // Cookie Banner
      { path: 'cookie-banner', name: 'cookie-banner', component: () => import('../views/CookieBannerView.vue') },

      // Email Templates
      { path: 'email-system', name: 'email-system', component: () => import('../views/EmailSystemView.vue') },
      { path: 'email-newsletter', name: 'email-newsletter', component: () => import('../views/EmailNewsletterView.vue') },

      // Forms
      { path: 'form-wysiwyg', name: 'form-wysiwyg', component: () => import('../views/FormWysiwygView.vue') },
      { path: 'form-file-upload', name: 'form-file-upload', component: () => import('../views/FormFileUploadView.vue') },

      // Forms (continued)
      { path: 'form-summernote', name: 'form-summernote', component: () => import('../views/FormSummernoteView.vue') },
      { path: 'form-dropzone', name: 'form-dropzone', component: () => import('../views/FormDropzoneView.vue') },

      // Helper
      { path: 'helper-css', name: 'helper-css', component: () => import('../views/HelperCssView.vue') },

      // Dashboards
      { path: 'dashboard-v1', name: 'dashboard-v1', component: () => import('../views/DashboardV1View.vue') },
      { path: 'dashboard-v2', name: 'dashboard-v2', component: () => import('../views/DashboardV2View.vue') },

      // Tables
      { path: 'table-managed', name: 'table-managed', component: () => import('../views/TableManagedView.vue') },

      // Managed Tables
      { path: 'table-buttons', name: 'table-buttons', component: () => import('../views/tables/TableButtonsView.vue') },
      { path: 'table-colreorder', name: 'table-colreorder', component: () => import('../views/tables/TableColReorderView.vue') },
      { path: 'table-fixed-column', name: 'table-fixed-column', component: () => import('../views/tables/TableFixedColumnView.vue') },
      { path: 'table-fixed-header', name: 'table-fixed-header', component: () => import('../views/tables/TableFixedHeaderView.vue') },
      { path: 'table-keytable', name: 'table-keytable', component: () => import('../views/tables/TableKeyTableView.vue') },
      { path: 'table-responsive', name: 'table-responsive', component: () => import('../views/tables/TableResponsiveView.vue') },
      { path: 'table-rowreorder', name: 'table-rowreorder', component: () => import('../views/tables/TableRowReorderView.vue') },
      { path: 'table-scroller', name: 'table-scroller', component: () => import('../views/tables/TableScrollerView.vue') },
      { path: 'table-select', name: 'table-select', component: () => import('../views/tables/TableSelectView.vue') },
      { path: 'table-combine', name: 'table-combine', component: () => import('../views/tables/TableCombineView.vue') },

      // POS
      { path: 'pos/kitchen-order', name: 'pos-kitchen-order', component: () => import('../views/pos/KitchenOrderView.vue') },
      { path: 'pos/counter-checkout', name: 'pos-counter-checkout', component: () => import('../views/pos/CounterCheckoutView.vue') },
      { path: 'pos/table-booking', name: 'pos-table-booking', component: () => import('../views/pos/TableBookingView.vue') },
      { path: 'pos/menu-stock', name: 'pos-menu-stock', component: () => import('../views/pos/MenuStockView.vue') },

      // Page Options
      { path: 'page-footer', name: 'page-footer', component: () => import('../views/pages/PageFooterView.vue') },
      { path: 'page-no-sidebar', name: 'page-no-sidebar', component: () => import('../views/pages/PageNoSidebarView.vue') },
      { path: 'page-right-sidebar', name: 'page-right-sidebar', component: () => import('../views/pages/PageRightSidebarView.vue') },
      { path: 'page-two-sidebar', name: 'page-two-sidebar', component: () => import('../views/pages/PageTwoSidebarView.vue') },
      { path: 'page-wide-sidebar', name: 'page-wide-sidebar', component: () => import('../views/pages/PageWideSidebarView.vue') },
      { path: 'page-light-sidebar', name: 'page-light-sidebar', component: () => import('../views/pages/PageLightSidebarView.vue') },
      { path: 'page-boxed-layout', name: 'page-boxed-layout', component: () => import('../views/pages/PageBoxedLayoutView.vue') },
      { path: 'page-full-height', name: 'page-full-height', component: () => import('../views/pages/PageFullHeightView.vue') },

      // Page Options (continued)
      { path: 'page-blank', name: 'page-blank', component: () => import('../views/pages/PageBlankView.vue') },
      { path: 'page-fixed-footer', name: 'page-fixed-footer', component: () => import('../views/pages/PageFixedFooterView.vue') },
      { path: 'page-minified-sidebar', name: 'page-minified-sidebar', component: () => import('../views/pages/PageMinifiedSidebarView.vue') },
      { path: 'page-mega-menu', name: 'page-mega-menu', component: () => import('../views/pages/PageMegaMenuView.vue') },
      { path: 'page-top-menu', name: 'page-top-menu', component: () => import('../views/pages/PageTopMenuView.vue') },
      { path: 'page-mixed-menu', name: 'page-mixed-menu', component: () => import('../views/pages/PageMixedMenuView.vue') },
      { path: 'page-boxed-mixed', name: 'page-boxed-mixed', component: () => import('../views/pages/PageBoxedMixedView.vue') },
      { path: 'page-transparent-sidebar', name: 'page-transparent-sidebar', component: () => import('../views/pages/PageTransparentSidebarView.vue') },
      { path: 'page-search-sidebar', name: 'page-search-sidebar', component: () => import('../views/pages/PageSearchSidebarView.vue') },
      { path: 'page-hover-sidebar', name: 'page-hover-sidebar', component: () => import('../views/pages/PageHoverSidebarView.vue') },

      // Forms
      { path: 'form-x-editable', name: 'form-x-editable', component: () => import('../views/FormXEditableView.vue') },

      // Maps
      { path: 'map-vector', name: 'map-vector', component: () => import('../views/MapVectorView.vue') },
      { path: 'map-google', name: 'map-google', component: () => import('../views/MapGoogleView.vue') },

      // AI
      { path: 'ai-image-generator', name: 'ai-image-generator', component: () => import('../views/AiImageGeneratorView.vue') }
    ]
  },
  // Auth pages (outside AdminLayout)
  { path: '/login-v2', name: 'login-v2', component: () => import('../views/auth/LoginV2View.vue') },
  { path: '/login-v3', name: 'login-v3', component: () => import('../views/auth/LoginV3View.vue') },
  { path: '/register-v3', name: 'register-v3', component: () => import('../views/auth/RegisterV3View.vue') },

  // 404 catch-all
  { path: '/:pathMatch(.*)*', redirect: '/404' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  const name = to.name ? String(to.name).replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Page'
  document.title = `Color Admin | ${name}`
})

export default router
