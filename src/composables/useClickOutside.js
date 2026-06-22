import { onMounted, onUnmounted } from 'vue'

export function useClickOutside(elementRef, callback) {
  function handler(event) {
    if (elementRef.value && !elementRef.value.contains(event.target)) {
      callback()
    }
  }

  onMounted(() => document.addEventListener('mousedown', handler))
  onUnmounted(() => document.removeEventListener('mousedown', handler))
}
