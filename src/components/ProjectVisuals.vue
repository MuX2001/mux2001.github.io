<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ProjectView } from '../data/projectVisuals'
import NavigationReplay from './NavigationReplay.vue'
import { useLocale } from '../composables/useLocale'

const props = defineProps<{ views: ProjectView[]; active?: boolean; reduced?: boolean }>()
const { t } = useLocale()
const index = ref(0)
const view = computed(() => props.views[index.value])
const player = ref<HTMLVideoElement>()

const playing = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const unavailable = ref(false)

function play(video: HTMLVideoElement) {
  video.play().catch(() => { playing.value = false })
}
function toggle() {
  const video = player.value
  if (!video) return
  if (video.paused) play(video)
  else video.pause()
}
function seek(event: Event) {
  if (player.value) player.value.currentTime = (event.target as HTMLInputElement).valueAsNumber
}

// The media selector only selects a recording. Preserve an explicit pause
// across tab and viewport changes, and leave reduced-motion playback opt-in.
let resume = false
watch([player, () => props.active, () => props.reduced], ([video, active, reduced], [previous, wasActive, wasReduced]) => {
  if (previous !== video) {
    currentTime.value = duration.value = 0
    playing.value = unavailable.value = false
    resume = !reduced
  }
  if (!video) return
  if (reduced && !wasReduced) {
    resume = false
    video.pause()
  } else if (!active && wasActive && video === previous) {
    resume = !video.paused
    video.pause()
  } else if (active && resume) play(video)
}, { flush: 'post' })
</script>

<template>
  <figure class="project-views">
    <div class="view-frame">
      <video v-if="view.video" ref="player" :preload="active ? 'metadata' : 'none'" :src="view.video" :poster="view.image" :aria-label="t(view.alt)"
        width="1280" height="800" muted playsinline loop
        @play="playing = true" @pause="playing = false" @error="unavailable = true"
        @loadedmetadata="duration = player?.duration || 0" @timeupdate="currentTime = player?.currentTime || 0" />
      <a v-else :href="view.image" target="_blank" rel="noopener" :title="t({ en: 'Open full-size image', zh: '查看原图' })">
        <img :src="view.image" :alt="t(view.alt)" width="800" height="500" loading="lazy" />
      </a>
      <ul class="view-legend" :aria-label="t({ en: 'Legend', zh: '图例' })">
        <li v-for="entry in view.legend" :key="entry.mark">
          <span :class="entry.mark" aria-hidden="true"></span>{{ t(entry.label) }}
        </li>
      </ul>
    </div>
    <div v-if="view.video && !unavailable" class="playback">
      <button type="button" @click="toggle">
        <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true">
          <path :d="playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2 0L12 6 2 12z'" />
        </svg>
        {{ playing ? t({ en: 'Pause', zh: '暂停' }) : t({ en: 'Play', zh: '播放' }) }}
      </button>
      <input type="range" min="0" :max="duration" step="0.01" :value="currentTime" :disabled="!duration"
        :aria-label="t({ en: 'Seek video', zh: '调整视频进度' })" :aria-valuetext="currentTime.toFixed(1) + ' s'" @input="seek" />
      <span>{{ currentTime.toFixed(1) }} / {{ duration.toFixed(1) }} s</span>
    </div>
    <div v-if="views.length > 1" class="media-controls">
      <div class="view-options" role="group" :aria-label="t({ en: 'Experiment views', zh: '实验视图' })">
        <button v-for="(option, i) in views" :key="option.image" type="button" :aria-pressed="index === i" @click="index = i">
          {{ t(option.label) }}
        </button>
      </div>
      <NavigationReplay v-if="view.samplePeriodMs" :key="view.image" :image="view.image" :period="view.samplePeriodMs"
        :active="!!active" :reduced="!!reduced" />
    </div>
    <figcaption aria-live="polite" aria-atomic="true">
      <span v-for="(option, i) in views" :key="option.image" :inert="i !== index">
        {{ t(option.caption) }}
        <a v-if="option.video" :href="option.video" target="_blank" rel="noopener">MP4 ↗</a>
      </span>
    </figcaption>
  </figure>
</template>

<style scoped>
.project-views {
  position: relative;
  margin: 0;
  min-width: 0;
  container-type: inline-size;
}
.media-controls, .view-options {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.media-controls { flex-wrap: wrap; align-items: center; margin-top: 3px; row-gap: 0; }
.view-options { flex-wrap: wrap; row-gap: 0; }
.playback { display: flex; align-items: center; gap: 10px; color: var(--muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
.playback input { accent-color: var(--accent); padding: 0; flex: 1; min-width: 40px; height: 26px; }
.playback button { color: var(--accent); padding: 4px; border: 0; min-width: 66px; min-height: 34px; }
.view-options button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px;
  font-size: .8125rem;
  min-height: 34px;
  border: 0;
  background: transparent;
  color: var(--muted);
}
.view-options button:hover { text-decoration: underline; }
.view-options button[aria-pressed="true"] { color: var(--accent); font-weight: 600; }
.media-controls + figcaption { margin-top: 2px; }
figcaption { display: grid; }
figcaption span { grid-area: 1 / 1; }
figcaption span[inert] { visibility: hidden; }
/* The diagrams have a transparent canvas. Keep the legend on the same paper in both themes. */
.view-frame {
  background: #faf9f6;
  color: #303a34;
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
}
.view-frame a { display: block; cursor: zoom-in; }
.view-frame a:focus-visible { outline-color: #4d7059; outline-offset: -3px; }
.view-frame img, .view-frame video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 8 / 5;
  max-height: none;
  object-fit: contain;
  border-radius: 0;
}
.view-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 14px;
  justify-content: center;
  margin: 0;
  padding: 6px 8px 12px;
  list-style: none;
  font-size: .75rem;
  line-height: 1.45;
}
.view-legend li { display: flex; align-items: center; gap: 6px; }
.view-legend span { width: 20px; border-top: 3px solid #4d7059; }
.view-legend .charcoal { border-top: 2px solid #303a34; }
.view-legend .dashed { border-top: 3px dashed #b5825b; }
.view-legend .dots { border-top: 3px dotted #b5825b; }
.view-legend .goal { width: 12px; height: 12px; border: 2px solid #b5825b; border-radius: 50%; }
figcaption { margin: 9px 0 0; font-size: .8125rem; line-height: 1.5; color: var(--muted); }
figcaption a { white-space: nowrap; }
@container (max-width: 380px) {
  .view-options { gap: 4px; }
  .view-legend { column-gap: 10px; }
  .view-legend li { gap: 4px; }
  .view-legend span { width: 14px; }
}
@container (max-width: 280px) {
  .view-options { gap: 0; }
  .view-options button { font-size: .75rem; gap: 3px; min-height: 40px; }
  .view-legend { column-gap: 8px; padding-inline: 4px; }
}
</style>
