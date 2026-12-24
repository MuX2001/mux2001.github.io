<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import FigurePlate from './FigurePlate.vue'
import data from '../data/costGaps.json'
defineProps<{ label: string }>()
const { t } = useLocale()
const x = (v: number) => 46 + (v + .25) * 282
const y = (count: number) => 241 - 180 * count / 2000

// Fig. 4b: retain the mass to the left of the visible window. Do not
// renormalize the cropped ECDF or interpolate between measured jumps.
const curves = (['baseline', 'fixed', 'refined'] as const).map((key,i) => {
  const { below, visible } = data[key]
  const jumps = visible.map((v,j) => 'H' + x(v).toFixed(3) + 'V' + y(below+j+1).toFixed(2))
  return {
    name: ['TR-MISQP', { en: 'A · Fixed', zh: 'A · 固定' }, { en: 'B · Guided', zh: 'B · 重优化' }][i],
    color: ['var(--ink)', 'var(--ochre)', 'var(--green)'][i],
    path: 'M46 ' + y(below) + jumps.join('') + 'H' + x(1),
  }
})
</script>

<template>
  <FigurePlate :height="301" :label="label">
    <text x="8" y="18" class="head">{{ t({ en: 'Scenarios at or below the cost gap (%)', zh: '代价差不超过横轴阈值的场景占比（%）' }) }}</text>
    <g v-for="(curve,i) in curves" :key="i">
      <path :d="'M'+(42+125*i)+' 40h23'" :stroke="curve.color" stroke-width="2.4" />
      <text :x="71+i*125" y="44">{{ t(curve.name) }}</text>
    </g>
    <g v-for="tick in [0,25,50,75,100]" :key="tick">
      <path :d="'M46 '+y(tick*20)+'H399'" class="rule" />
      <text class="end small" x="36" :y="y(tick*20)+4">{{ tick }}</text>
    </g>
    <path d="M46 61V241H399" class="axis" />
    <path :d="'M'+x(0)+' 61V241'" class="axis" stroke-dasharray="3 3" />
    <path v-for="curve in curves" :key="curve.color" :d="curve.path" fill="none" :stroke="curve.color" stroke-width="2" stroke-linejoin="round" />
    <text v-for="tick in [-.25,0,.25,.5,.75,1]" :key="tick" :x="x(tick)" y="261" class="center small">{{ tick }}</text>
    <text x="210" y="287" class="center head">{{ t({ en: 'Executed cost gap vs. each run’s MINLP (%)', zh: '相对各自 MINLP 的执行代价差（%）' }) }}</text>
  </FigurePlate>
</template>
