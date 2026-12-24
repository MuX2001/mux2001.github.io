<script setup lang="ts">
// Schematic time slots, not fabricated bit values. Both applications
// share the integer glyph but use different prediction horizons.
withDefaults(defineProps<{
  x: number; y: number; mode?: 'shift' | 'previous'; integer?: boolean; stages?: 10 | 20
}>(), { stages: 10 })
</script>

<template>
  <g :transform="'translate(' + x + ' ' + y + ')'" :stroke="integer ? 'var(--ochre)' : 'var(--ink)'" stroke-width=".9">
    <g v-for="i in stages" :key="i" :transform="'translate(' + (i-1)*80/stages + ' 0)'">
      <rect :width="stages === 20 ? 3 : 6" :height="integer ? 13 : 9" rx=".7"
        :fill="(mode === 'shift' && i >= 9 || mode === 'previous' && i === 10) ? (integer ? 'var(--ochre)' : 'var(--ink)') : integer ? 'var(--sand)' : 'var(--panel)'"
        :opacity="mode === 'previous' && i === 1 ? .35 : 1" />
      <path v-if="integer" :d="stages === 20 ? 'M0 4h3M0 9h3' : 'M0 4.3h6M0 8.6h6'" />
    </g>
  </g>
</template>
