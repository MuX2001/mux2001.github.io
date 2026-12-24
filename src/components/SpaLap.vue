<script setup lang="ts">
import lap from '../data/spa-lap.json'
import { useLocale } from '../composables/useLocale'

defineProps<{ compact?: boolean }>()
const { t } = useLocale()

// Sequential, one hue: slow = light, fast = dark (reversed in dark mode via CSS).
const bins = [0, 60, 120, 180, 240]
const binOf = (kmh: number) => bins.filter(b => kmh >= b).length - 1
const binLabel = (i: number) => (i === bins.length - 1 ? `${bins[i]}+` : `${bins[i]}–${bins[i + 1]}`)

const pts = lap.points as [number, number, number][]
const segments = pts.slice(1).map((p, i) => {
  const q = pts[i]
  const kmh = Math.round((p[2] + q[2]) / 2)
  return { d: `M${q[0]} ${q[1]}L${p[0]} ${p[1]}`, bin: binOf(kmh), kmh }
})
const [sx, sy] = pts[0]
const [tx, ty] = lap.top
const lapTime = `${Math.floor(lap.lapTimeS / 60)}:${(lap.lapTimeS % 60).toFixed(1).padStart(4, '0')}`
</script>

<template>
  <div class="spa" :class="{ compact }">
    <svg :viewBox="`0 0 ${lap.width} ${lap.height}`" role="img"
      :aria-label="t({ en: `Recorded lap of Spa-Francorchamps colored by speed, top speed ${lap.maxKmh} km/h`, zh: `按速度着色的 Spa 赛道录制圈，最高时速 ${lap.maxKmh} km/h` })">
      <path v-for="(s, i) in segments" :key="i" :d="s.d" :class="'sp sp' + s.bin" />
      <path v-for="(s, i) in segments" :key="'h' + i" :d="s.d" class="hit">
        <title>{{ s.kmh }} km/h</title>
      </path>
      <circle :cx="sx" :cy="sy" r="7" class="mark" />
      <text v-if="!compact" :x="sx - 12" :y="sy + 4" text-anchor="end" class="lbl">{{ t({ en: 'start / finish', zh: '起终点' }) }}</text>
      <circle :cx="tx" :cy="ty" r="7" class="mark" />
      <text :x="tx" :y="ty + 28" text-anchor="middle" class="lbl strong">{{ lap.maxKmh }} km/h</text>
    </svg>
    <div class="spa-legend" aria-hidden="true">
      <span v-for="(_, i) in bins" :key="i"><i :class="'sw sp' + i" />{{ binLabel(i) }}</span>
      <span class="unit">km/h</span>
    </div>
    <p v-if="!compact" class="spa-stats">
      {{ t({ en: 'Lap', zh: '圈速' }) }} <strong>{{ lapTime }}</strong> ·
      {{ lap.distanceKm }} km ·
      {{ t({ en: 'mean', zh: '均速' }) }} {{ lap.meanKmh }} km/h ·
      {{ t({ en: 'top', zh: '极速' }) }} {{ lap.maxKmh }} km/h
    </p>
  </div>
</template>
