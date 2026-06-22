import { ref, watch } from 'vue'

const THEME_KEY = 'color-admin-theme'
const COLOR_KEY = 'color-admin-color'

const isDark = ref(localStorage.getItem(THEME_KEY) !== 'light')
const primaryColor = ref(localStorage.getItem(COLOR_KEY) || '#00aca0')

const colorMap = {
  '#ef4444': 'Red',
  '#ec4899': 'Pink',
  '#f97316': 'Orange',
  '#eab308': 'Yellow',
  '#84cc16': 'Lime',
  '#22c55e': 'Green',
  '#00aca0': 'Default',
  '#06b6d4': 'Cyan',
  '#3b82f6': 'Blue',
  '#a855f7': 'Purple',
  '#6561e4': 'Indigo',
  '#6b7280': 'Black'
}

function applyTheme() {
  const root = document.documentElement
  if (isDark.value) {
    root.removeAttribute('data-theme')
    root.style.removeProperty('--bg-page')
    root.style.removeProperty('--bg-card')
    root.style.removeProperty('--bg-input')
    root.style.removeProperty('--bg-hover')
    root.style.removeProperty('--text-primary')
    root.style.removeProperty('--text-secondary')
    root.style.removeProperty('--text-muted')
    root.style.removeProperty('--border-color')
    root.style.removeProperty('--header-bg')
    root.style.removeProperty('--sidebar-bg')
  } else {
    root.setAttribute('data-theme', 'light')
    root.style.setProperty('--bg-page', '#f0f2f5')
    root.style.setProperty('--bg-card', '#ffffff')
    root.style.setProperty('--bg-input', '#f5f5f5')
    root.style.setProperty('--bg-hover', '#f0f0f0')
    root.style.setProperty('--text-primary', '#1a1d23')
    root.style.setProperty('--text-secondary', '#495057')
    root.style.setProperty('--text-muted', '#adb5bd')
    root.style.setProperty('--border-color', '#e9ecef')
    root.style.setProperty('--header-bg', '#ffffff')
    root.style.setProperty('--sidebar-bg', '#ffffff')
  }
  root.style.setProperty('--color-primary', primaryColor.value)
}

function toggleDark() {
  isDark.value = !isDark.value
  localStorage.setItem(THEME_KEY, isDark.value ? 'dark' : 'light')
  applyTheme()
}

function setPrimaryColor(color) {
  primaryColor.value = color
  localStorage.setItem(COLOR_KEY, color)
  applyTheme()
}

// Apply on load
applyTheme()

export function useTheme() {
  return {
    isDark,
    primaryColor,
    colorMap,
    toggleDark,
    setPrimaryColor
  }
}
