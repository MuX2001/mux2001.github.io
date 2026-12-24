<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { useLocale } from '../composables/useLocale'
import { usePlayback } from '../composables/usePlayback'

const props = defineProps<{ image: string; period: number; active: boolean; reduced: boolean }>()
const { t } = useLocale()
type Track = { color: string; samples: number[][] }
const tracks = shallowRef<Track[]>([])
const unavailable = ref(false)
// Both recorded trials span 30 controller updates. Animation is opt-in.
const duration = 30 * props.period
const { elapsed, playing, toggle } = usePlayback(duration, () => props.active, () => props.reduced, false)

// Read the original vertices in sample order. Arc-length playback would erase
// velocity changes, including the stationary samples at the end of Mode A.
watch(() => props.active, async (active, _, onCleanup) => {
  if (!active || tracks.value.length) return
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  try {
    const response = await fetch(props.image, { signal: controller.signal })
    const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml')
    const paths = Array.from(svg.querySelectorAll('path[data-controller]'), path => ({
      color: path.getAttribute('stroke')!,
      samples: path.getAttribute('d')!.slice(1).split(/\s+/).map(pair => pair.split(',').map(Number)),
    }))
    if (!paths.length || paths.some(p => p.samples.length !== 31)) throw new Error('Missing path samples')
    tracks.value = paths
  } catch {
    if (!controller.signal.aborted) unavailable.value = true
  }
}, { immediate: true })

const markers = computed(() => {
  if (!elapsed.value || elapsed.value === duration) return []
  const position = elapsed.value / props.period
  const i = Math.floor(position)
  return tracks.value.map(({ color, samples }) => {
    const [x, y] = samples[i].map((v, axis) => v + (position - i) * (samples[i + 1][axis] - v))
    return { color, x, y }
  })
})
</script>

<template>
  <svg class="markers" viewBox="0 0 800 500" aria-hidden="true">
    <circle v-for="p in markers" :key="p.color" :cx="p.x" :cy="p.y" r="11" :fill="p.color" stroke="#faf9f6" stroke-width="4" />
  </svg>
  <button v-if="!unavailable" type="button" :disabled="!tracks.length" @click="toggle">
    <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor" aria-hidden="true">
      <path :d="playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2 0L12 6 2 12z'" />
    </svg>
    {{ playing ? t({ en: 'Pause', zh: '暂停' }) : t({ en: 'Play paths', zh: '播放轨迹' }) }}
  </button>
</template>

<style scoped>
.markers { position: absolute; inset: 1px 1px auto; width: calc(100% - 2px); pointer-events: none; }
button {
  border: 0;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 4px;
  font-size: .8125rem;
  min-height: 34px;
  min-width: 5.5rem;
}
</style>
