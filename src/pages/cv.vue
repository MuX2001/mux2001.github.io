<script setup lang="ts">
import { cv } from '../data/cv'
import { projects } from '../data/projects'
import { publications, publicationGroups } from '../data/publications'
import { site } from '../data/site'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
const period = (text: string) => text.replace('Present', t({ en: 'Present', zh: '至今' }))
const project = (id: string) => projects.find(p => p.id === id)!
const paperGroups = publicationGroups.filter(group => group.kind !== 'report')
const reports = projects.filter(p => p.publication?.kind === 'report')
const selectedProjects = cv.selectedProjectIds.map(project)
</script>

<template>
  <div class="cv-page">
    <div class="page-heading cv-heading">
      <div>
        <h1>{{ t({ en: 'Curriculum vitae', zh: '简历' }) }}</h1>
        <p class="cv-contact">
          <strong>{{ site.name }}</strong>
          <a v-for="email in site.emails" :key="email" :href="'mailto:' + email">{{ email }}</a>
        </p>
      </div>
      <a v-if="cv.pdf" class="download-cv" :href="cv.pdf" target="_blank" rel="noopener">{{ t({ en: 'Download CV / PDF', zh: '下载简历 / PDF' }) }}</a>
    </div>
    <section class="cv-section">
      <h2>{{ t({ en: 'Research interests', zh: '研究兴趣' }) }}</h2>
      <p>{{ t(site.researchFocus) }}</p>
      <ul class="research-topics"><li v-for="i in site.interests" :key="i.en">{{ t(i) }}</li></ul>
    </section>
    <section class="cv-section">
      <h2>{{ t({ en: 'Education', zh: '教育经历' }) }}</h2>
      <article v-for="e in cv.education" :key="t(e.school)" class="cv-entry">
        <time>{{ e.period }}</time>
        <div>
          <h3>{{ t(e.school) }}</h3>
          <p>{{ t(e.degree) }} <span class="muted">· GPA {{ e.gpa }}</span></p>
          <p v-if="e.coursework" class="cv-coursework">{{ t(e.coursework) }}</p>
        </div>
      </article>
    </section>
    <section v-for="group in paperGroups" :key="group.kind" class="cv-section">
      <h2>{{ t(group.title) }}</h2>
      <article v-for="p in publications.filter(p => p.kind === group.kind)" :key="p.id" class="cv-entry cv-publication">
        <time>{{ p.year }}</time>
        <div>
          <h3>{{ p.title }}</h3>
          <p><template v-for="(a, i) in p.authors" :key="a"><strong v-if="a === p.me">{{ a }}</strong><span v-else>{{ a }}</span>{{ i < p.authors.length - 1 ? ', ' : '. ' }}</template></p>
          <p class="muted">{{ t(p.venue) }}</p>
          <div v-if="p.links?.length" class="cv-publication-links">
            <a v-for="link in p.links" :key="link.url" :href="link.url" target="_blank" rel="noopener">{{ t(link.label) }}</a>
          </div>
        </div>
      </article>
    </section>
    <section class="cv-section">
      <h2>{{ t({ en: 'Research experience', zh: '科研经历' }) }}</h2>
      <article v-for="r in cv.research" :key="t(r.role)" class="cv-entry">
        <time>{{ period(r.period) }}</time>
        <div>
          <h3>
            <a v-if="r.labUrl" :href="r.labUrl" target="_blank" rel="noopener" style="color: inherit; word-break: keep-all">{{ t(r.role) }}</a>
            <template v-else>{{ t(r.role) }}</template>
          </h3>
          <p>{{ t(r.org) }} <span v-if="r.advisor" class="muted">· {{ t({ en: 'Advised by Prof. ' + r.advisor, zh: '导师 ' + r.advisor + ' 教授' }) }}</span></p>
          <div v-if="r.projectId" class="cv-project">
            <h4><a :href="'/projects#' + r.projectId">{{ t(project(r.projectId).title) }}</a></h4>
            <time v-if="project(r.projectId).period !== r.period">{{ period(project(r.projectId).period) }}</time>
            <ul class="highlights"><li v-for="h in project(r.projectId).highlights" :key="t(h)">{{ t(h) }}</li></ul>
          </div>
        </div>
      </article>
    </section>
    <section class="cv-section">
      <h2>{{ t({ en: 'Technical reports', zh: '技术报告' }) }}</h2>
      <article v-for="report in reports" :key="report.id" class="cv-entry">
        <time>{{ report.publication?.reportDate }}</time>
        <div>
          <h3><a :href="'/projects#' + report.id">{{ t(report.title) }}</a></h3>
          <div class="cv-publication-links">
            <span>{{ site.name }}</span>
            <time>{{ t({ en: 'Research', zh: '研究时间' }) }} {{ report.period }}</time>
            <a v-for="link in report.links" :key="link.url" :href="link.url" target="_blank" rel="noopener">{{ t(link.label) }}</a>
          </div>
          <ul class="highlights"><li v-for="h in report.highlights" :key="t(h)">{{ t(h) }}</li></ul>
        </div>
      </article>
    </section>
    <section class="cv-section">
      <h2>{{ t({ en: 'Selected projects', zh: '精选项目' }) }}</h2>
      <article v-for="p in selectedProjects" :key="p.id" class="cv-entry">
        <time>{{ p.period }}</time>
        <div>
          <h3><a :href="'/projects#' + p.id">{{ t(p.title) }}</a></h3>
          <p v-if="p.category === 'Independent'" class="muted">{{ t({ en: 'Independent project', zh: '独立项目' }) }}</p>
          <p v-else-if="p.org" class="muted">{{ t({ en: 'Course project', zh: '课程项目' }) }} · {{ t(p.org) }}</p>
          <ul v-if="p.highlights?.length" class="highlights"><li v-for="h in p.highlights" :key="t(h)">{{ t(h) }}</li></ul>
        </div>
      </article>
    </section>
    <section class="cv-section">
      <h2>{{ t({ en: 'Teaching and industry experience', zh: '教学与实习经历' }) }}</h2>
      <article v-for="o in cv.other" :key="t(o.role)" class="cv-entry">
        <time>{{ o.period }}</time>
        <div>
          <h3>{{ t(o.role) }}</h3>
          <p class="muted">{{ t(o.org) }}</p>
          <ul class="highlights"><li v-for="h in o.highlights" :key="t(h)">{{ t(h) }}</li></ul>
        </div>
      </article>
    </section>
    <section class="cv-section">
      <h2>{{ t({ en: 'Technical skills', zh: '技术技能' }) }}</h2>
      <dl class="cv-skills">
        <template v-for="skill in cv.skills" :key="t(skill.label)">
          <dt>{{ t(skill.label) }}</dt><dd>{{ skill.items }}</dd>
        </template>
      </dl>
    </section>
  </div>
</template>
