<script setup lang="ts">
import { publications, publicationGroups } from '../data/publications'
import BibEntry from '../components/BibEntry.vue'
import { useLocale } from '../composables/useLocale'
const { t } = useLocale()
</script>

<template>
  <div class="page-heading">
    <h1>{{ t({ en: 'Publications', zh: '论文' }) }}</h1>
    <p>{{ t({ en: 'Optimal control, numerical optimization, and learning for robotic systems.', zh: '面向机器人系统的最优控制、数值优化与学习方法。' }) }}</p>
  </div>
  <section v-for="group in publicationGroups" :key="group.kind" class="publication-group">
    <h2>{{ t(group.title) }}</h2>
    <BibEntry v-for="p in publications.filter(p => p.kind === group.kind)" :key="p.id" :item="p" />
  </section>
</template>
