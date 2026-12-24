import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { projects } from '../app/data/site.ts'

test('every project has its own address, and its pictures exist', () => {
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length)
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/)
    for (const image of [p.image, ...p.pictures.map(x => x.image)].filter(Boolean)) assert.ok(existsSync(`public${image}`), image)
  }
})

test('the front page has a lead story', () => {
  assert.ok(projects.some(p => p.highlight))
})
