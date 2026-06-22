<script setup>
import { reactive, ref } from 'vue'
import { useI18n } from '../composables/useI18n'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

const { t } = useI18n()
const showModal = ref(false)
const newEventTitle = ref('')
const pendingDateInfo = ref(null)

const draggableEvents = [
  { title: t('calendar.meeting'), color: '#10b981' },
  { title: t('calendar.development'), color: '#3b82f6' },
  { title: t('calendar.discussion'), color: '#f59e0b' },
  { title: t('calendar.briefing'), color: '#ef4444' },
  { title: t('calendar.brainstorm'), color: '#6b7280' }
]

function getDateStr(offsetDays) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().split('T')[0]
}

const calendarOptions = reactive({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
  initialView: 'dayGridMonth',
  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay'
  },
  editable: true,
  droppable: true,
  events: [
    { title: 'Meeting with Client', start: getDateStr(0), color: '#10b981' },
    { title: 'IOS App Development', start: getDateStr(1), end: getDateStr(3), color: '#3b82f6' },
    { title: 'Group Discussion', start: getDateStr(5), color: '#f59e0b' },
    { title: 'New System Briefing', start: getDateStr(8), color: '#ef4444' },
    { title: 'Brainstorming', start: getDateStr(12), end: getDateStr(14), color: '#6b7280' }
  ],
  dateClick(info) {
    pendingDateInfo.value = info
    newEventTitle.value = ''
    showModal.value = true
  }
})

function addEvent() {
  if (!newEventTitle.value.trim() || !pendingDateInfo.value) return
  calendarOptions.events.push({
    title: newEventTitle.value.trim(),
    start: pendingDateInfo.value.dateStr,
    allDay: pendingDateInfo.value.allDay
  })
  showModal.value = false
  newEventTitle.value = ''
  pendingDateInfo.value = null
}
</script>

<template>
  <div>
    <ol class="flex items-center gap-1 text-xs text-white/40 float-right mb-2">
      <li><a href="#">{{ t('breadcrumb.home') }}</a></li>
      <li>/</li>
      <li class="text-white/60">{{ t('calendar.title') }}</li>
    </ol>
    <h1 class="text-2xl font-semibold text-white mb-6 clear-right">{{ t('calendar.title') }}</h1>

    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Draggable Events Sidebar -->
      <div class="lg:w-[220px] flex-shrink-0">
        <div class="bg-gray-800 rounded-lg p-4">
          <h4 class="text-sm font-medium text-white mb-3">{{ t('calendar.draggableEvents') }}</h4>
          <div class="space-y-2" id="external-events">
            <div v-for="(evt, i) in draggableEvents" :key="i"
              class="fc-event flex items-center gap-2 px-3 py-2 rounded text-sm text-white cursor-move hover:opacity-80 transition-opacity"
              :style="{ backgroundColor: evt.color }"
              :data-color="evt.color"
              :data-title="evt.title">
              <span class="w-2 h-2 rounded-full bg-white/50"></span>
              {{ evt.title }}
            </div>
          </div>

          <h4 class="text-sm font-medium text-white mt-6 mb-3">{{ t('calendar.otherEvents') }}</h4>
          <div class="space-y-2">
            <div v-for="i in 5" :key="i" class="flex items-center gap-2 px-3 py-2 rounded text-sm text-white/50 bg-white/5">
              <span class="w-2 h-2 rounded-full bg-gray-500"></span>
              Other Event
            </div>
          </div>
        </div>
      </div>

      <!-- Calendar -->
      <div class="flex-1 min-w-0">
        <div class="bg-gray-800 rounded-lg p-4 calendar-container">
          <FullCalendar :options="calendarOptions" />
        </div>
      </div>
    </div>
  </div>

  <!-- Add Event Modal -->
  <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="showModal = false">
    <div class="rounded-lg w-full max-w-sm p-6" style="background: var(--bg-card)">
      <h3 class="font-medium mb-4" style="color: var(--text-primary)">Add Event</h3>
      <div class="mb-3 text-sm" style="color: var(--text-muted)">
        {{ pendingDateInfo?.dateStr }}
      </div>
      <input v-model="newEventTitle" @keydown.enter="addEvent" type="text"
        class="w-full h-10 px-3 rounded text-sm focus:outline-none focus:border-teal mb-4"
        style="background: var(--bg-input); border: 1px solid var(--border-color); color: var(--text-primary)"
        placeholder="Event title..." />
      <div class="flex justify-end gap-2">
        <button @click="showModal = false" class="px-4 py-2 text-sm rounded" style="background: var(--bg-input); color: var(--text-secondary)">Cancel</button>
        <button @click="addEvent" class="px-4 py-2 bg-teal text-white text-sm rounded hover:bg-teal/90">Add</button>
      </div>
    </div>
  </div>
</template>

<style>
/*
 * Reset Tailwind v4 preflight that breaks FullCalendar table rendering.
 * FullCalendar renders its grid using <table> elements. Tailwind's preflight
 * sets all tables to border-collapse:separate and strips borders/padding,
 * which makes the calendar grid invisible.
 */
.calendar-container .fc table {
  border-collapse: collapse;
  border-spacing: 0;
}
.calendar-container .fc th,
.calendar-container .fc td {
  border: 1px solid rgba(255,255,255,0.1);
  padding: 0;
  vertical-align: top;
}
.calendar-container .fc td.fc-daygrid-day {
  min-height: 80px;
}
.calendar-container .fc .fc-scrollgrid {
  border: 1px solid rgba(255,255,255,0.1);
}
.calendar-container .fc .fc-daygrid-day-top {
  display: flex;
  flex-direction: row;
  padding: 4px 8px;
}
.calendar-container .fc .fc-daygrid-day-number {
  color: rgba(255,255,255,0.6);
  font-size: 0.8rem;
  text-decoration: none;
  padding: 0;
}
.calendar-container .fc .fc-toolbar-title {
  color: white;
  font-size: 1.1rem;
}
.calendar-container .fc .fc-toolbar {
  margin-bottom: 1em;
}
.calendar-container .fc .fc-button {
  background: rgba(255,255,255,0.1);
  border-color: rgba(255,255,255,0.1);
  color: white;
  font-size: 0.75rem;
  text-transform: capitalize;
  padding: 6px 12px;
  line-height: 1.5;
  border-radius: 4px;
  box-shadow: none;
  cursor: pointer;
}
.calendar-container .fc .fc-button:hover {
  background: rgba(255,255,255,0.2);
}
.calendar-container .fc .fc-button-active {
  background: #14b8a6 !important;
  border-color: #14b8a6 !important;
}
.calendar-container .fc .fc-col-header-cell-cushion {
  color: rgba(255,255,255,0.5);
  font-size: 0.75rem;
  padding: 8px 0;
  text-decoration: none;
}
.calendar-container .fc .fc-event {
  border: none;
  padding: 2px 6px;
  font-size: 0.75rem;
  border-radius: 4px;
  cursor: pointer;
}
.calendar-container .fc .fc-daygrid-day.fc-day-today {
  background: rgba(20,184,166,0.1);
}
.calendar-container .fc .fc-daygrid-day.fc-day-today .fc-daygrid-day-number {
  color: #14b8a6;
  font-weight: bold;
}
.calendar-container .fc .fc-col-header {
  background: rgba(255,255,255,0.03);
}
.calendar-container .fc .fc-daygrid-day.fc-day-other .fc-daygrid-day-number {
  color: rgba(255,255,255,0.2);
}
.calendar-container .fc .fc-daygrid-day:hover {
  background: rgba(255,255,255,0.03);
}
.calendar-container .fc .fc-highlight {
  background: rgba(20,184,166,0.15);
}
</style>
