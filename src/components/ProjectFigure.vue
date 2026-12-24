<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
defineProps<{ compact?: boolean }>()
const { t } = useLocale()
</script>

<template>
  <div class="racing-diagram" :class="{ compact }">
    <svg class="racecar-schematic" viewBox="0 0 360 180" role="img" :aria-label="t({ en: 'Top-view schematic of a F1TENTH car and forward LiDAR sensing cone', zh: 'F1TENTH 赛车俯视示意与前向 LiDAR 感知锥' })">
      <defs><pattern :id="compact ? 'hero-grid' : 'car-grid'" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-opacity=".10" /></pattern></defs>
      <rect width="360" height="180" :fill="`url(#${compact ? 'hero-grid' : 'car-grid'})`" />
      <path d="M 197 90 L 330 22 Q 350 90 330 158 Z" fill="currentColor" opacity=".07" />
      <g fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M 197 90 L 330 22 M 197 90 L 330 158" stroke-dasharray="4 5" opacity=".4" />
        <path d="M 247 65 Q 260 90 247 115 M 282 46 Q 305 90 282 134 M 318 28 Q 347 90 318 152" opacity=".25" />
        <rect x="85" y="58" width="136" height="64" rx="17" fill="var(--bg)" />
        <path d="M 111 68 H 178 L 207 78 V 102 L 178 112 H 111 Z M 148 68 V 112" />
        <path d="M 104 53 V 127 M 199 53 V 127" />
      </g>
      <g fill="currentColor"><rect x="91" y="44" width="28" height="13" rx="3" /><rect x="91" y="123" width="28" height="13" rx="3" /><rect x="186" y="44" width="28" height="13" rx="3" /><rect x="186" y="123" width="28" height="13" rx="3" /><circle cx="197" cy="90" r="7" /></g>
      <text x="25" y="27" fill="currentColor" font-size="12" font-family="monospace">F1TENTH / 1:10</text>
      <text x="25" y="160" fill="currentColor" font-size="11" font-family="monospace">C++ · ROS 2 · VESC</text>
    </svg>
    <div v-if="!compact" class="control-pipeline">
      <span>LiDAR<small>{{ t({ en: 'Filter & localize', zh: '滤波与定位' }) }}</small></span>
      <span>Pure Pursuit<small>{{ t({ en: 'Speed-adaptive', zh: '速度自适应' }) }}</small></span>
      <span>VESC<small>{{ t({ en: 'Actuate', zh: '执行控制' }) }}</small></span>
    </div>
    <p class="figure-caption">{{ t({ en: 'Hardware & control schematic', zh: '硬件与控制示意' }) }}</p>
  </div>
</template>
