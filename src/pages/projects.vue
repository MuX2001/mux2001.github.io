<script setup lang="ts">
import { featuredProjects, otherProjects } from '../data/projects'
import ProjectCard from '../components/ProjectCard.vue'
import { useLocale } from '../composables/useLocale'
const { t } = useLocale()
const sections = [
  { id: 'research', title: { en: 'Research', zh: '科研项目' }, projects: featuredProjects.filter(p => p.category === 'Research') },
  { id: 'hardware', title: { en: 'Hardware Experience', zh: '硬件实践' }, projects: featuredProjects.filter(p => p.id === 'f1tenth') },
  { id: 'other', title: { en: 'Other Projects', zh: '其他项目' }, projects: otherProjects },
]
</script>

<template>
  <div class="page-heading">
    <h1>{{ t({ en: 'Research & Systems', zh: '研究与系统' }) }}</h1>
  </div>
  <section v-for="section in sections" :key="section.id" :aria-labelledby="section.id">
    <div class="section-heading"><h2 :id="section.id">{{ t(section.title) }}</h2></div>
    <div :class="section.id === 'other' ? 'secondary-projects' : 'project-list'">
      <ProjectCard v-for="p in section.projects" :key="p.id" :item="p" detailed />
    </div>
  </section>
</template>

<style scoped>
.secondary-projects > .research-card { align-self: stretch; }
</style>
