<script setup>
import { useI18n } from '../composables/useI18n'
import Panel from '../components/ui/Panel.vue'

const { t } = useI18n()

const stats = [
  { label: 'Daily Visitors', value: '1,284', icon: 'fa-users', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'New Orders', value: '64', icon: 'fa-shopping-cart', color: 'text-green-400', bg: 'bg-green-500/10' },
  { label: 'Bug Reports', value: '12', icon: 'fa-bug', color: 'text-red-400', bg: 'bg-red-500/10' },
  { label: 'Revenue', value: '$12,430', icon: 'fa-dollar-sign', color: 'text-yellow-400', bg: 'bg-yellow-500/10' }
]

const listItems = [
  { title: 'Color Admin v2.0', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', time: '2 min ago', color: 'bg-blue-500' },
  { title: 'New user registration', desc: 'New user registered successfully.', time: '15 min ago', color: 'bg-green-500' },
  { title: 'Server warning', desc: 'CPU usage exceeded 90%.', time: '1 hour ago', color: 'bg-yellow-500' },
  { title: 'Payment received', desc: 'Invoice #1234 paid.', time: '3 hours ago', color: 'bg-teal' }
]
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('widgets.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-1 clear-right">{{ t('widgets.title') }}</h1>
    <p class="text-white/40 text-sm mb-6">{{ t('widgets.subtitle') }}</p>

    <!-- Stat Widgets -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
      <div v-for="s in stats" :key="s.label" class="bg-gray-800 rounded-lg p-5 flex items-center gap-4">
        <div :class="[s.bg, 'w-12 h-12 rounded-lg flex items-center justify-center']">
          <i :class="['fa', s.icon, s.color, 'text-xl']"></i>
        </div>
        <div>
          <div class="text-2xl font-bold text-white">{{ s.value }}</div>
          <div class="text-xs text-white/40">{{ s.label }}</div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <!-- Chart Widget -->
      <Panel title="Traffic Sources">
        <div class="flex items-center justify-between mb-4">
          <div>
            <div class="text-3xl font-bold text-white">92,345</div>
            <div class="text-xs text-white/40">Total Visits</div>
          </div>
          <div class="text-right">
            <div class="text-green-400 text-sm"><i class="fa fa-caret-up"></i> 12.5%</div>
            <div class="text-xs text-white/40">vs last week</div>
          </div>
        </div>
        <div class="h-40 flex items-end gap-1">
          <div v-for="(h, i) in [40,65,45,80,55,70,60,85,50,75,65,90]" :key="i" class="flex-1 bg-teal/30 rounded-t" :style="{ height: h + '%' }"></div>
        </div>
        <div class="flex justify-between text-[10px] text-white/30 mt-1">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
        </div>
      </Panel>

      <!-- List Widget -->
      <Panel title="Recent Activities">
        <div class="space-y-3">
          <div v-for="item in listItems" :key="item.title" class="flex items-start gap-3">
            <div :class="[item.color, 'w-2 h-2 rounded-full mt-2 flex-shrink-0']"></div>
            <div class="flex-1 min-w-0">
              <div class="text-sm text-white font-medium">{{ item.title }}</div>
              <div class="text-xs text-white/40">{{ item.desc }}</div>
            </div>
            <div class="text-[10px] text-white/30 flex-shrink-0">{{ item.time }}</div>
          </div>
        </div>
      </Panel>

      <!-- Todo Widget -->
      <Panel title="Todo List">
        <div class="space-y-2">
          <label v-for="(todo, i) in ['Buy groceries', 'Finish report', 'Call dentist', 'Review PR #42', 'Update dependencies']" :key="i" class="flex items-center gap-3 p-2 rounded hover:bg-white/5 cursor-pointer">
            <input type="checkbox" :checked="i < 2" class="w-4 h-4 rounded border-white/20 bg-white/5 text-teal focus:ring-teal" />
            <span class="text-sm text-white/70" :class="{ 'line-through text-white/30': i < 2 }">{{ todo }}</span>
          </label>
        </div>
      </Panel>

      <!-- Social Stats Widget -->
      <Panel title="Social Stats">
        <div class="space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded bg-blue-600 flex items-center justify-center"><i class="fab fa-facebook-f text-white"></i></div>
            <div class="flex-1"><div class="text-sm text-white">Facebook</div><div class="text-xs text-white/40">45,230 Likes</div></div>
            <div class="text-green-400 text-xs"><i class="fa fa-caret-up"></i> 2.5%</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded bg-sky-500 flex items-center justify-center"><i class="fab fa-twitter text-white"></i></div>
            <div class="flex-1"><div class="text-sm text-white">Twitter</div><div class="text-xs text-white/40">12,430 Followers</div></div>
            <div class="text-green-400 text-xs"><i class="fa fa-caret-up"></i> 5.1%</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"><i class="fab fa-instagram text-white"></i></div>
            <div class="flex-1"><div class="text-sm text-white">Instagram</div><div class="text-xs text-white/40">8,640 Followers</div></div>
            <div class="text-red-400 text-xs"><i class="fa fa-caret-down"></i> 1.2%</div>
          </div>
        </div>
      </Panel>
    </div>
  </div>
</template>
