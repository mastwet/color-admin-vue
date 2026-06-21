import { ref, onMounted } from 'vue'

export function useAnimatedNumber(target, duration = 1000) {
  const current = ref(0)

  function animate() {
    const start = performance.now()
    const from = current.value

    function step(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      current.value = from + (target - from) * eased
      if (progress < 1) requestAnimationFrame(step)
    }

    requestAnimationFrame(step)
  }

  onMounted(animate)
  return current
}
