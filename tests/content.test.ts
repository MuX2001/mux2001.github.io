import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { cv } from '../src/data/cv.ts'
import { featuredProjects, otherProjects, pinnedProjects, projects } from '../src/data/projects.ts'
import { misqpTabs, vehicleTabs } from '../src/data/projectVisuals.ts'
import { publications } from '../src/data/publications.ts'
import { acts } from '../src/data/story.ts'

function checkPdf(url: string) {
  assert.match(url, /^\/assets\/.+\.pdf$/)
  const file = readFileSync(new URL('../public' + url, import.meta.url))
  assert.equal(file.toString('ascii', 0, 5), '%PDF-', url)
}

test('CV download and project references resolve', () => {
  assert.ok(cv.pdf)
  checkPdf(cv.pdf)
  const ids = new Set(projects.map(p => p.id))
  assert.equal(ids.size, projects.length)
  for (const id of cv.selectedProjectIds) assert.ok(ids.has(id), id)
  for (const position of cv.research) {
    if (position.projectId) assert.ok(ids.has(position.projectId), position.projectId)
  }
})

test('technical reports share their PDF across publications, project cards, CV and story', () => {
  const reports = publications.filter(p => p.kind === 'report')
  const cards = projects.filter(p => p.publication?.kind === 'report')
  assert.equal(cards.length, reports.length)
  for (const report of reports) {
    const pdf = report.links?.find(link => link.label === 'PDF')
    assert.ok(pdf, report.title)
    checkPdf(pdf.url)
    const card = cards.find(p => typeof p.title !== 'string' && p.title.en === report.title)
    assert.ok(card?.links?.some(link => link.url === pdf.url), report.title)
  }
  for (const { report } of acts) {
    if (report) assert.ok(reports.some(p => p.title === report.title && p.links?.some(l => l.url === report.url)))
  }
})

test('research periods stay distinct from the conference and report dates', () => {
  const work = (id: string) => projects.find(p => p.id === id)
  assert.equal(work('gp-mppi')?.period, '2025.06 – 2025.09')
  assert.equal(work('l2o-miqp')?.period, '2025.09 – 2025.11')
  assert.equal(work('l2o-misqp')?.period, '2025.12 – 2026.06')
  assert.equal(work('l2o-miqp')?.publication?.badge, 'L4DC 2026')
  for (const id of ['gp-mppi', 'l2o-misqp']) {
    assert.equal(work(id)?.publication?.reportDate, '2026.12')
  }
})

test('homepage selections have their own order while Projects stays chronological', () => {
  assert.deepEqual(pinnedProjects.map(p => p.id), ['l2o-miqp', 'l2o-misqp', 'f1tenth'])
  assert.deepEqual(featuredProjects.map(p => p.id), ['tactile-transfer', 'l2o-misqp', 'l2o-miqp', 'gp-mppi', 'f1tenth'])
  assert.deepEqual(otherProjects.map(p => p.id), ['beamng-ltv-mpc', 'quadrotor'])
})

test('hardware and other project cards show their summaries without expandable details', () => {
  const car = projects.find(p => p.id === 'f1tenth')
  assert.ok(car?.preview && car.previewCaption)
  for (const p of [car, ...otherProjects]) {
    assert.equal((p.details ?? p.highlights ?? []).length, 0, p.id)
    assert.ok(p.cardTitle && p.description, p.id)
    if (p !== car) assert.ok(!p.preview && !p.tabs, p.id)
  }
})

test('BeamNG stays in other projects without a technical report', () => {
  const beam = projects.find(p => p.id === 'beamng-ltv-mpc')
  assert.ok(beam)
  assert.equal(beam.category, 'Independent')
  assert.ok(!beam.pinned && !beam.featured)
  assert.ok(!beam.links?.some(l => l.url.endsWith('.pdf')))
  assert.ok(!publications.some(p => /beamng/i.test(p.title)))
})

test('saved report illustrations and replays resolve even when hidden on the project cards', () => {
  const views = [...misqpTabs, ...vehicleTabs].flatMap(tab => tab.kind === 'media' ? tab.views : [])
  assert.ok(views.length > 0)
  for (const view of views) {
    for (const text of [view.label, view.alt, view.caption]) {
      assert.ok(text.en.trim() && text.zh.trim(), view.image)
    }
    for (const path of [view.image, view.video]) {
      if (!path) continue
      assert.match(path, /^\/assets\/projects\//)
      const file = readFileSync(new URL('../public' + path, import.meta.url))
      if (path.endsWith('.mp4')) assert.equal(file.toString('ascii', 4, 8), 'ftyp')
      if (path.endsWith('.webp')) assert.equal(file.toString('ascii', 8, 12), 'WEBP')
      if (path.endsWith('.svg')) assert.match(file.toString(), /<svg\b/)
    }
  }
  assert.deepEqual(views.map(v => v.label.en), ['Paths', 'Full map', 'Horizon', 'Replay', 'Spa bend', 'Circuit', 'Sideslip'])
})

test('the paths stay in Act II and the GP comparison lives in an expandable Act IV note', () => {
  assert.deepEqual(acts.map(act => act.paragraphs.flatMap(p => p.illustration ?? [])), [[], ['fork'], [], []])
  const notes = acts.map(act => act.paragraphs.flatMap(p => p.note ?? []))
  assert.deepEqual(notes.map(parts => parts.flatMap(p => p.illustration ?? [])), [[], [], [], ['alignment']])
  for (const part of notes.flat()) assert.ok(part.en.trim() && part.zh.trim())
})
