import test from 'node:test'
import assert from 'node:assert/strict'
import { assets, worlds, gates, scenarios, film } from '../src/strategy.js'
import { scenarioTotal, formatTotal, readDraft } from '../src/draft.mjs'

test('all twelve public worlds have distinct destinations and both capital partners are independent', () => {
  assert.equal(new Set(worlds.map((w) => w.url)).size, 12)
  assert.deepEqual(
    worlds.filter((w) => w.kind === 'Strategic partner').map((w) => w.name),
    ['Signature Apps', 'NGCG'],
  )
})
test('the ten freemium properties keep separate inventory entries', () => {
  assert.deepEqual(
    assets.map((a) => a.name),
    [
      'Spare Hours',
      'Owner Practice',
      'Parcel Method',
      'Service Standard',
      'Quick Earnings',
      'Empire Builder',
      'ATOM Simulator',
      'Delta Relay',
      'Delta Relay Playbook',
      'ATOM Playbook',
    ],
  )
})
test('every commissioning check has its own persistent field', () => {
  const ids = gates.flatMap((g) => g.tasks.map(([id]) => id))
  assert.equal(new Set(ids).size, ids.length)
})
test('blank budgets stay unpriced, zero is explicit and currency math uses cents', () => {
  assert.equal(scenarios.length, 3)
  assert.equal(formatTotal(scenarioTotal(['', ''])), 'Unpriced')
  assert.equal(formatTotal(scenarioTotal(['0', ''])), '$0')
  assert.equal(formatTotal(scenarioTotal(['10.10', '0.20', '', '2'])), '$12.30')
})
test('invalid proposals never silently reduce the displayed estimate', () => {
  for (const amount of ['-1', '1.999', '1e2', 'NaN', '1000000000']) {
    assert.equal(formatTotal(scenarioTotal(['10', amount])), 'Check amounts')
  }
})
test('malformed, missing and incompatible stored drafts can be reopened', () => {
  for (const raw of [
    null,
    'bad json',
    'null',
    '{"version":2,"fields":{}}',
    '{"version":1,"fields":[]}',
  ]) {
    assert.deepEqual(readDraft({ getItem: () => raw }), {})
  }
  const raw = JSON.stringify({
    version: 1,
    fields: { brand: 'Joint pilot', broken: 42 },
  })
  assert.deepEqual(readDraft({ getItem: () => raw }), { brand: 'Joint pilot' })
})
test('a configured film supplies a source and caption track', () => {
  if (film) assert.ok(film.src && film.captions)
})
