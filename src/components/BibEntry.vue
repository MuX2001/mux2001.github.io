<script setup lang="ts">
import { ref } from 'vue'
import type { PubEntry } from '../data/publications'
import { useLocale } from '../composables/useLocale'
defineProps<{ item: PubEntry }>()
const { t } = useLocale()
const panel = ref('')
const status = ref('')
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    status.value = t({ en: 'Copied', zh: '已复制' })
  } catch {
    status.value = t({ en: 'Copy unavailable. Select the text to copy.', zh: '无法复制，请选中文字手动复制。' })
  }
}
</script>

<template>
  <article class="bib-row" :id="item.id">
    <div class="bib-meta">
      <span class="badge">{{ t(item.badge) }}</span>
      <time>{{ item.year }}</time>
    </div>
    <div class="bib-content">
      <h3>{{ item.title }}</h3>
      <p class="bib-authors"><template v-for="(author, i) in item.authors" :key="author"><strong v-if="author === item.me">{{ author }}</strong><span v-else>{{ author }}</span>{{ i < item.authors.length - 1 ? ', ' : '' }}</template></p>
      <p class="muted bib-venue">{{ t(item.venue) }}</p>
      <div v-if="item.abstract || item.bibtex || item.links?.length" class="actions">
        <button v-if="item.abstract" :aria-expanded="panel === 'abs'" :aria-controls="item.id + '-abs'" @click="panel = panel === 'abs' ? '' : 'abs'">{{ t({ en: 'Summary', zh: '摘要' }) }}</button>
        <button v-if="item.bibtex" :aria-expanded="panel === 'bib'" :aria-controls="item.id + '-bib'" @click="panel = panel === 'bib' ? '' : 'bib'">BibTeX</button>
        <a v-for="link in item.links" :key="link.url" :href="link.url" target="_blank" rel="noopener">{{ t(link.label) }}</a>
      </div>
      <div v-if="panel === 'abs' && item.abstract" :id="item.id + '-abs'" class="drawer">{{ t(item.abstract) }}</div>
      <div v-if="panel === 'bib' && item.bibtex" :id="item.id + '-bib'" class="drawer">
        <button @click="copy(item.bibtex)">{{ t({ en: 'Copy BibTeX', zh: '复制 BibTeX' }) }}</button>
        <span class="copy-status" role="status">{{ status }}</span>
        <pre>{{ item.bibtex }}</pre>
      </div>
    </div>
  </article>
</template>
