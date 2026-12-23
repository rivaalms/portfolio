import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { projects } from '../app/data/site.ts'

test('every project has its own address and a picture that exists', () => {
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length)
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/)
    assert.ok(existsSync(`public${p.image}`), p.image)
  }
})

test('the front page has a lead story and a shorter list than the Work page', () => {
  const highlights = projects.filter(p => p.highlight)
  assert.ok(highlights.length > 0 && highlights.length < projects.length)
})
