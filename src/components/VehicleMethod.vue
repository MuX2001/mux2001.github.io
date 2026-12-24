<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <!-- Author-supplied artwork, unchanged. RoboRacer report §3.3–3.4, Eqs. (4) and (6). -->
  <img class="vehicle-method" src="/assets/projects/gp-mppi/roboracer-svgp-method.svg"
    :alt="label" width="450" height="418" />
</template>

<style scoped>
.vehicle-method { display: block; width: 100%; height: auto; max-height: none; object-fit: contain; }
/* Keep the mobile dialog controls in view while the diagram scrolls. */
:global(.scroll-figure:has(> .vehicle-method)) { min-width: 0; }
.scroll-figure > .vehicle-method { min-width: 620px; }
</style>
