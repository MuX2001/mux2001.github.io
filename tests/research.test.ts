import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { projects } from '../src/data/projects.ts'
import { comparisons, methods, results } from '../src/data/researchFigures.ts'
import { baselineGap, benchmarks, models, rotations, runs } from '../src/data/measurements.ts'

function data(name: string) {
  return JSON.parse(readFileSync(new URL('../src/data/' + name + '.json', import.meta.url), 'utf8'))
}

test('project cards show only the selected research figures', () => {
  const tabs = (id: string) => projects.find(p => p.id === id)?.tabs?.map(tab => tab.kind)
  const misqp = projects.find(p => p.id === 'l2o-misqp')
  assert.ok(misqp)
  assert.equal(misqp.tabs, undefined)
  assert.equal(misqp.preview, undefined)
  assert.ok(!('detailFigure' in misqp))
  assert.deepEqual(tabs('l2o-miqp'), ['method', 'results'])
  assert.equal(methods.hybrid.caption, undefined)
  assert.deepEqual(tabs('gp-mppi'), ['method'])
  assert.deepEqual(Object.values(comparisons).flat().sort(), Object.keys(results).sort())
})

test('the cost close-up retains the full denominator and negative gaps of Table 3', () => {
  const gaps = data('costGaps')
  for (const [key, negatives, median] of [
    ['baseline', 211, 0.0429], ['fixed', 3, 3.2801], ['refined', 44, 0.2474],
  ] as const) {
    const { below, visible }: { below: number; visible: number[] } = gaps[key]
    assert.ok(visible.length + below <= 2000)
    assert.ok(visible.every((x,i) => x >= -.25 && x <= 1 && (!i || x >= visible[i-1])))
    assert.equal(visible.filter(x => x < 0).length + below, negatives)
    if (median <= 1) {
      const middle = (visible[999-below] + visible[1000-below])/2
      assert.equal(middle.toFixed(4), median.toFixed(4))
    } else assert.ok(visible.length + below < 1000)
  }
  assert.equal(baselineGap, 0.7198)
  assert.deepEqual(runs.map(r => [r.baseline,r.time,r.gap]), [[5.439,3.395,5.9091], [5.463,8.370,0.3690]])
})

test('the paired trial uses 30 executed controls and the logged revision time', () => {
  const { fixed, refined, revisionStep } = data('navigationTrial')
  assert.equal(revisionStep, 3)
  assert.equal(fixed.length, 31)
  assert.equal(refined.length, 31)
  assert.deepEqual(fixed.slice(0,4), refined.slice(0,4))
  assert.notDeepEqual(fixed.at(-1), refined.at(-1))
})

test('hybrid comparisons preserve both constraint types and the published solve times', () => {
  assert.deepEqual(benchmarks.map(b => b.continuous), [[71.7,0.6,8], [4.8,11,5.6]])
  assert.deepEqual(benchmarks.map(b => b.integer), [[0.1,0,0], [5.7,0,1.1]])
  assert.deepEqual(benchmarks.map(b => b.timing.map(t => t[0])), [[69.49,7.55], [15.40,1.31]])
  for (const b of benchmarks) {
    const [sl,ssl,hybrid] = b.quartiles
    assert.ok(sl[1] < hybrid[1] && hybrid[1] < ssl[1])
    assert.ok(b.quartiles.every(([low,mid,high]) => low <= mid && mid <= high))
  }
})

test('vehicle Fig. 5 uses full two-second starts, Table 2 uses all one-step transitions', () => {
  const replay = data('vehicleReplay')
  assert.deepEqual(models.map(m => m.errors.map(e => e[0])), [
    [0.22310,0.33515], [0.07187,0.13496], [0.05813,0.11558], [0.03655,0.06115],
  ])
  for (const [j,run] of replay.entries()) {
    assert.equal(run.starts, j ? 981 : 2981)
    assert.notEqual(run.pos[0][0], models[0].errors[j][0])
    for (const metric of ['pos','yaw']) {
      const lines: number[][] = run[metric]
      assert.equal(lines.length, 4)
      assert.ok(lines.every(line => line.length === 20 && line.every(v => v >= 0 && Number.isFinite(v))))
      assert.ok(lines[2].every((v,i) => v < lines[1][i]))
    }
    assert.equal(run.yaw[1][19].toFixed(4), j ? '0.4492' : '0.3965')
    for (const key of ['translation_mps','yaw_rate_rad_s']) {
      const values: number[] = run[key]
      assert.equal(values.length, rotations.length)
      const rms = Math.sqrt(values.reduce((sum,v) => sum + v*v,0)/values.length)
      if (key === 'translation_mps') assert.equal(rms.toFixed(3), j ? '0.767' : '0.539')
      else assert.equal(rms.toFixed(4), j ? '0.0856' : '0.0637')
    }
  }
})
