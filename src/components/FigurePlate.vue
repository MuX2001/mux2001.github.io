<script setup lang="ts">
import { useId } from 'vue'
defineProps<{ height: number; label: string; width?: number }>()
const id = useId()
const arrows = ['ink', 'green', 'ochre', 'gray']
const markers = Object.fromEntries(arrows.map(c => ['--arrow-' + c, 'url(#' + id + '-' + c + ')']))
</script>

<template>
  <svg class="plate" :viewBox="'0 0 ' + (width ?? 420) + ' ' + height" role="img" :aria-label="label" :style="markers">
    <defs>
      <marker v-for="color in arrows" :id="id + '-' + color" :key="color"
        markerUnits="userSpaceOnUse" markerWidth="7" markerHeight="7" refX="6.7" refY="3.5" orient="auto">
        <path d="M0 0 7 3.5 0 7 1.5 3.5Z" :fill="'var(--' + color + ')'" />
      </marker>
    </defs>
    <slot />
  </svg>
</template>

<style>
.plate {
  --ink: #303c36; --green: #2d6b50; --ochre: #a15e2b; --gray: #727975;
  --sage: #88a18c; --grid: #d7ded5; --wash: #e8efe7; --sand: #f5ebdd;
  --panel: #f0f1ed; --paper: var(--bg); --detail: #555f58;
  display: block; width: 100%; height: auto;
  color: var(--ink); fill: currentColor; font-size: 13px; font-variant-numeric: tabular-nums;
}
.dark .plate {
  --ink: #e0e7df; --green: #9aceaa; --ochre: #ecb585; --gray: #adb6b2;
  --sage: #8db598; --grid: #394841; --wash: #223b2c; --sand: #3d3024;
  --panel: #222c27; --detail: #c3cbc4;
}
.plate .head { font-size: 14.5px; font-weight: 600; }
.plate .small { font-size: 12.5px; fill: var(--detail); }
.plate .math { font: italic 16px Georgia, serif; }
.plate .center { text-anchor: middle; }
.plate .end { text-anchor: end; }
.plate .learned { fill: var(--green); }
.plate .discrete { fill: var(--ochre); }
.plate .rule { fill: none; stroke: var(--grid); }
.plate .axis { fill: none; stroke: var(--gray); }
.plate .flow, .plate .signal, .plate .decision, .plate .aux {
  fill: none; stroke: var(--ink); stroke-width: 1.35; marker-end: var(--arrow-ink);
  stroke-linejoin: round;
}
.plate .signal { stroke: var(--green); marker-end: var(--arrow-green); }
.plate .decision { stroke: var(--ochre); marker-end: var(--arrow-ochre); }
.plate .aux { stroke: var(--gray); marker-end: var(--arrow-gray); }
.plate .back { stroke-dasharray: 4 3; }
.plate .model { fill: var(--wash); stroke: var(--sage); }
.plate .solver { fill: var(--panel); stroke: var(--gray); }
.plate .plan { fill: var(--sand); stroke: var(--ochre); }
</style>
