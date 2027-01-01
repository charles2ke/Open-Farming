import { cropsById } from '../data/crops.js'

// Frost and rain dates are rough averages to start from; readers should override them.
export const zones = [
  { id: 'cold', label: 'Cold continental (e.g. Canadian prairies, northern US, eastern Europe)', spring: '05-20', autumn: '09-20' },
  { id: 'cool', label: 'Cool temperate (e.g. UK, north-western Europe)', spring: '05-01', autumn: '10-15' },
  { id: 'warm', label: 'Warm temperate (e.g. southern US, Mediterranean)', spring: '03-15', autumn: '11-15' },
  { id: 'south', label: 'Southern Hemisphere temperate (e.g. south-eastern Australia, New Zealand)', spring: '09-30', autumn: '05-01' },
  { id: 'tropical', label: 'Frost-free with two rainy seasons (e.g. much of Kenya)', spring: '03-15', autumn: '10-15', rains: true },
]

const DAY = 86400000
const toDate = (iso) => new Date(`${iso}T00:00:00Z`)
export const toIso = (d) => d.toISOString().slice(0, 10)
const addDays = (d, days) => new Date(d.getTime() + days * DAY)
const isIsoDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return false
  const date = toDate(value)
  return Number.isFinite(date.getTime()) && toIso(date) === value
}

export const formatDate = (d) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

const datesForYear = (zone, year) => {
  const spring = `${year}-${zone.spring}`
  const autumnYear = zone.autumn < zone.spring ? year + 1 : year
  return { spring, autumn: `${autumnYear}-${zone.autumn}` }
}

const springYear = (zone, spring) => {
  const year = Number(spring.slice(0, 4))
  const candidates = [year - 1, year, year + 1].filter((candidate) =>
    isIsoDate(datesForYear(zone, candidate).spring))
  if (!candidates.length) return year
  return candidates.reduce((closest, candidate) =>
    Math.abs(toDate(spring) - toDate(datesForYear(zone, candidate).spring))
      < Math.abs(toDate(spring) - toDate(datesForYear(zone, closest).spring)) ? candidate : closest)
}

// Keep the active season until it ends, then move to the next one.
function currentSeason(zone, today) {
  const year = today.getFullYear()
  const todayIso = toIso(new Date(Date.UTC(year, today.getMonth(), today.getDate())))
  const candidates = [year - 1, year, year + 1].map((candidateYear) => datesForYear(zone, candidateYear))
  return candidates.find(({ spring, autumn }) => {
    if (spring > todayIso) return false
    if (zone.rains) {
      // The tropical cycle includes both rains and remains current through the
      // short-rain harvest period, until the next long-rain cycle begins.
      const nextSpring = `${Number(spring.slice(0, 4)) + 1}-${zone.spring}`
      return todayIso < nextSpring
    }
    return todayIso <= autumn
  })
    ?? candidates.find(({ spring }) => spring > todayIso)
}

// Explicit dates override their respective defaults; when only autumn is set,
// infer the spring date in the same seasonal cycle.
export function seasonDates(plan, today = new Date()) {
  const zone = zones.find((z) => z.id === plan.zone)
  if (!zone) return null
  let defaults
  if (plan.spring && isIsoDate(plan.spring)) {
    defaults = datesForYear(zone, springYear(zone, plan.spring))
  } else if (plan.autumn && isIsoDate(plan.autumn)) {
    const autumnYear = Number(plan.autumn.slice(0, 4))
    const springYear = plan.autumn.slice(5) < zone.spring ? autumnYear - 1 : autumnYear
    defaults = datesForYear(zone, springYear)
  } else if (plan.seasonStart && isIsoDate(plan.seasonStart)) {
    defaults = datesForYear(zone, Number(plan.seasonStart.slice(0, 4)))
  } else {
    defaults = currentSeason(zone, today)
  }
  const spring = plan.spring || defaults.spring
  const autumnSameYear = `${spring.slice(0, 4)}-${zone.autumn}`
  const autumn = plan.autumn || (plan.spring
    ? (autumnSameYear > spring ? autumnSameYear : `${Number(spring.slice(0, 4)) + 1}-${zone.autumn}`)
    : defaults.autumn)
  const valid = isIsoDate(spring) && isIsoDate(autumn)
    && autumn > spring && toDate(autumn) - toDate(spring) <= 366 * DAY
  const seasonStart = isIsoDate(spring) && (isIsoDate(plan.spring) || isIsoDate(plan.autumn))
    ? datesForYear(zone, springYear(zone, spring)).spring
    : isIsoDate(plan.seasonStart) ? plan.seasonStart : spring
  return { zone, spring, autumn, seasonStart, valid }
}

export function cropSchedule(crop, dates) {
  const anchors = dates.zone.rains
    ? [['Long rains', toDate(dates.spring)], ['Short rains', toDate(dates.autumn)]]
    : [['', toDate(crop.autumn ? dates.autumn : dates.spring)]]

  return anchors.map(([season, anchor]) => {
    let sow
    let plant = null
    if (dates.zone.rains) {
      // Sow or transplant as the rains start; nursery crops are sown ahead of them
      if (crop.transplant === null) sow = anchor
      else {
        plant = anchor
        sow = addDays(anchor, -(crop.transplant - crop.sow) * 7)
      }
    } else {
      sow = addDays(anchor, crop.sow * 7)
      if (crop.transplant !== null) plant = addDays(anchor, crop.transplant * 7)
    }
    const harvestStart = addDays(plant ?? sow, crop.days[0])
    const harvestEnd = addDays(plant ?? sow, crop.days[1])
    const tooShort = !dates.zone.rains && !crop.hardy && harvestStart > toDate(dates.autumn)
    return { season, sow, plant, harvestStart, harvestEnd, tooShort }
  })
}

// Dated to-do items for the chosen crops, oldest first
export function seasonTasks(cropIds, dates) {
  const tasks = []
  const seasonAnchor = dates.seasonStart || dates.spring
  const add = (date, id, title, occurrence, legacyAliases = []) => tasks.push({
    date,
    id: `${dates.zone.id}:${seasonAnchor}:${occurrence}:${id}`,
    legacyId: `${toIso(date)}:${id}`,
    legacyAliases,
    title,
  })
  const starts = dates.zone.rains
    ? [toDate(dates.spring), toDate(dates.autumn)]
    : [toDate(dates.spring)]
  const occurrences = dates.zone.rains ? ['long-rains', 'short-rains'] : ['season']
  const earliestCropEvents = starts.map(() => null)

  cropIds.forEach((cropId) => {
    const crop = cropsById[cropId]
    cropSchedule(crop, dates).forEach(({ sow, plant }, index) => {
      const event = plant ?? sow
      if (!earliestCropEvents[index] || event < earliestCropEvents[index]) {
        earliestCropEvents[index] = event
      }
    })
  })

  starts.forEach((start, index) => {
    const occurrence = occurrences[index]
    const usualCompostDate = addDays(start, -14)
    const compostDate = earliestCropEvents[index]
      ? new Date(Math.min(usualCompostDate.getTime(), addDays(earliestCropEvents[index], -14).getTime()))
      : usualCompostDate
    const usualSoilDate = addDays(start, -56)
    const soilDate = new Date(Math.min(usualSoilDate.getTime(), addDays(compostDate, -14).getTime()))
    add(soilDate, 'soil', 'Test your soil', occurrence, [`${toIso(usualSoilDate)}:soil`])
    add(compostDate, 'compost', 'Add compost to the beds', occurrence)
    add(addDays(start, 21), 'mulch', 'Mulch beds and check for weeds and pests', occurrence)
  })
  cropIds.forEach((cropId) => {
    const crop = cropsById[cropId]
    cropSchedule(crop, dates).forEach(({ sow, plant, harvestStart }, index) => {
      const occurrence = occurrences[index]
      add(sow, `${cropId}:sow`, `Sow ${crop.name}${plant ? ' in a nursery or indoors' : ''}`, occurrence)
      if (plant) add(plant, `${cropId}:plant`, `Transplant ${crop.name}`, occurrence)
      add(harvestStart, `${cropId}:harvest`, `Start harvesting ${crop.name}`, occurrence)
    })
  })
  return tasks.sort((a, b) => a.date - b.date || a.title.localeCompare(b.title))
}

export function migrateTaskCompletions(tasks, completed) {
  let migrated = completed
  tasks.forEach(({ id, legacyId, legacyAliases = [] }) => {
    const legacyKeys = [legacyId, ...legacyAliases]
    legacyKeys.forEach((legacyKey) => {
      if (!legacyKey || legacyKey === id || completed[legacyKey] !== true) return
      if (migrated === completed) migrated = { ...completed }
      migrated[id] = true
      delete migrated[legacyKey]
    })
  })
  return migrated
}

export function migrateSeasonCompletions(completed, zoneId, previous, next) {
  const zone = zones.find((item) => item.id === zoneId)
  if (!zone || !isIsoDate(previous) || !isIsoDate(next) || previous === next
    || springYear(zone, previous) !== springYear(zone, next)) return completed

  const oldPrefix = `${zoneId}:${previous}:`
  const newPrefix = `${zoneId}:${next}:`
  let migrated = completed
  Object.entries(completed).forEach(([id, checked]) => {
    if (checked !== true || !id.startsWith(oldPrefix)) return
    if (migrated === completed) migrated = { ...completed }
    delete migrated[id]
    migrated[newPrefix + id.slice(oldPrefix.length)] = true
  })
  return migrated
}

const icsText = (s) => s.replace(/[\\;,]/g, '\\$&').replace(/\r\n|\r|\n/g, '\\n')

// iCalendar lines are limited to 75 bytes; continuation lines start with a space
function fold(line) {
  const encoder = new TextEncoder()
  let out = ''
  let size = 0
  for (const char of line) {
    const bytes = encoder.encode(char).length
    if (size + bytes > 75) {
      out += '\r\n '
      size = 1
    }
    out += char
    size += bytes
  }
  return out
}

export function toIcs(tasks, { location = '', reminders = true } = {}, now = new Date()) {
  const day = (d) => toIso(d).replaceAll('-', '')
  const stamp = `${now.toISOString().slice(0, 19).replaceAll(/[-:]/g, '')}Z`
  const events = tasks.flatMap((task) => [
    'BEGIN:VEVENT',
    `UID:${task.id}@open-farming`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${day(task.date)}`,
    `DTEND;VALUE=DATE:${day(addDays(task.date, 1))}`,
    `SUMMARY:${icsText(task.title)}`,
    ...(location ? [`LOCATION:${icsText(location)}`] : []),
    ...(reminders
      ? ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsText(task.title)}`, 'TRIGGER:-P1D', 'END:VALARM']
      : []),
    'END:VEVENT',
  ])
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Open-Farming//Planner//EN', ...events, 'END:VCALENDAR']
    .map(fold).join('\r\n') + '\r\n'
}
