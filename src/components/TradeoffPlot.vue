<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { runs, baselineGap } from '../data/measurements'
import ComparisonTable from './ComparisonTable.vue'
defineProps<{ label: string }>()
const { t } = useLocale()

// L2O-MISQP Tables 2–3 and Eq. 15. Table 3 reports TR-MISQP for A only.
// Size each bar from the recorded mean before rounding the printed value.
const [a,b] = runs
const rows = [
  { name: { en: 'Fixed QP', zh: '固定整数 QP' }, run: a.name, tone: 'ochre', values: [a.time, a.gap] },
  { name: 'TR-MISQP', run: a.name, tone: 'ink', values: [a.baseline, baselineGap] },
  { name: { en: 'Guided MIQP', zh: '引导式 MIQP' }, run: b.name, tone: 'green', values: [b.time, b.gap] },
]
</script>

<template>
  <ComparisonTable :label="label" :rows="rows"
    :title="{ en: 'Mean time and executed cost gap', zh: '平均单步耗时与平均执行代价差' }"
    :headers="[{ en: 'Method', zh: '方法' }, { en: 'Time ↓', zh: '耗时 ↓' }, { en: 'Cost gap ↓', zh: '代价差 ↓' }]"
    :columns="[{ max: 9, digits: 2, unit: ' ms' }, { max: 6, digits: 2, unit: '%' }]">
    {{ t({
      en: 'Each run used the same 2,000 closed-loop scenarios and its own MINLP cost reference. Timing starts after shared initialization. Policy times cover model setup and solve, excluding neural inference.',
      zh: '两次实验使用相同的 2,000 个闭环场景，执行代价分别与各自的 MINLP 参考值比较。共同初始化后开始计时，两种策略只计建模和求解耗时，不含神经网络推理。',
    }) }}
  </ComparisonTable>
</template>
