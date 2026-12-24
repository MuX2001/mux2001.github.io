<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import FigurePlate from './FigurePlate.vue'
import type { Study } from '../data/researchFigures'

defineProps<{ study: Study; label: string }>()
const { t } = useLocale()
// Schematic stage slots, not measured decisions. Fig. 1 and Algorithm 2
// describe the deployed gate. Its probability also conditions the proposal.
const slots = ['gray', 'sage', 'green', 'ink', 'ochre']
</script>

<template>
  <FigurePlate v-if="study === 'misqp'" :height="356" :label="label">
    <g v-for="(stage,i) in [
      { y: 15, title: { en: 'Warm start', zh: '热启动' } },
      { y: 90, title: { en: 'Learned integer prior', zh: '学习得到的整数先验' } },
      { y: 225, title: { en: 'One trust-region SQP step', zh: '一步信赖域 SQP' } },
    ]" :key="stage.y" :transform="'translate(15 '+stage.y+')'">
      <circle r="10" fill="var(--panel)" stroke="var(--grid)" />
      <text y="4.5" class="center">{{ i + 1 }}</text>
      <text x="18" y="5" class="head">{{ t(stage.title) }}</text>
    </g>

    <g class="center">
      <text x="74" y="43">{{ t({ en: 'Previous solution', zh: '上一步的解' }) }}</text>
      <text x="210" y="43" class="small">{{ t({ en: 'Shift one step', zh: '向前平移一步' }) }}</text>
      <text x="345" y="43">{{ t({ en: 'Nominal plan', zh: '平移后的标称计划' }) }}</text>
      <g v-for="(x,j) in [74,345]" :key="x" :transform="'translate('+(x-53)+' 52)'">
        <rect v-for="(color,k) in slots" :key="color" :x="22*k" width="18" height="11" rx="2"
          :fill="j && k===4 ? 'none' : 'var(--'+slots[k+j]+')'"
          :opacity="!j && !k ? .25 : 1" :stroke="j && k===4 ? 'var(--gray)' : 'none'" stroke-dasharray="3 2" />
      </g>
      <path class="flow" d="M153 58H267" />
      <text x="411" y="19" class="small end">{{ t({ en: 'Schematic horizon', zh: '时域平移示意' }) }}</text>

      <!-- The measurement, nominal plan and local model feed both heads. -->
      <rect x="6" y="106" width="182" height="96" rx="6" fill="var(--wash)" />
      <text x="97" y="123" class="small">{{ t({ en: 'State, plan & SQP model', zh: '状态、计划和 SQP 模型' }) }}</text>
      <text x="97" y="145" class="head learned">{{ t({ en: 'Change detector', zh: '变化检测器' }) }}</text>
      <path class="signal" d="M25 151V174" />
      <text x="106" y="167" class="small">{{ t({ en: 'Change probability', zh: '以变化概率为条件' }) }}</text>
      <text x="97" y="191" class="head learned">{{ t({ en: 'Integer proposal', zh: '整数提案网络' }) }}</text>

      <path class="decision" d="M345 65V110" />
      <text x="337" y="91" class="end discrete">{{ t({ en: 'Shifted bits', zh: '平移后的整数' }) }}</text>
      <path class="signal" d="M188 144H277" />
      <text x="233" y="135" class="small">{{ t({ en: 'Probability', zh: '变化概率' }) }}</text>
      <path class="signal" d="M188 187H277" />
      <text x="233" y="178" class="small">{{ t({ en: 'Proposal', zh: '候选整数' }) }}</text>
      <rect x="279" y="112" width="133" height="90" rx="6" fill="var(--sand)" />
      <text x="345" y="136" class="head discrete">{{ t({ en: 'Group gate', zh: '分组门控' }) }}</text>
      <text x="345" y="159">{{ t({ en: 'Keep shifted bits', zh: '保留平移后的整数' }) }}</text>
      <text x="345" y="178">{{ t({ en: 'or use proposal', zh: '或采用候选值' }) }}</text>

      <path d="M345 202V242H106" fill="none" stroke="var(--ochre)" stroke-width="1.35" />
      <text x="337" y="229" class="end discrete">{{ t({ en: 'Integer plan', zh: '整数计划' }) }}</text>
      <path class="decision" d="M106 242V254" />
      <path class="decision" d="M314 242V254" />
      <rect x="6" y="256" width="198" height="68" rx="5" fill="var(--sand)" />
      <rect x="216" y="256" width="198" height="68" rx="5" fill="var(--wash)" />
      <text x="105" y="275" class="head discrete">{{ t({ en: 'A · Fixed QP', zh: 'A · 固定整数 QP' }) }}</text>
      <text x="105" y="295">{{ t({ en: 'Lock the integer plan', zh: '固定整数计划' }) }}</text>
      <text x="105" y="313">{{ t({ en: 'Optimize continuous inputs', zh: '优化连续控制量' }) }}</text>
      <text x="315" y="275" class="head learned">{{ t({ en: 'B · Guided MIQP', zh: 'B · 引导式 MIQP' }) }}</text>
      <text x="315" y="295">{{ t({ en: 'Warm start from the plan', zh: '以整数计划热启动' }) }}</text>
      <text x="315" y="313">{{ t({ en: 'Penalize integer changes', zh: '允许修改整数并施加惩罚' }) }}</text>
      <path class="flow" d="M48 324V344H91" />
      <path class="flow" d="M372 324V344H329" />
      <text x="210" y="349" class="head">{{ t({ en: 'Apply first control and replan', zh: '执行首个控制量，再次规划' }) }}</text>
    </g>
  </FigurePlate>

  <!-- Author-supplied v8, unchanged. Le, Xie & Mangharam, L4DC 2026, §3 and App. B.1. -->
  <img v-else class="hybrid-card" src="/assets/projects/l2o-miqp/hybrid-l2o-card-v8.svg" :alt="label" width="450" height="328" />
</template>

<style scoped>
.hybrid-card { display: block; width: 100%; height: auto; max-height: none; object-fit: contain; }
:global(.scroll-figure) .hybrid-card { min-width: 620px; }
</style>
