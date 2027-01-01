import assert from 'node:assert/strict'
import test from 'node:test'
import { seasonDates, seasonTasks, toIcs } from './calendar.js'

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
