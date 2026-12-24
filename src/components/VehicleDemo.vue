<script setup lang="ts">
import { ref } from 'vue'
import type { ProjectView } from '../data/projectVisuals'
import { rotationTest } from '../data/researchFigures'
import { useLocale } from '../composables/useLocale'
import ResearchFigure from './ResearchFigure.vue'
import ProjectVisuals from './ProjectVisuals.vue'

defineProps<{ views: ProjectView[]; active: boolean; reduced: boolean }>()
const { t } = useLocale()
const racing = ref(false)

// Static endpoint marks in replay.mp4 share teaser.svg's 800 × 500 frame.
// A, 229.2 s start, two seconds later. Position errors in metres from
// supplementary_eval/p1_samples.csv (K, index 292, h=20, B1 and B0).
const endpoints = [
  { x: 581.10, y: 254.81, error: 9.026316543237998, color: '#303a34' },
  { x: 525.45, y: 405.59, error: 25.03468069007078, color: '#a15e2b' },
]
</script>

<template>
  <div class="demo-options" role="group" :aria-label="t({ en: 'Vehicle demonstrations', zh: '车辆预测演示' })">
    <button type="button" :aria-pressed="!racing" @click="racing = false">{{ t(rotationTest.label) }}</button>
    <button type="button" :aria-pressed="racing" @click="racing = true">{{ t({ en: 'Racing replay', zh: '赛车回放' }) }}</button>
  </div>
  <ResearchFigure v-if="!racing" study="vehicle" :rotation="{ active, reduced }" />
  <div v-else class="replay">
    <ProjectVisuals :views="views.filter(view => view.video)" :active="active" :reduced="reduced" />
    <svg viewBox="0 0 800 500" aria-hidden="true">
      <g v-for="point in endpoints" :key="point.x">
        <line x1="570.86" y1="168.31" :x2="point.x" :y2="point.y" :stroke="point.color" stroke-width="2.6" stroke-dasharray="5 5" />
        <text :x="point.x+25" :y="point.y+8" :fill="point.color">{{ point.error.toFixed(1) }} m</text>
      </g>
      <text x="22" y="39" fill="#303a34">A · 229.2–231.2 s</text>
    </svg>
  </div>
</template>

<style scoped>
.demo-options { display: flex; justify-content: center; gap: 12px; margin-bottom: 5px; }
button { color: var(--muted); background: none; border: none; font-size: .8125rem; padding: 5px; min-height: 34px; }
button:hover { text-decoration: underline; }
button[aria-pressed=true] { color: var(--accent); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.replay { position: relative; }
.replay > svg { position: absolute; inset: 1px 1px auto; width: calc(100% - 2px); pointer-events: none; }
.replay text { font-size: 24px; font-weight: 600; paint-order: stroke; stroke: #faf9f6; stroke-width: 6; }
</style>
