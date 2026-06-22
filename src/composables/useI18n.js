import { ref, computed } from 'vue'
import en from '../locales/en.json'
import zh from '../locales/zh.json'

const locale = ref(localStorage.getItem('locale') || 'en')

const messages = { en, zh }

export function useI18n() {
  const t = (key) => {
    const dict = messages[locale.value]
    if (key in dict) return dict[key]
    const parts = key.split('.')
    for (let i = parts.length - 1; i >= 1; i--) {
      const prefix = parts.slice(0, i).join('.')
      if (prefix in dict) {
        let value = dict[prefix]
        for (let j = i; j < parts.length; j++) {
          if (value && typeof value === 'object') value = value[parts[j]]
          else return key
        }
        return value ?? key
      }
    }
    return key
  }

  const setLocale = (newLocale) => {
    locale.value = newLocale
    localStorage.setItem('locale', newLocale)
  }

  const currentLocale = computed(() => locale.value)

  return { t, setLocale, currentLocale, locale }
}
