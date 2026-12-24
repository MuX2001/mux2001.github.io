<script setup lang="ts">
import { ref, onMounted } from 'vue'
import MarkdownIt from 'markdown-it'
import { story, acts } from '../data/story'
import type { LocalizedText } from '../data/site'
import { useLocale } from '../composables/useLocale'
import StoryFigure from '../components/StoryFigure.vue'

const { t } = useLocale()
const markdown = new MarkdownIt({ html: false, breaks: true })
const md = (text: LocalizedText) => markdown.renderInline(t(text))
// Keep mathematical symbols such as ρ lowercase in the act headings.
const heading = (text: LocalizedText) => t(text).replace(/[a-z]+/g, word => word.toUpperCase())

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']
const notesLabel = { en: 'Unfiltered notes', zh: '吐槽批注' }
const unfiltered = ref(false)
onMounted(() => {
  try {
    unfiltered.value = localStorage.getItem('story-unfiltered') === '1'
  } catch {}
})
function toggle() {
  unfiltered.value = !unfiltered.value
  try {
    localStorage.setItem('story-unfiltered', unfiltered.value ? '1' : '0')
  } catch {}
}
</script>

<template>
  <header class="story-head">
    <div class="eyebrow">{{ t({ en: 'A RESEARCH STORY IN FOUR ACTS', zh: '一部四幕科研剧' }) }}</div>
    <h1>{{ story.title }}</h1>
    <p class="subtitle">{{ t(story.subtitle) }}</p>
  </header>

  <div class="story-controls">
    <nav class="chapters" :aria-label="t({ en: 'Chapters', zh: '章节' })">
      <a v-for="(act, i) in acts" :key="act.id" :href="'#' + act.id">{{ numerals[i] }}</a>
    </nav>
    <button class="switch" role="switch" :aria-checked="unfiltered" @click="toggle">
      <span class="track"><span class="thumb" /></span>
      {{ t(notesLabel) }}
    </button>
  </div>

  <section class="prologue">
    <div class="eyebrow">{{ t({ en: 'PROLOGUE', zh: '序幕' }) }}</div>
    <p v-html="md(story.prologue)" />
  </section>

  <section v-for="(act, i) in acts" :id="act.id" :key="act.id" class="act" :class="{ unfiltered }">
    <div class="act-body">
      <div class="act-number" aria-hidden="true">{{ numerals[i] }}</div>
      <div class="eyebrow">{{ heading(act.kicker) }}</div>
      <h2 v-html="md(act.title)" />
      <template v-for="(p, j) in act.paragraphs" :key="j">
        <details v-if="p.note" class="story-detail" :open="unfiltered">
          <summary v-html="md(p)" />
          <aside :aria-label="t(notesLabel)">
            <template v-for="(part, k) in p.note" :key="k">
              <p v-html="md(part)" />
              <StoryFigure v-if="part.illustration" :figure="part.illustration" />
            </template>
          </aside>
        </details>
        <p v-else v-html="md(p)" />
        <StoryFigure v-if="p.illustration" :figure="p.illustration" />
      </template>
      <p v-if="act.report" class="story-source">
        <a :href="act.report.url" target="_blank" rel="noopener">{{ act.report.title }} (PDF)</a>
      </p>
    </div>
    <aside v-if="unfiltered && act.notes.length" class="notes" :aria-label="t(notesLabel)">
      <p v-for="(n, j) in act.notes" :key="j" class="note" v-html="md(n)" />
    </aside>
  </section>

  <footer class="story-end">
    <p>{{ t({ en: 'The receipts:', zh: '正经版本：' }) }}</p>
    <RouterLink to="/publications">{{ t({ en: 'Publications', zh: '论文' }) }} →</RouterLink>
    <RouterLink to="/projects">{{ t({ en: 'Projects', zh: '项目' }) }} →</RouterLink>
    <RouterLink to="/cv">CV →</RouterLink>
  </footer>
</template>
