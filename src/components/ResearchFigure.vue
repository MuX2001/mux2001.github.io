<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocale } from '../composables/useLocale'
import { comparisons, methods, results, rotationTest, type Study } from '../data/researchFigures'
import OptimizationMethod from './OptimizationMethod.vue'
import VehicleMethod from './VehicleMethod.vue'
import TradeoffPlot from './TradeoffPlot.vue'
import HybridResults from './HybridResults.vue'
import VehicleResults from './VehicleResults.vue'
import RotationTest from './RotationTest.vue'

const props = defineProps<{ study: Study; evidence?: boolean; rotation?: { active: boolean; reduced: boolean } }>()
const { t } = useLocale()
const index = ref(0)
const dialog = ref<HTMLDialogElement>()
const expanded = ref(false)
const options = computed(() => comparisons[props.study])
const choice = computed(() => options.value[index.value])
const info = computed(() => props.rotation ? rotationTest : props.evidence ? results[choice.value] : methods[props.study])
const graphic = computed(() => {
  if (props.rotation) return RotationTest
  if (!props.evidence) return props.study === 'vehicle' ? VehicleMethod : OptimizationMethod
  if (props.study === 'vehicle') return VehicleResults
  if (props.study === 'hybrid') return HybridResults
  return TradeoffPlot
})
const inputs = computed(() => {
  const label = t(info.value.description)
  if (props.rotation) return { label, ...props.rotation }
  if (graphic.value === OptimizationMethod) return { label, study: props.study }
  if (graphic.value === HybridResults || graphic.value === VehicleResults) return { label, choice: choice.value }
  return { label }
})
function enlarge() {
  expanded.value = true
  dialog.value?.showModal()
}
</script>

<template>
  <figure class="research-figure">
    <div v-if="evidence && options.length > 1" class="result-options" role="group" :aria-label="t({ en: 'Comparisons', zh: '实验对比' })">
      <button v-for="(key, i) in options" :key="key" :aria-pressed="i === index" @click="index = i">{{ t(results[key].label) }}</button>
    </div>
    <component :is="graphic" v-bind="inputs" />
    <figcaption>
      <span v-if="info.caption" aria-live="polite">{{ t(info.caption) }}</span>
      <button class="enlarge" aria-haspopup="dialog" @click="enlarge">{{ t({ en: 'Full size', zh: '查看大图' }) }} ↗</button>
    </figcaption>
    <dialog ref="dialog" :aria-label="t(info.label)" @close="expanded = false" @click.self="dialog?.close()">
      <div class="dialog-heading">
        {{ t(info.label) }}
        <button autofocus @click="dialog?.close()">{{ t({ en: 'Close', zh: '关闭' }) }} ×</button>
      </div>
      <div class="scroll-figure">
        <component :is="graphic" v-if="expanded" v-bind="inputs" />
      </div>
      <p v-if="info.caption">{{ t(info.caption) }}</p>
    </dialog>
  </figure>
</template>

<style scoped>
.research-figure { margin: 0; }
.result-options { display: flex; justify-content: center; gap: 12px; margin: 0 0 5px; }
button { color: var(--accent); background: none; border: none; font-size: .8125rem; padding: 5px; }
button:hover { text-decoration: underline; }
.result-options button { color: var(--muted); min-height: 34px; }
.result-options button[aria-pressed=true] { color: var(--accent); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.enlarge { white-space: nowrap; padding: 0 2px; margin-left: 4px; }
dialog { color: var(--fg); background: var(--bg); border: 0; border-radius: 8px; padding: 0 20px 12px; width: min(94vw, 850px); max-height: 94dvh; }
dialog::backdrop { background: rgb(15 26 20 / 55%); }
.dialog-heading { display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; background: var(--bg); padding: 10px 0; font-weight: 600; }
.scroll-figure { overflow-x: auto; }
.scroll-figure :deep(svg) { min-width: 620px; }
dialog p { font-size: .9375rem; color: var(--muted); }
@container (max-width: 375px) {
  .research-figure > :deep(.plate) { width: calc(100% + 12px); margin-inline: -6px; font-size: 13.5px; }
  .research-figure > :deep(.plate .small) { font-size: 13.25px; }
  .research-figure > :deep(.plate .head) { font-size: 15px; }
}
</style>
