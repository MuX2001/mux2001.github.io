<script setup lang="ts">
import { site, navItems } from '../data/site'
import { publications } from '../data/publications'
import { pinnedProjects } from '../data/projects'
import { cv } from '../data/cv'
import { story } from '../data/story'
import { useLocale } from '../composables/useLocale'
import BibEntry from '../components/BibEntry.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProjectFigure from '../components/ProjectFigure.vue'
const { t } = useLocale()
const enabled = (id: string) => navItems.some(n => n.id === id && n.enabled)
const selectedPubs = publications.filter(p => p.selected)
</script>

<template>
  <section class="academic-hero" :class="{ 'has-portrait': site.photo }">
    <div class="hero-copy">
      <div class="hero-identity">
        <h1>{{ site.name }}</h1>
        <p class="hero-affiliation"><a :href="site.current.labUrl" target="_blank" rel="noopener"><strong>{{ t(site.current.role) }}</strong></a><br />{{ t(site.current.org) }}</p>
      </div>
      <p class="hero-bio">{{ t(site.researchFocus) }} {{ t(site.bio) }}</p>
      <ul class="research-topics" :aria-label="t({ en: 'Research interests', zh: '研究兴趣' })">
        <li v-for="interest in site.homeInterests" :key="interest.en">{{ t(interest) }}</li>
      </ul>
      <div class="profile-links">
        <a v-if="cv.pdf" class="primary-link" :href="cv.pdf" target="_blank" rel="noopener">CV / PDF</a>
        <a :href="site.github" target="_blank" rel="noopener">GitHub</a>
        <a :href="'mailto:' + site.emails[0]">{{ t({ en: 'Email', zh: '邮箱' }) }}</a>
      </div>
    </div>
    <figure class="hero-media">
      <img v-if="site.photo" :src="site.photo" :alt="site.name" class="profile-photo" width="414" height="579" fetchpriority="high" />
      <template v-else>
        <ProjectFigure compact />
        <figcaption><strong>{{ t({ en: 'F1TENTH autonomous racing', zh: 'F1TENTH 实车自主赛车' }) }}</strong><span>{{ t({ en: 'LiDAR filtering · Speed-adaptive Pure Pursuit', zh: '激光雷达滤波 · 速度自适应纯追踪控制' }) }}</span></figcaption>
      </template>
    </figure>
  </section>

  <section v-if="enabled('publications')" class="home-publications">
    <div class="section-heading"><h2>{{ t({ en: 'Papers & Technical Reports', zh: '论文与技术报告' }) }}</h2><RouterLink to="/publications">{{ t({ en: 'All publications', zh: '全部论文' }) }}</RouterLink></div>
    <BibEntry v-for="p in selectedPubs" :key="p.id" :item="p" />
  </section>

  <section v-if="enabled('projects')">
    <div class="section-heading"><h2>{{ t({ en: 'Selected Projects', zh: '精选项目' }) }}</h2><RouterLink to="/projects">{{ t({ en: 'All projects', zh: '全部项目' }) }}</RouterLink></div>
    <div class="project-list"><ProjectCard v-for="p in pinnedProjects" :key="p.id" :item="p" /></div>
  </section>

  <RouterLink v-if="enabled('story')" to="/story" class="story-strip">
    <span class="strip-label">{{ t({ en: 'Research Reflections', zh: '科研随笔' }) }}</span>
    <strong>{{ story.title }}</strong>
    <span class="strip-action">{{ t({ en: 'Read the story', zh: '阅读故事' }) }}</span>
  </RouterLink>
</template>

<style scoped>
.hero-bio { text-wrap: pretty; }
.academic-hero .research-topics { --topic-gap: 24px; column-gap: var(--topic-gap); overflow: hidden; }
.research-topics li { position: relative; white-space: nowrap; }
/* A separator in the gap disappears when its topic wraps to the left edge. */
.research-topics li + li::before {
  content: '·';
  position: absolute;
  right: 100%;
  width: var(--topic-gap);
  text-align: center;
}
</style>
