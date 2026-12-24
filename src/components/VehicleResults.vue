<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../composables/useLocale'
import { models } from '../data/measurements'
import replay from '../data/vehicleReplay.json'
import type { Result } from '../data/researchFigures'
import FigurePlate from './FigurePlate.vue'
import ComparisonTable from './ComparisonTable.vue'

const props = defineProps<{ choice: Result; label: string }>()
const { t } = useLocale()
// Table 2 uses every transition. Convert the original metres to cm once,
// with one shared zero-to-35 cm scale and rounding only on display.
const rows = models.map((model,i) => ({
  name: i === 0 ? { en: 'Kinematic (KS)', zh: '运动学模型（KS）' } : model.name,
  values: model.errors.map(([metres]) => metres * 100),
  tone: model.stroke, paired: i === 1 || i === 2, reference: i === 3,
}))
const cm = { max: 35, digits: 1, unit: ' cm' }

// Fig. 5, hold protocol. Plot the 20 recorded RMSEs per curve with
// matched starts. The 0.1 s points here have fewer starts than Table 2.
const metric = computed(() => props.choice === 'heading'
  ? { key: 'yaw' as const, title: { en: 'Heading RMSE (rad)', zh: '航向 RMSE（弧度）' }, max: 1, ticks: [0, .25, .5, .75, 1] }
  : { key: 'pos' as const, title: { en: 'Position RMSE (m)', zh: '位置 RMSE（米）' }, max: 14, ticks: [0, 3, 6, 9, 12] })
const symbol = ['M-3-3h6v6h-6Z', 'M-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0', 'M0-4L4 0 0 4-4 0Z', 'M0-4L4 3H-4Z']
const x = (step: number) => (step-1)*8.4
const y = (value: number) => 148*(1-value/metric.value.max)
const point = (value: number, i: number) => x(i+1)+','+y(value)
</script>

<template>
  <ComparisonTable v-if="choice === 'step'" :label="label" :rows="rows" :columns="[cm,cm]"
    :title="{ en: 'One-step position RMSE · 0.1 s', zh: '单步位置 RMSE · 0.1 秒' }"
    :headers="[{ en: 'Model', zh: '模型' }, { en: 'Trajectory A', zh: '轨迹 A' }, { en: 'Trajectory B', zh: '轨迹 B' }]">
    {{ t({ en: 'Offline simulation replay · 3,000 transitions on A and 1,000 on B.', zh: '仿真轨迹离线回放 · 轨迹 A 共 3,000 步，轨迹 B 共 1,000 步。' }) }}
  </ComparisonTable>

  <FigurePlate v-else :height="300" :label="label">
    <text x="9" y="18" class="head">{{ t(metric.title) }}</text>
    <g v-for="(model,i) in models" :key="i" :transform="'translate('+(i%2 ? 217 : 16)+' '+(41+Math.floor(i/2)*21)+')'">
      <path d="M0 0H30" :stroke="'var(--'+model.stroke+')'" :stroke-dasharray="model.dash" stroke-width="1.7" />
      <path :d="symbol[i]" transform="translate(15 0)" :fill="'var(--'+model.stroke+')'" />
      <text x="36" y="4">{{ t(rows[i].name) }}</text>
    </g>
    <g v-for="(run,j) in replay" :key="j" :transform="'translate('+(39+j*207)+' 104)'">
      <text x="80" y="-18" class="center head">{{ t({ en: 'Trajectory ', zh: '轨迹 ' }) }}{{ j ? 'B' : 'A' }}</text>
      <g v-for="tick in metric.ticks" :key="tick" :transform="'translate(0 '+y(tick)+')'">
        <path d="M0 0H160" class="rule" />
        <text x="-7" y="4" class="end small">{{ tick }}</text>
      </g>
      <path d="M0 0V148H160" class="axis" />
      <g v-for="(model,i) in models" :key="i" :fill="'var(--'+model.stroke+')'">
        <polyline :points="run[metric.key][i].map(point).join(' ')" fill="none"
          :stroke="'var(--'+model.stroke+')'" :stroke-dasharray="model.dash" stroke-width="1.85" stroke-linejoin="round" />
        <template v-for="(value,n) in run[metric.key][i]" :key="n">
          <path v-if="n >= 4 && n%4 === i" :transform="'translate('+point(value,n)+')'"
            :d="symbol[i]" stroke="var(--paper)" stroke-width=".65" />
        </template>
      </g>
      <g v-for="step in [1,5,10,15,20]" :key="step" :transform="'translate('+x(step)+' 148)'">
        <path d="M0 0v4" class="axis" />
        <text y="18" class="center small">{{ step/10 }}</text>
      </g>
    </g>
    <text x="210" y="294" class="center head">{{ t({ en: 'Prediction horizon (s)', zh: '预测时域（秒）' }) }}</text>
  </FigurePlate>
</template>
