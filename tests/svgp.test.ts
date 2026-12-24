import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const run = JSON.parse(readFileSync(new URL('../public/assets/projects/gp-mppi/svgp.json', import.meta.url), 'utf8'))
const { x, y, z, grid, kernel, frames } = run

test('SVGP snapshots use a single synthetic dataset and a fixed inducing set', () => {
  assert.equal(x.length, 120)
  assert.equal(y.length, x.length)
  assert.equal(z.length, 10)
  assert.equal(grid.length, 181)
  for (const values of [x, y, z, grid]) assert.ok(values.every(Number.isFinite))
  for (const axis of [x, z, grid]) {
    assert.ok(axis.slice(1).every((v: number, i: number) => v > axis[i]))
  }
  // Each k-means center is the centroid of the observations closest to it.
  for (const c of z) {
    const points = x.filter((v: number) => z.every((p: number) => Math.abs(v - c) <= Math.abs(v - p)))
    const mean = points.reduce((s: number, v: number) => s + v, 0) / points.length
    assert.ok(Math.abs(mean - c) < 1e-6)
  }
})

test('SVGP begins at the RBF prior and fits a finite latent posterior', () => {
  const prior = frames[0]
  const fitted = frames.at(-1)
  assert.equal(prior.iteration, 0)
  assert.ok(prior.m.concat(prior.mean).every((m: number) => m === 0))
  assert.ok(prior.std.every((s: number) => s === kernel.amplitude))
  assert.ok(prior.uStd.every((s: number) => Math.abs(s ** 2 - kernel.amplitude ** 2 - kernel.jitter) < 1e-6))
  for (const [i, f] of frames.entries()) {
    assert.ok(Number.isFinite(f.elbo))
    if (i) assert.ok(f.iteration > frames[i - 1].iteration)
    for (const [mean, std, axis] of [[f.mean, f.std, grid], [f.m, f.uStd, z]]) {
      assert.equal(mean.length, axis.length)
      assert.equal(std.length, axis.length)
      assert.ok(mean.every(Number.isFinite))
      assert.ok(std.every((s: number, j: number) => s >= 0 && Math.abs(mean[j]) + 2 * s < 2.48))
    }
  }
  assert.ok(fitted.elbo > prior.elbo)
  assert.ok(Math.min(...fitted.std) < kernel.noise)
  // Evaluate the displayed curve at training locations by linear interpolation.
  const errors = x.map((v: number, i: number) => {
    const j = grid.findIndex((g: number) => g >= v)
    const t = (v - grid[j - 1]) / (grid[j] - grid[j - 1])
    return y[i] - ((1 - t) * fitted.mean[j - 1] + t * fitted.mean[j])
  })
  const mse = errors.reduce((s: number, e: number) => s + e * e, 0) / errors.length
  assert.ok(Math.sqrt(mse) < 1.3 * kernel.noise)
})
