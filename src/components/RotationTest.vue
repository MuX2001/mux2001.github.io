<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../composables/useLocale'
import { usePlayback } from '../composables/usePlayback'
import { turn } from '../data/measurements'
import FigurePlate from './FigurePlate.vue'

const props = defineProps<{ label: string; active: boolean; reduced: boolean }>()
const { t } = useLocale()
const duration = 1800
const { elapsed, playing, toggle } = usePlayback(duration, () => props.active, () => props.reduced, false)
elapsed.value = duration
const complete = computed(() => elapsed.value === duration)
const degrees = computed(() => 45*(1-Math.cos(Math.PI*elapsed.value/duration)))

// Vehicle report §5.6, Eq. 14. Recenter both views on the transformed
// pose. Only the vehicle and expected vector rotate continuously. The
// second GP evaluation exists only at +90°, with heading wrapped.
const expected = [-turn.mean[1], turn.mean[0]]
const defect = Math.hypot(turn.rotated[0]-expected[0], turn.rotated[1]-expected[1])
const heading = turn.heading*180/Math.PI
const vector = ([x,y]: number[]) => 23*x+','+(-23*y)
function animate() {
  if (props.reduced) elapsed.value = complete.value ? 0 : duration
  else toggle()
}
</script>

<template>
  <div class="rotation">
    <div class="experiment">
      <span>{{ t({ en: 'Trajectory A · 230.4 s', zh: '轨迹 A · 230.4 秒' }) }}</span>
      <button type="button" @click="animate">
        {{ reduced && complete ? t({ en: 'Show original', zh: '查看原始姿态' }) : playing ? t({ en: 'Pause', zh: '暂停' }) :
          t({ en: 'Rotate +90°', zh: '旋转 +90°' }) }}
      </button>
    </div>
    <FigurePlate :height="260" :label="label">
      <path d="M210 6V206" class="rule" />
      <text x="105" y="19" class="head center">{{ t({ en: 'Original', zh: '原始姿态' }) }}</text>
      <text x="315" y="19" class="head center">{{ t({ en: 'World frame', zh: '世界坐标系' }) }} +{{ Math.floor(degrees) }}°</text>

      <g v-for="(angle,i) in [0,degrees]" :key="i" :transform="'translate('+(119+210*i)+' 117)'">
        <g :transform="'rotate('+(-heading-angle)+')'">
          <rect x="-25" y="-11" width="50" height="22" rx="6" class="solver" />
          <path d="M-17-13h10M-17 13h10M8-13h10M8 13h10" stroke="var(--ink)" stroke-width="4" />
          <path d="M3-9 10-6V6L3 9Z" class="axis" />
          <path d="M0 0H56" class="flow" />
        </g>
        <path v-if="!i" :d="'M0 0L'+vector(turn.mean)" class="signal vector" />
        <template v-else>
          <path :transform="'rotate('+(-angle)+')'" :d="'M0 0L'+vector(turn.mean)" class="aux vector back" />
          <g v-if="complete" class="prediction">
            <path :d="'M'+vector(expected)+'L'+vector(turn.rotated)" stroke="var(--ochre)" stroke-width="3" />
            <path :d="'M0 0L'+vector(turn.rotated)" class="signal vector" />
          </g>
        </template>
        <circle r="3" fill="var(--ink)" />
      </g>

      <text x="153" y="62" class="small center">{{ t({ en: 'Heading', zh: '航向' }) }}</text>
      <path d="M124 192h46m-46-4v8m46-8v8" stroke="var(--ink)" stroke-width="1.5" />
      <text x="147" y="183" class="small center">2 m/s</text>
      <g transform="translate(10 224)">
        <path class="signal vector" d="M0 0H25" />
        <text x="33" y="5">{{ t({ en: 'GP correction', zh: 'GP 速度修正' }) }}</text>
        <path class="aux back vector" d="M142 0H167" />
        <text x="175" y="5">{{ t({ en: 'Expected', zh: '预期修正' }) }}</text>
        <path d="M263 0H288" stroke="var(--ochre)" stroke-width="3" />
        <text x="296" y="5">{{ t({ en: 'Defect', zh: '偏差' }) }}</text>
      </g>
      <text x="210" y="253" class="center discrete" v-if="complete">
        {{ t({ en: 'Velocity defect', zh: '速度修正偏差' }) }} · {{ defect.toFixed(2) }} m/s
      </text>
      <text x="210" y="253" class="center small" v-else>
        {{ t({ en: 'Only the expected vector rotates during playback', zh: '回放过程中仅旋转预期向量，不插值 GP 预测' }) }}
      </text>
    </FigurePlate>
    <div class="heading-rate">
      {{ t({ en: 'Heading-rate correction should stay fixed', zh: '航向角速度修正应保持不变' }) }}
      <span>{{ turn.mean[2].toFixed(3) }}<template v-if="complete"> → {{ turn.rotated[2].toFixed(3) }}</template> rad/s</span>
    </div>
  </div>
</template>

<style scoped>
.vector { stroke-width: 2.8; }
.experiment, .heading-rate { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 6px; }
.experiment { font-size: .875rem; font-weight: 600; }
.experiment button { color: var(--accent); font-size: .8125rem; min-height: 34px; padding: 3px 9px; }
.heading-rate { margin-top: 5px; padding-block: 5px; font-size: .8125rem; border-top: 1px solid var(--border); }
.heading-rate span { font-variant-numeric: tabular-nums; white-space: nowrap; }
@container (max-width: 408px) {
  .heading-rate { justify-content: center; text-align: center; }
}
</style>
