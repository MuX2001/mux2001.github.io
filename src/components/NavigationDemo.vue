<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { useLocale } from '../composables/useLocale'
import { usePlayback } from '../composables/usePlayback'
import { baseline, fixed, guided, goal, halfWidth, obstacles, start } from '../data/navigationScene'
import type { ProjectView } from '../data/projectVisuals'
import FigurePlate from './FigurePlate.vue'
import ProjectVisuals from './ProjectVisuals.vue'

const props = defineProps<{ views: ProjectView[]; active: boolean; reduced: boolean }>()
const { t } = useLocale()
const pattern = useId()
const zoom = ref(false)
const otherTrials = ref(false)
const period = props.views[0].samplePeriodMs!
const duration = (fixed.length-1)*period
const { elapsed, playing, toggle } = usePlayback(duration, () => props.active && !otherTrials.value, () => props.reduced, false)

// Same rigid map rotation as the local replay. Only magnification and
// framing change between views. SVG's vertical axis points down.
const angle = 13*Math.PI/180
const scale = computed(() => zoom.value ? 46 : 23)
function project([x,y]: number[]) {
  return [
    (zoom.value ? 328 : 211) + scale.value*(x*Math.cos(angle)+y*Math.sin(angle)),
    (zoom.value ? 67 : 110) + scale.value*(x*Math.sin(angle)-y*Math.cos(angle)),
  ]
}
const origin = computed(() => project(start))
const target = computed(() => project(goal))
const bearing = computed(() => Math.atan2(target.value[1]-63, target.value[0]-77)*180/Math.PI)
const tracks = [
  { name: { en: 'TR-MISQP', zh: 'TR-MISQP' }, samples: baseline, tone: 'ink', dash: '2 4', mark: 'M0-7 7 0 0 7-7 0Z' },
  { name: { en: 'Fixed QP', zh: '固定整数 QP' }, samples: fixed, tone: 'ochre', dash: '7 5', mark: 'M-5-5H5V5H-5Z' },
  { name: { en: 'Guided MIQP', zh: '引导式 MIQP' }, samples: guided, tone: 'green', dash: '', mark: 'M-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0' },
]
const paths = computed(() => tracks.map(track => track.samples.map(project)))
// Interpolate only between adjacent observations on the recorded 100 ms
// clock. The final stationary samples are part of the replay.
const markers = computed(() => {
  const step = elapsed.value/period
  const i = Math.min(Math.floor(step), fixed.length-2)
  return paths.value.map(samples => samples[i].map((v,k) => v+(step-i)*(samples[i+1][k]-v)))
})
function direction(points: number[][], i: number) {
  const [x,y] = points[i]
  const [u,v] = points[i+1]
  return 'translate('+x+' '+y+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')'
}
function seek(event: Event) {
  playing.value = false
  elapsed.value = (event.target as HTMLInputElement).valueAsNumber
}
</script>

<template>
  <div class="navigation-demo">
    <div class="navigation-heading">
      <strong>{{ t({ en: 'Obstacle avoidance', zh: '机器人避障' }) }}</strong>
      <button type="button" @click="otherTrials = !otherTrials">
        {{ otherTrials ? t({ en: 'Back to replay', zh: '返回回放' }) : t({ en: 'Other trials', zh: '其他场景' }) }}
      </button>
    </div>

    <!-- Fig. 2b and the ten-step plan are different trials, seeds 1127 and 35. -->
    <ProjectVisuals v-if="otherTrials" :views="views.slice(1)" :active="active" :reduced="reduced" />
    <figure v-else>
      <FigurePlate :height="273" :label="t(views[0].alt)">
        <defs>
          <pattern :id="pattern" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="var(--panel)" />
            <path d="M0 0V6" stroke="var(--grid)" stroke-width="2" />
          </pattern>
        </defs>
        <g v-for="(center,i) in obstacles" :key="i" :transform="'translate('+project(center)+') rotate(13)'">
          <rect :x="-halfWidth*scale" :y="-halfWidth*scale" :width="2*halfWidth*scale" :height="2*halfWidth*scale"
            :fill="'url(#'+pattern+')'" stroke="var(--sage)" stroke-width="1.4" />
        </g>

        <g v-if="!zoom" :transform="'translate('+target+')'">
          <circle r="10" class="plan" stroke-width="2" />
          <circle r="4" class="discrete" />
          <text x="17" y="5" class="head discrete">{{ t({ en: 'Goal', zh: '目标' }) }}</text>
        </g>
        <g v-else>
          <text x="22" y="68" class="head discrete">{{ t({ en: 'Goal', zh: '目标' }) }}</text>
          <path class="decision" d="M0 0H53" :transform="'translate(77 63) rotate('+bearing+')'" />
        </g>
        <g v-for="(track,i) in tracks" :key="track.tone" :style="{ color: 'var(--'+track.tone+')' }">
          <polyline :points="paths[i].join(' ')" fill="none" stroke="currentColor" :stroke-dasharray="track.dash"
            stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M-5-4 6 0-5 4-3 0Z" :transform="direction(paths[i], i===2 ? 18 : 24)" fill="currentColor" />
        </g>
        <g :transform="'translate('+origin+')'">
          <circle r="8" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6" />
          <text y="26" class="center head">{{ t({ en: 'Start', zh: '起点' }) }}</text>
        </g>
        <g v-if="elapsed > 0">
          <path v-for="(track,i) in tracks" :key="track.tone" :transform="'translate('+markers[i]+')'"
            :d="track.mark" :fill="'var(--'+track.tone+')'" stroke="var(--paper)" stroke-width="1.4" />
        </g>
        <g v-for="(track,i) in tracks" :key="track.tone" :transform="'translate('+(17+134*i)+' 260)'">
          <path d="M0 0H30" :stroke="'var(--'+track.tone+')'" :stroke-dasharray="track.dash" stroke-width="2.5" />
          <path :d="track.mark" transform="translate(15 0)" :fill="'var(--'+track.tone+')'" stroke="var(--paper)" />
          <text x="36" y="5">{{ t(track.name) }}</text>
        </g>
      </FigurePlate>
      <div class="controls">
        <button type="button" @click="toggle">{{ playing ? t({ en: 'Pause', zh: '暂停' }) : t({ en: 'Play', zh: '播放' }) }}</button>
        <input type="range" min="0" :max="duration" :step="period" :value="elapsed" :aria-label="t({ en: 'Replay time', zh: '回放进度' })"
          :aria-valuetext="(elapsed/1000).toFixed(1)+' s'" @input="seek" />
        <span>{{ (elapsed/1000).toFixed(1) }} / {{ duration/1000 }} s</span>
        <button type="button" @click="zoom = !zoom">{{ zoom ? t({ en: 'Full map', zh: '完整地图' }) : t({ en: 'Zoom in', zh: '放大' }) }}</button>
      </div>
      <figcaption>
        {{ t(views[0].caption) }}
        <a :href="views[0].image" target="_blank" rel="noopener">{{ t({ en: 'Full size', zh: '查看大图' }) }} ↗</a>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
figure { margin: 0; }
.navigation-heading, .controls { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.navigation-heading { font-size: .9375rem; margin-bottom: 5px; }
.controls { font-size: .8125rem; color: var(--muted); font-variant-numeric: tabular-nums; }
.controls input { min-width: 32px; flex: 1; padding: 0; height: 28px; accent-color: var(--accent); }
button { color: var(--accent); border: none; padding: 4px; min-height: 34px; font-size: .8125rem; }
button:hover { text-decoration: underline; }
a { white-space: nowrap; }
</style>
