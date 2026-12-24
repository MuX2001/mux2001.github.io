<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Project } from '../data/projects'
import ProjectGallery from './ProjectGallery.vue'
import { useLocale } from '../composables/useLocale'
const props = defineProps<{ item: Project; detailed?: boolean }>()
const title = computed(() => props.item.cardTitle ?? props.item.title)
const details = computed(() => props.item.details ?? props.item.highlights)
const { t } = useLocale()
const open = ref(false)
const categories = {
  Research: { en: 'Research', zh: '科研' },
  Independent: { en: 'Independent project', zh: '独立项目' },
  Course: { en: 'Course project', zh: '课程项目' },
}
</script>

<template>
  <article :id="item.id" class="research-card" :class="{ 'has-figure': item.preview || item.tabs }">
    <div class="project-copy">
      <div class="project-meta">
        <span>{{ t(item.status ?? categories[item.category]) }} <time>{{ item.period.replace('Present', t({ en: 'Present', zh: '至今' })) }}</time></span>
        <span v-if="item.publication">
          {{ t(item.publication.badge) }}
          <time v-if="item.publication.reportDate">{{ item.publication.reportDate }}</time>
        </span>
      </div>
      <h3><a v-if="item.url" :href="item.url" target="_blank" rel="noopener">{{ t(title) }}</a><template v-else>{{ t(title) }}</template></h3>
      <p class="project-description">{{ t(item.description) }}</p>
      <div class="project-links">
        <a v-for="link in item.links" :key="link.url" :href="link.url" target="_blank" rel="noopener">{{ t(link.label) }}</a>
        <a v-if="item.url && !item.links?.some(l => l.url === item.url)" :href="item.url" target="_blank" rel="noopener">{{ item.url.includes('github.com') ? t({ en: 'Code', zh: '代码' }) : t({ en: 'Paper', zh: '论文' }) }}</a>
        <a v-if="item.demoUrl" :href="item.demoUrl" target="_blank" rel="noopener">{{ t({ en: 'Demo', zh: '演示' }) }}</a>
        <button v-if="(detailed || item.featured) && details?.length" :aria-expanded="open" :aria-controls="item.id + '-details'" @click="open = !open">{{ open ? t({ en: 'Hide details', zh: '收起详情' }) : t({ en: 'Details', zh: '展开详情' }) }}</button>
      </div>
    </div>
    <ProjectGallery v-if="item.tabs" :tabs="item.tabs" :project="item.id" :label="t(title)" />
    <figure v-else-if="item.preview" class="project-visual" :class="{ 'portrait-preview': item.previewHeight && item.previewWidth && item.previewHeight > item.previewWidth }">
      <a :href="item.preview" target="_blank" rel="noopener" class="figure-link" :aria-label="t({ en: 'View full-size image of ', zh: '查看原图 · ' }) + t(title)">
        <img :src="item.preview" :width="item.previewWidth" :height="item.previewHeight" :alt="t(item.previewAlt ?? item.previewCaption ?? title)" loading="lazy" />
      </a>
      <figcaption v-if="item.previewCaption">
        {{ t(item.previewCaption) }} <a :href="item.preview" target="_blank" rel="noopener">{{ t({ en: 'Full size', zh: '查看原图' }) }}</a>
        <span v-if="item.previewCredit" class="figure-credit">
          {{ t(item.previewCredit.prefix) }}
          <a :href="item.previewCredit.sourceUrl" target="_blank" rel="noopener">{{ item.previewCredit.source }}</a> <span>({{ item.previewCredit.citation }}) ·
            <a :href="item.previewCredit.licenseUrl" target="_blank" rel="noopener">{{ item.previewCredit.license }}</a>
          </span>
        </span>
      </figcaption>
    </figure>
    <div v-if="open" :id="item.id + '-details'" class="project-details">
      <p v-if="item.org" class="muted">{{ t(item.org) }}</p>
      <ul v-if="details?.length" class="highlights">
        <li v-for="h in details" :key="t(h)">{{ t(h) }}</li>
        <li v-if="item.detailNote">{{ t(item.detailNote) }}</li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
@media (min-width: 900px) {
  #tactile-transfer { grid-template-columns: minmax(0, 45fr) minmax(0, 55fr); }
}
#tactile-transfer .project-description { text-wrap: balance; }
#tactile-transfer .figure-link {
  border: 0;
  border-radius: 0;
  background: none;
  cursor: zoom-in;
}
.figure-credit { display: block; }
.figure-credit span { display: inline-block; }
</style>
