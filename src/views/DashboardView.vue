<script setup>
import { useI18n } from '../composables/useI18n'
import DateRangeFilter from '../components/DateRangeFilter.vue'
import TotalSalesCard from '../components/TotalSalesCard.vue'
import ConversionRateCard from '../components/ConversionRateCard.vue'
import StoreSessionsCard from '../components/StoreSessionsCard.vue'
import VisitorsAnalyticsChart from '../components/VisitorsAnalyticsChart.vue'
import SessionByLocation from '../components/SessionByLocation.vue'
import SalesBySocialSource from '../components/SalesBySocialSource.vue'
import TopProducts from '../components/TopProducts.vue'
import MarketingCampaign from '../components/MarketingCampaign.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#" class="hover:text-white">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li><a href="#" class="hover:text-white">{{ t('breadcrumb.dashboard') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('dashboard.title') }}</li>
    </ol>

    <h1 class="text-2xl font-semibold text-white mb-3 clear-right">{{ t('dashboard.title') }}</h1>

    <DateRangeFilter />

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-0 xl:gap-4">
      <TotalSalesCard />
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-4">
        <ConversionRateCard />
        <StoreSessionsCard />
      </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-0 xl:gap-4">
      <div class="xl:col-span-2">
        <VisitorsAnalyticsChart />
      </div>
      <SessionByLocation />
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-0 xl:gap-4">
      <SalesBySocialSource />
      <TopProducts />
      <MarketingCampaign />
    </div>
  </div>
</template>
