import { onUnmounted, ref, watch } from 'vue'

// Keep the user's pause state independent of tab, viewport and document visibility.
export function usePlayback(
  duration: number,
  active: () => boolean,
  reduced: () => boolean,
  autoplay: boolean,
) {
  const elapsed = ref(0)
  const playing = ref(autoplay)
  let frame = 0
  let previous: number | undefined

  function advance(now: number) {
    elapsed.value = Math.min(duration, elapsed.value + (now - (previous ?? now)))
    previous = now
    if (elapsed.value === duration) playing.value = false
    else frame = requestAnimationFrame(advance)
  }

  function stop() {
    cancelAnimationFrame(frame)
    previous = undefined
  }

  function replay() {
    elapsed.value = 0
    playing.value = true
  }

  function toggle() {
    if (elapsed.value === duration) replay()
    else playing.value = !playing.value
  }

  watch(reduced, value => {
    if (value) {
      playing.value = false
      elapsed.value = duration
    }
  }, { immediate: true })
  watch([active, playing], ([visible, run]) => {
    if (typeof window === 'undefined') return
    stop()
    if (visible && run) frame = requestAnimationFrame(advance)
  }, { immediate: true })
  onUnmounted(stop)
  return { elapsed, playing, toggle, replay }
}
