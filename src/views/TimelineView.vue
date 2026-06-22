<script setup>
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const events = [
  { date: '2025-06-20', title: 'System Update v3.2 Released', desc: 'New features include improved dashboard analytics, real-time notifications, and enhanced security protocols.', icon: 'fa-rocket', color: 'bg-teal' },
  { date: '2025-06-18', title: 'Team Meeting - Q3 Planning', desc: 'Discussed roadmap for Q3 including new product features, marketing campaigns, and infrastructure upgrades.', icon: 'fa-users', color: 'bg-blue-500' },
  { date: '2025-06-15', title: 'New Client Onboarded', desc: 'Successfully onboarded Acme Corp with custom enterprise solution. 500+ user licenses activated.', icon: 'fa-handshake', color: 'bg-green-500' },
  { date: '2025-06-12', title: 'Server Migration Complete', desc: 'Migrated all services to new cloud infrastructure with zero downtime. Performance improved by 40%.', icon: 'fa-server', color: 'bg-purple-500' },
  { date: '2025-06-10', title: 'Security Audit Passed', desc: 'Third-party security audit completed with no critical findings. All compliance requirements met.', icon: 'fa-shield-alt', color: 'bg-yellow-500' },
  { date: '2025-06-08', title: 'Product Launch Event', desc: 'Launched Color Admin v2.0 at the annual developer conference. Over 1,000 attendees registered.', icon: 'fa-star', color: 'bg-red-500' },
  { date: '2025-06-05', title: 'Database Optimization', desc: 'Optimized database queries resulting in 60% reduction in average response time across all endpoints.', icon: 'fa-database', color: 'bg-cyan-500' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('timeline.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('timeline.title') }}</h1>

    <div class="relative max-w-3xl mx-auto">
      <!-- Vertical line -->
      <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px"></div>

      <div v-for="(evt, i) in events" :key="i" class="relative flex items-start mb-8"
        :class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'">
        <!-- Timeline dot -->
        <div class="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 rounded-full flex items-center justify-center z-10"
          :class="evt.color">
          <i :class="['fa', evt.icon, 'text-white text-xs']"></i>
        </div>

        <!-- Content -->
        <div class="ml-12 md:ml-0 md:w-[calc(50%-2rem)]"
          :class="i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'">
          <div class="bg-gray-800 rounded-lg p-4">
            <div class="text-xs text-white/40 mb-1">{{ evt.date }}</div>
            <h3 class="text-white font-medium text-sm mb-2">{{ evt.title }}</h3>
            <p class="text-white/50 text-xs leading-relaxed">{{ evt.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
