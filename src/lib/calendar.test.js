import assert from 'node:assert/strict'
import test from 'node:test'
import { migrateSeasonCompletions, seasonDates, seasonTasks, toIcs } from './calendar.js'

test('a southern spring correction across New Year keeps the season identity', () => {
  const plan = { zone: 'south', spring: '2026-12-31', autumn: '2027-05-01', seasonStart: '2026-09-30' }
  const before = seasonDates(plan)
  const after = seasonDates({ ...plan, spring: '2027-01-01' })
  const beforeTasks = seasonTasks(['beans'], before)
  const afterTasks = seasonTasks(['beans'], after)

  assert.equal(before.seasonStart, '2026-09-30')
  assert.equal(after.seasonStart, before.seasonStart)
  assert.equal(seasonDates({ ...plan, spring: '2027-01-01', autumn: '' }).seasonStart, before.seasonStart)
  assert.equal(seasonDates({ ...plan, spring: '2027-01-01', seasonStart: '' }).seasonStart, before.seasonStart)
  assert.deepEqual(afterTasks.map((task) => task.id).sort(), beforeTasks.map((task) => task.id).sort())
  const uids = (tasks) => toIcs(tasks).split('\r\n').filter((line) => line.startsWith('UID:')).sort()
  assert.deepEqual(uids(afterTasks), uids(beforeTasks))
})

test('moving a plan into the next cycle advances its identity', () => {
  const plan = { zone: 'south', spring: '2027-01-01', autumn: '2027-05-01', seasonStart: '2026-09-30' }
  const current = seasonDates(plan)
  const next = seasonDates({ ...plan, spring: '2028-01-01', autumn: '2028-05-01' })

  assert.equal(next.seasonStart, '2027-09-30')
  assert.notEqual(seasonTasks(['beans'], next)[0].id, seasonTasks(['beans'], current)[0].id)
  assert.equal(seasonDates({ zone: 'south', seasonStart: next.seasonStart }).spring, '2027-09-30')
})

test('a northern plan moved to the following year retains its new anchor when overrides are cleared', () => {
  const dates = seasonDates({ zone: 'cool', spring: '2028-05-08', autumn: '2028-10-15', seasonStart: '2027-05-01' })
  assert.equal(dates.seasonStart, '2028-05-01')
  assert.equal(seasonDates({ zone: 'cool', seasonStart: dates.seasonStart }).spring, '2028-05-01')
})

test('normalizing a saved anchor preserves all completions for that season', () => {
  const plan = { zone: 'cool', seasonStart: '2027-05-08', spring: '', autumn: '' }
  const oldDates = seasonDates(plan)
  const newDates = seasonDates({ ...plan, spring: '2027-05-02' })
  const oldSow = seasonTasks(['kale'], oldDates).find((task) => task.id.endsWith(':kale:sow')).id
  const newSow = seasonTasks(['kale'], newDates).find((task) => task.id.endsWith(':kale:sow')).id
  const completed = {
    [oldSow]: true,
    'cool:2027-05-08:season:beans:sow': true,
    'cool:2026-05-01:season:kale:sow': true,
    'warm:2027-05-08:season:kale:sow': true,
  }

  const result = migrateSeasonCompletions(completed, plan.zone, plan.seasonStart, newDates.seasonStart)
  assert.equal(result[newSow], true)
  assert.equal(result[oldSow], undefined)
  assert.equal(result['cool:2027-05-01:season:beans:sow'], true)
  assert.equal(result['cool:2026-05-01:season:kale:sow'], true)
  assert.equal(result['warm:2027-05-08:season:kale:sow'], true)
})

test('does not migrate completed tasks to a different season', () => {
  const completed = { 'cool:2027-05-08:season:kale:sow': true }
  assert.equal(migrateSeasonCompletions(completed, 'cool', '2027-05-08', '2028-05-01'), completed)
  assert.equal(migrateSeasonCompletions(completed, 'cool', '', '2027-05-01'), completed)
})

test('preserves both tropical rain occurrences when normalizing an anchor', () => {
  const completed = {
    'tropical:2027-03-20:long-rains:kale:sow': true,
    'tropical:2027-03-20:short-rains:kale:sow': true,
  }
  const result = migrateSeasonCompletions(completed, 'tropical', '2027-03-20', '2027-03-15')
  assert.deepEqual(result, {
    'tropical:2027-03-15:long-rains:kale:sow': true,
    'tropical:2027-03-15:short-rains:kale:sow': true,
  })
})

test('escapes all line endings in calendar text properties', () => {
  const task = { id: 'test', date: new Date('2027-05-01T00:00:00Z'), title: 'A\rB\nC\r\nD;\\,' }
  const output = toIcs([task], { location: 'Here\rBEGIN:VALARM\nX\r\nY' }, new Date('2027-01-01T00:00:00Z'))
  const lines = output.split('\r\n')

  assert.ok(lines.includes('LOCATION:Here\\nBEGIN:VALARM\\nX\\nY'))
  assert.ok(lines.includes('SUMMARY:A\\nB\\nC\\nD\\;\\\\\\,'))
  assert.ok(lines.includes('DESCRIPTION:A\\nB\\nC\\nD\\;\\\\\\,'))
  assert.equal(lines.filter((line) => line === 'BEGIN:VALARM').length, 1)
  assert.ok(!lines.some((line) => /[\r\n]/.test(line)))
})
