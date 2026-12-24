<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { useLocale } from '../composables/useLocale'
import { usePlayback } from '../composables/usePlayback'

interface Snapshot {
  iteration: number
  elbo: number
  m: number[]
  uStd: number[]
  mean: number[]
  std: number[]
}

interface TrainingRun {
  x: number[]
  y: number[]
  grid: number[]
  z: number[]
  frames: Snapshot[]
}

const { t } = useLocale()
const data = shallowRef<TrainingRun>()
const failed = ref(false)
let request: AbortController | undefined

async function load() {
  if (request || data.value) return
  failed.value = false
  request = new AbortController()
  try {
    const response = await fetch('/assets/projects/gp-mppi/svgp.json', { signal: request.signal })
    if (!response.ok) throw new Error(response.statusText)
    data.value = await response.json()
  } catch {
    failed.value = !request.signal.aborted
  } finally {
    request = undefined
  }
}
onMounted(load)
onUnmounted(() => request?.abort())

const intro = 2000
const fit = 9500
const { playing, elapsed, toggle, replay } = usePlayback(
  intro + fit + 1300, () => !!data.value, () => false, false,
)
const sx = (x: number) => 51 + (x + 3) * 372 / 6
const sy = (y: number) => 164 - 41 * y
const clamp = (v: number) => Math.max(0, Math.min(1, v))

// Frames are sampled more densely early in training. Interpolate only the
// displayed marginals. The step label identifies the last completed snapshot.
const plot = computed(() => {
  if (!data.value) return
  const { grid, z, frames } = data.value
  const position = clamp((elapsed.value - intro) / fit) * (frames.length - 1)
  const index = Math.floor(position)
  const a = frames[index]
  const b = frames[Math.min(index + 1, frames.length - 1)]
  const mix = (x: number, y: number) => x + (y - x) * (position - index)
  const line: string[] = []
  const upper: string[] = []
  const lower: string[] = []
  for (const [i, x] of grid.entries()) {
    const mean = mix(a.mean[i], b.mean[i])
    const spread = 2 * mix(a.std[i], b.std[i])
    const point = (y: number) => sx(x).toFixed(2) + ',' + sy(y).toFixed(2)
    line.push(point(mean))
    upper.push(point(mean + spread))
    lower.push(point(mean - spread))
  }
  const inducing = z.map((x, i) => {
    const m = mix(a.m[i], b.m[i])
    const spread = 2 * mix(a.uStd[i], b.uStd[i])
    return { x: sx(x), y: sy(m), top: sy(m + spread), bottom: sy(m - spread) }
  })
  return {
    mean: line.join(' '), band: upper.concat(lower.reverse()).join(' '),
    inducing, iteration: a.iteration, markers: clamp((elapsed.value - 450) / 450),
    posterior: clamp((elapsed.value - 950) / 450),
  }
})
</script>

<template>
  <figure class="science-figure">
    <svg viewBox="0 0 444 313" role="img" aria-labelledby="svgp-title svgp-desc">
      <title id="svgp-title">{{ t({ en: 'Sparse variational GP on synthetic residuals', zh: '合成残差上的稀疏变分高斯过程' }) }}</title>
      <desc id="svgp-desc">{{ t({
        en: 'Offline training on 120 fixed synthetic samples. Ten diamonds show variational means at fixed k-means centers. Whiskers and shading extend two standard deviations from the inducing and latent function means respectively.',
        zh: '用 120 个固定的合成样本离线训练。菱形表示十个固定的 k-means 聚类中心处的变分均值。误差棒和阴影分别表示诱导变量与潜在函数在均值上下两个标准差的范围。',
      }) }}</desc>
      <circle cx="51" cy="18" r="3.2" class="sample" />
      <text x="65" y="23">{{ t({ en: 'Synthetic data (120)', zh: '合成观测（120 个）' }) }}</text>
      <path d="M250 10v16m-5 -16h10m-10 16h10" class="whisker" />
      <path transform="translate(250 18)" class="diamond" d="M0 -5 5 0 0 5 -5 0Z" />
      <text x="266" y="23">{{ t({ en: 'Inducing values (10)', zh: '诱导变量（10 个）' }) }}</text>
      <path d="M40 42h22" class="mean" />
      <text x="69" y="47">{{ t({ en: 'Posterior mean', zh: '后验均值' }) }}</text>
      <rect x="239" y="35" width="22" height="14" class="band" />
      <text x="266" y="47">{{ t({ en: 'Latent μ ± 2σ', zh: '潜在函数 μ ± 2σ' }) }}</text>
      <polygon v-if="plot" :points="plot.band" class="band" :opacity="plot.posterior" />
      <path d="M51 164H423" stroke="#78877e" stroke-dasharray="4 4" />
      <path d="M51 62V266H423" stroke="#69786d" fill="none" />
      <g v-for="x in [-3, -2, -1, 0, 1, 2, 3]" :key="x" :transform="'translate(' + sx(x) + ' 266)'">
        <path d="M0 0v4" stroke="#69786d" />
        <text y="19" text-anchor="middle">{{ x }}</text>
      </g>
      <g v-for="y in [-2, -1, 0, 1, 2]" :key="y" :transform="'translate(51 ' + sy(y) + ')'">
        <path d="M0 0h-4" stroke="#69786d" />
        <text x="-8" y="5" text-anchor="end">{{ y }}</text>
      </g>
      <text x="237" y="305" text-anchor="middle">{{ t({ en: 'State variable', zh: '状态变量' }) }}</text>
      <text transform="translate(17 164) rotate(-90)" text-anchor="middle">{{ t({ en: 'Model residual', zh: '模型残差' }) }}</text>
      <g v-if="data && plot">
        <g v-once class="observations">
          <circle v-for="(x, i) in data.x" :key="i" :cx="sx(x)" :cy="sy(data.y[i])" r="2.55" class="sample" />
        </g>
        <polyline :points="plot.mean" class="mean" :opacity="plot.posterior" />
        <g class="inducing" :opacity="plot.markers">
          <g v-for="p in plot.inducing" :key="p.x" :transform="'translate(' + p.x + ' 0)'">
            <path :d="'M-4.5 ' + p.top + 'h9 M0 ' + p.top + 'V' + p.bottom + 'm-4.5 0h9'" class="whisker" />
            <path :transform="'translate(0 ' + p.y + ')'" class="diamond" d="M0 -4.6 4.6 0 0 4.6 -4.6 0Z" />
          </g>
        </g>
      </g>
    </svg>
    <div class="controls">
      <button v-if="failed" type="button" @click="load">{{ t({ en: 'Reload training data', zh: '重新加载训练数据' }) }}</button>
      <template v-else>
        <button type="button" :disabled="!plot" @click="toggle">
          <svg viewBox="0 0 12 12" aria-hidden="true"><path :d="playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2 0L12 6 2 12z'" /></svg>
          {{ playing ? t({ en: 'Pause', zh: '暂停' }) : t({ en: 'Play', zh: '播放' }) }}
        </button>
        <button type="button" :disabled="!plot" @click="replay">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6a5.5 5.5 0 1 1 0 5M3 1v5h5" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
          {{ t({ en: 'Replay', zh: '重播' }) }}
        </button>
        <span v-if="plot">{{ t({ en: 'ELBO fit · step ', zh: 'ELBO 优化 · 步数 ' }) }}{{ plot.iteration }}</span>
      </template>
    </div>
    <figcaption>{{ t({
      en: 'Synthetic example of one SVGP fit. The band spans two latent standard deviations on either side of the mean.',
      zh: '单个 SVGP 的合成数据训练示例。阴影范围为潜在函数均值上下各两个标准差。',
    }) }}</figcaption>
  </figure>
</template>

<style scoped>
figure { margin: 0 auto; max-width: 490px; width: 100%; container-type: inline-size; }
figure > svg { display: block; width: 100%; background: #faf9f6; color: #303a34; border-radius: 4px; }
figcaption { color: var(--muted); font-size: .8125rem; }
svg { fill: currentColor; font-size: 14.5px; font-variant-numeric: tabular-nums; }
.sample { fill: #4b5352; fill-opacity: .5; }
.band { fill: #9ebfa5; fill-opacity: .5; }
.mean { fill: none; stroke: #24583f; stroke-width: 2.5; stroke-linejoin: round; }
.diamond { fill: #bd6430; stroke: #fffaf1; stroke-width: 1; }
.whisker { fill: none; stroke: #a35425; stroke-width: 1.3; }
.controls { display: flex; align-items: center; gap: 8px; margin-top: 3px; font-size: .8125rem; }
.controls span { margin-left: auto; font-variant-numeric: tabular-nums; color: var(--muted); }
button { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 4px 6px; border: 0; color: var(--accent); }
button svg { width: 12px; height: 12px; }
figure figcaption { margin-top: 2px; }
@container (max-width: 360px) {
  svg { font-size: 15.5px; }
  .controls { gap: 2px; }
}
</style>
