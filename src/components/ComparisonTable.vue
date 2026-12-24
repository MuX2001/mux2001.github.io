<script setup lang="ts">
import { useLocale, type LocalizedText } from '../composables/useLocale'

defineProps<{
  title: LocalizedText
  label: string
  headers: LocalizedText[]
  columns: { max: number; unit: string; digits: number }[]
  rows: {
    name: LocalizedText
    run?: string
    tone: string
    values: number[]
    paired?: boolean
    reference?: boolean
  }[]
}>()
const { t } = useLocale()
</script>

<template>
  <div class="comparison">
    <table :aria-description="label">
      <caption>{{ t(title) }}</caption>
      <thead>
        <tr>
          <th v-for="header in headers" :key="t(header)" scope="col">{{ t(header) }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="t(row.name)" :class="[row.tone, { paired: row.paired, reference: row.reference }]">
          <th scope="row">
            {{ t(row.name) }}
            <span v-if="row.run">{{ t({ en: 'Run ', zh: '实验 ' }) }}{{ row.run }}</span>
          </th>
          <td v-for="(col,i) in columns" :key="i">
            {{ row.values[i].toFixed(col.digits) }}{{ col.unit }}
            <div aria-hidden="true" class="track"><div :style="{ width: 100*row.values[i]/col.max+'%' }"></div></div>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="table-context"><slot /></div>
  </div>
</template>

<style scoped>
.comparison { font-size: clamp(.8125rem, 3.15cqi, 1rem); line-height: 1.4; }
table { width: 100%; table-layout: fixed; border-collapse: collapse; font-variant-numeric: tabular-nums; }
caption { font-weight: 600; text-align: left; font-size: 1.1em; padding: 0 4px 12px; }
th, td { padding: .75em .6em; text-align: right; }
th { font-weight: 500; }
th:first-child { width: 39%; text-align: left; }
thead { color: var(--muted); font-size: .93em; border-block: 1px solid var(--border); }
thead th { padding-block: .55em; }
tbody th { color: var(--tone, var(--fg)); font-weight: 600; }
tbody th span { display: block; color: var(--muted); font-size: .88em; font-weight: 400; }
.paired { background: color-mix(in srgb, var(--accent) 7%, transparent); }
.reference { border-top: 1px solid var(--border); }
.reference th { font-weight: 500; }
.track { height: 5px; background: var(--border); margin-top: 6px; }
.track, .track div { border-radius: 1.5px; }
.track div { height: 100%; background: var(--tone, var(--fg)); }
.green { --tone: var(--accent); }
.ochre { --tone: #a15e2b; }
:global(.dark) .ochre { --tone: #ecb585; }
.gray .track div { background: var(--muted); }
.table-context { padding: 10px 4px 0; border-top: 1px solid var(--border); color: var(--muted); font-size: max(.75rem, .88em); line-height: 1.5; }
@container (max-width: 375px) {
  th, td { padding-inline: 4px; }
  th:first-child { width: 37%; }
}
</style>
