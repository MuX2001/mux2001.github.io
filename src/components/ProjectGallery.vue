<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { ProjectTab } from '../data/projectVisuals'
import { useLocale } from '../composables/useLocale'
import ProjectVisuals from './ProjectVisuals.vue'
import NavigationDemo from './NavigationDemo.vue'
import VehicleDemo from './VehicleDemo.vue'
import ResearchFigure from './ResearchFigure.vue'

const props = defineProps<{ tabs: ProjectTab[]; project: string; label: string }>()
const selected = ref(0)
const gallery = ref<HTMLElement>()
const visible = ref(false)
const reduced = ref(false)
const { t } = useLocale()

function navigate(event: KeyboardEvent) {
  const count = props.tabs.length
  const next: Record<string, number> = {
    ArrowLeft: (selected.value + count - 1) % count,
    ArrowRight: (selected.value + 1) % count,
    Home: 0, End: count - 1,
  }
  if (!(event.key in next)) return
  event.preventDefault()
  selected.value = next[event.key]
  gallery.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[selected.value].focus()
}

let observer: IntersectionObserver | undefined
let motion: MediaQueryList | undefined
let inView = false
function updateVisibility() {
  visible.value = inView && !document.hidden
}
function updateMotion() {
  reduced.value = !!motion?.matches
}

onMounted(() => {
  if (!props.tabs.some(tab => tab.kind === 'media')) return
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotion()
  motion.addEventListener('change', updateMotion)
  document.addEventListener('visibilitychange', updateVisibility)
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      updateVisibility()
    })
    observer.observe(gallery.value!)
  } else {
    inView = true
    updateVisibility()
  }
})
onUnmounted(() => {
  observer?.disconnect()
  motion?.removeEventListener('change', updateMotion)
  document.removeEventListener('visibilitychange', updateVisibility)
})
</script>

<template>
  <div v-if="project === 'gp-mppi' && tabs.length === 1 && tabs[0].kind === 'method'" class="gallery">
    <ResearchFigure :study="tabs[0].study" />
  </div>
  <div v-else ref="gallery" class="gallery">
    <div class="view-options" role="tablist" :aria-label="label" @keydown="navigate">
      <button v-for="(tab, i) in tabs" :id="project + '-tab-' + i" :key="i" type="button"
        role="tab" :aria-controls="project + '-panel-' + i" :aria-selected="selected === i"
        :tabindex="selected === i ? 0 : -1" @click="selected = i">
        {{ t(tab.label) }}
      </button>
    </div>
    <div class="panels">
      <div v-for="(tab, i) in tabs" :id="project + '-panel-' + i" :key="i" class="panel"
        role="tabpanel" :aria-labelledby="project + '-tab-' + i" tabindex="0" :inert="selected !== i">
        <NavigationDemo v-if="tab.kind === 'media' && project === 'l2o-misqp'" :views="tab.views" :active="visible && selected === i" :reduced="reduced" />
        <VehicleDemo v-else-if="tab.kind === 'media' && project === 'gp-mppi'" :views="tab.views" :active="visible && selected === i" :reduced="reduced" />
        <ProjectVisuals v-else-if="tab.kind === 'media'" :views="tab.views" :active="visible && selected === i" :reduced="reduced" />
        <ResearchFigure v-else :study="tab.study" :evidence="tab.kind === 'results'" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.gallery { min-width: 0; container-type: inline-size; }
.view-options {
  display: flex;
  gap: 4px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--border);
}
.view-options button {
  flex: 1 1 auto;
  padding: 7px 3px;
  margin-bottom: -1px;
  font-size: .8125rem;
  line-height: 1.4;
  min-height: 38px;
  border: 0;
  border-radius: 4px 4px 0 0;
  border-bottom: 2px solid transparent;
  background: transparent;
}
.view-options button:hover { background: var(--surface); }
.view-options button[aria-selected="true"] { color: var(--accent); border-color: currentColor; font-weight: 600; }
/* Share the tallest panel's footprint, including localized captions. */
.panels { display: grid; grid-template-columns: minmax(0, 1fr); }
.panel { grid-area: 1 / 1; align-self: center; min-width: 0; }
.panel[inert] { visibility: hidden; }
.gallery :deep(figcaption) { margin-top: 8px; font-size: .8125rem; line-height: 1.5; color: var(--muted); }
@media (max-width: 720px) {
  .gallery { width: 100%; max-width: 500px; justify-self: center; }
  .view-options button { min-height: 42px; }
}
</style>
