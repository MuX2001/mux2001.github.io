<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { benchmarks, training } from '../data/measurements'
import FigurePlate from './FigurePlate.vue'
import type { Result } from '../data/researchFigures'
defineProps<{ choice: Result; label: string }>()
const { t } = useLocale()
const colors = ['var(--gray)', 'var(--ochre)', 'var(--green)']
const timeX = (ms: number) => 79 + 2.14*ms
</script>

<template>
  <FigurePlate v-if="choice === 'quality'" :height="323" :label="label">
    <text x="10" y="18" class="head">{{ t({ en: 'Violation rate and optimality gap (%)', zh: '约束违反率与最优性差距（%）' }) }}</text>
    <g v-for="(bench,b) in benchmarks" :key="b" :transform="'translate(0 ' + (b * 128 + 29) + ')'">
      <path class="rule" d="M9 0H411" />
      <text x="10" y="19" class="head">{{ t(bench.name) }}</text>
      <text x="138" y="40" class="small center">{{ t({ en: 'Continuous', zh: '含连续变量' }) }}</text>
      <text x="219" y="40" class="small center">{{ t({ en: 'Integer only', zh: '纯整数' }) }}</text>
      <text x="332" y="19" class="small center">{{ t({ en: 'Optimality gap', zh: '最优性差距' }) }}</text>
      <g v-for="tick in [0,20,40,60]" :key="tick" :transform="'translate(' + (273+2.1*tick) + ' 0)'">
        <text y="40" class="small center">{{ tick }}</text>
        <path d="M0 46V117" class="rule" />
      </g>
      <g v-for="(name,i) in training" :key="i" :transform="'translate(0 ' + (60+i*24) + ')'">
        <rect v-if="i===2" x="7" y="-12" width="404" height="22" rx="2" fill="var(--wash)" opacity=".72" />
        <text x="10" y="4" :class="i===2 ? 'head learned' : 'small'">{{ t(name) }}</text>
        <text x="138" y="4" class="center">{{ bench.continuous[i].toFixed(1) }}%</text>
        <text x="219" y="4" class="center">{{ bench.integer[i].toFixed(1) }}%</text>
        <g :transform="'translate(273 0)'" :stroke="colors[i]">
          <path :d="'M' + (2.1*bench.quartiles[i][0]) + ' 0H' + (2.1*bench.quartiles[i][2])" stroke-width="7" opacity=".55" />
          <path :d="'M' + (2.1*bench.quartiles[i][1]) + ' -7v14'" stroke-width="2.4" />
        </g>
      </g>
    </g>
    <path d="M14 305h26" stroke="var(--sage)" stroke-width="7" />
    <path d="M24 298v14" stroke="var(--green)" stroke-width="2.4" />
    <text x="49" y="309" class="small">{{ t({ en: 'Median and middle 50% · approximate, from Figs. 2–3', zh: '中位数和四分位区间 · 根据论文图 2、3 近似读取' }) }}</text>
  </FigurePlate>

  <FigurePlate v-else :height="304" :label="label">
    <text x="9" y="20" class="head">{{ t({ en: 'Solve time (ms)', zh: '求解时间（毫秒）' }) }}</text>
    <text x="410" y="20" class="small end">{{ t({ en: 'Mean ± one standard deviation', zh: '均值 ± 一个标准差' }) }}</text>
    <g v-for="(bench,b) in benchmarks" :key="b" :transform="'translate(0 ' + (b*119+35) + ')'">
      <path d="M8 0H412" class="rule" />
      <text x="10" y="24" class="head">{{ t(bench.name) }}</text>
      <path v-for="tick in [0,25,50,75,100]" :key="tick" :d="'M'+timeX(tick)+' 36v74'" class="rule" />
      <g v-for="([mean,sd],i) in bench.timing" :key="i" :transform="'translate(0 ' + (57 + 34*i) + ')'">
        <text x="10" y="5" :class="i ? 'head learned' : 'head'">{{ i ? 'L2O' : 'Gurobi' }}</text>
        <g :stroke="i ? 'var(--green)' : 'var(--gray)'" stroke-width="1.6" fill="none">
          <path :d="'M'+timeX(mean-sd)+' -5v10-5H'+timeX(mean+sd)+'v-5 10'" />
          <circle :cx="timeX(mean)" r="4.5" :fill="i ? 'var(--green)' : 'var(--gray)'" />
        </g>
        <text x="409" y="5" class="end">{{ mean.toFixed(2) }} ± {{ sd.toFixed(2) }}</text>
      </g>
    </g>
    <text v-for="tick in [0,25,50,75,100]" :key="tick" :x="timeX(tick)" y="284" class="center small">{{ tick }}</text>
  </FigurePlate>
</template>
