<script setup lang="ts">
import { useId } from 'vue'
import type { Figure } from '../data/story'
import trial from '../data/navigationTrial.json'
import { transition } from '../data/measurements'
import { useLocale } from '../composables/useLocale'
import FigurePlate from './FigurePlate.vue'

defineProps<{ figure: Figure }>()
const { t } = useLocale()
const hatch = useId()
// Uniform scale and a rigid rotation of the recorded XY plane, as in the demo.
function project([x, y]: readonly number[]) {
  const dx = x - trial.fixed[0][0], dy = y - trial.fixed[0][1]
  const c = Math.cos(.42), s = Math.sin(.42)
  return [42 + 54*(c*dx + s*dy), 166 + 54*(s*dx - c*dy)]
}
const fork = project(trial.refined[trial.revisionStep])
const paths = [trial.fixed, trial.refined].map(points => points.map(project))

// Lateral displacement in the initial body frame. The initial KS velocity
// has no lateral component. All plotted heights share a single scale.
const y = (metres: number) => 180 - 174 * metres
const observed = y(transition.observed[1])
const integrated = transition.excess[1]
const correction = transition.correction[1]
</script>

<template>
  <figure v-if="figure === 'fork'" class="story-figure">
    <FigurePlate :height="230" :label="t({
      en: 'Executed paths from a shared start. The first integer revision at 0.3 seconds precedes the separation of the paths around the same obstacle.',
      zh: '两条实际执行轨迹从同一起点出发。0.3 秒时求解器首次修改整数决策，随后两条路径从同一障碍物的不同侧绕行。',
    })">
      <defs>
        <pattern :id="hatch" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M-1 1L1-1M0 7L7 0M6 8L8 6" fill="none" stroke="var(--sage)" stroke-opacity=".55" stroke-width=".85" />
        </pattern>
      </defs>
      <g v-for="(center,i) in [trial.obstacle, [0,0]]" :key="i"
        :transform="'translate('+project(center)+') rotate('+(.42*180/Math.PI)+')'">
        <rect x="-43.2" y="-43.2" width="86.4" height="86.4" class="solver" />
        <rect x="-43.2" y="-43.2" width="86.4" height="86.4" :fill="'url(#'+hatch+')'" />
      </g>
      <g v-for="(points,i) in paths" :key="i" :color="i ? 'var(--green)' : 'var(--ochre)'">
        <polyline :points="points.slice(trial.revisionStep).join(' ')" stroke="currentColor" stroke-width="3.3"
          :stroke-dasharray="i ? undefined : '7 5'" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <circle v-for="j in [10,20,30]" :key="j" :cx="points[j][0]" :cy="points[j][1]" :r="j===30 ? 4.3 : 3" fill="var(--paper)" stroke="currentColor" stroke-width="2.2" />
      </g>
      <polyline :points="paths[0].slice(0,trial.revisionStep+1).join(' ')" stroke="var(--ink)" stroke-width="3" fill="none" />
      <path d="M34 160L51 165 36 173Z" fill="var(--ink)" />
      <text x="13" y="194">{{ t({ en: 'Start', zh: '起点' }) }}</text>
      <circle :cx="fork[0]" :cy="fork[1]" r="12" fill="none" stroke="var(--gray)" stroke-dasharray="3 3" />
      <circle :cx="fork[0]" :cy="fork[1]" r="4.2" fill="var(--ink)" />
      <path d="M74 145V99" class="axis" />
      <text x="74" y="72" class="center head">{{ t({ en: 'First revision', zh: '首次修改计划' }) }}</text>
      <text x="74" y="90" class="center">0.3 s</text>
      <text x="191" y="22" class="learned head end">{{ t({ en: 'B · Reoptimized', zh: 'B · 重新优化' }) }}</text>
      <path d="M198 18H214L227 32" class="axis" />
      <text x="317" y="218" class="discrete head end">{{ t({ en: 'A · Fixed integers', zh: 'A · 固定整数' }) }}</text>
    </FigurePlate>
    <figcaption>{{ t({
      en: 'The optimizer changed its mind at 0.3 s, but the robot took a little longer to show it.',
      zh: '0.3 秒时，求解器就改了主意，两条轨迹却要再过一会儿才明显分开。',
    }) }}</figcaption>
  </figure>
  <figure v-else class="story-figure">
    <FigurePlate :height="243" :label="t({
      en: 'Lateral displacement on trajectory A at 230.6 seconds. The same GP correction starts from two different nominal positions. RK4 contributes an extra displacement opposite the measured turn.',
      zh: '轨迹 A 第 230.6 秒的横向位移。同一个 GP 修正量从两个不同的标称位置出发，RK4 的额外位移与观测到的横向运动方向相反。',
    })">
      <text x="8" y="16" class="head">{{ t({ en: 'Lateral displacement (m)', zh: '横向位移（米）' }) }}</text>
      <text x="412" y="16" class="end small">{{ t({ en: 'Spa · 230.6–230.7 s', zh: 'Spa · 230.6–230.7 秒' }) }}</text>
      <g v-for="tick in [-.2,0,.2,.4,.6,.8]" :key="tick" :transform="'translate(0 '+y(tick)+')'">
        <text class="small end" x="33" y="4">{{ tick.toFixed(1) }}</text>
        <path v-if="tick !== .8" d="M40 0H407" class="rule" />
      </g>
      <path :d="'M40 '+observed+'H407'" stroke="var(--ink)" stroke-dasharray="4 4" />
      <text x="407" :y="observed-6" class="end small">{{ t({ en: 'Measured displacement', zh: '实测横向位移' }) }}</text>
      <g v-for="(base,i) in [integrated,0]" :key="i" :transform="'translate('+(99+169*i)+' 0)'">
        <path :d="'M0 '+y(base)+'V'+y(base+correction)" class="signal" style="stroke-width: 3.2" />
        <circle :cy="y(base)" r="4" fill="var(--ink)" />
        <text x="10" :y="y(base+correction)+5" class="head learned">{{ i ? t({ en: 'Aligned GP', zh: '对齐后的 GP' }) : 'KS + GP' }}</text>
        <text x="9" :y="y(base+.5*correction)+3" class="small">{{ t({ en: 'GP correction', zh: 'GP 修正量' }) }}</text>
        <text x="0" y="235" class="center">{{ i ? t({ en: 'Initial-rate update', zh: '按当前步初速度外推' }) : t({ en: 'RK4 update', zh: 'RK4 积分更新' }) }}</text>
      </g>
      <path :d="'M88 180V'+(y(integrated))" class="decision" style="stroke-width:2" />
      <text x="111" y="199" class="discrete">{{ t({ en: 'Extra RK4 displacement', zh: 'RK4 额外位移' }) }}</text>
    </FigurePlate>
    <figcaption>{{ t({
      en: 'The green arrows show the same GP prediction. In this tenth of a second the integrated model moved about 17 cm to the right of the initial-rate prediction, before I even added the correction.',
      zh: '两支绿色箭头表示同一个 GP 修正量。在这 0.1 秒里，还没加上修正量，RK4 的积分结果就比按当前步初速度外推的位置向右偏了约 17 厘米。',
    }) }}</figcaption>
  </figure>
</template>

<style scoped>
.story-figure { margin: 26px auto 30px; max-width: 720px; }
.story-figure .plate { max-width: 590px; margin-inline: auto; }
.story-figure figcaption { font-size: 14px; line-height: 1.65; color: var(--muted); margin-top: 12px; text-wrap: pretty; }
</style>
