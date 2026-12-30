import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { cropsById } from '../data/crops.js'

// Everything stays in this browser. Each key has a cleaner, so that damaged or
// hand-edited data (stored or imported) can never crash the page.
const PREFIX = 'open-farming:'
export const MAX_JOURNAL_ENTRIES = 2000

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const text = (v, max = 200) => (typeof v === 'string' ? v.slice(0, max) : '')
const num = (v, min, max, fallback) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback)
const list = (v, max) => (Array.isArray(v) ? v.slice(0, max) : [])
const cropIds = (v) => [...new Set(list(v, 100).filter((id) => typeof id === 'string' && Object.hasOwn(cropsById, id)))]
const date = (v) => {
  if (typeof v !== 'string' || v.length !== 10 || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return ''
  const [year, month, day] = v.split('-').map(Number)
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
  const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth[month - 1] ? v : ''
}

const cleaners = {
  plan: (v) => ({
    zone: text(v?.zone, 20),
    location: text(v?.location, 80),
    spring: date(v?.spring),
    autumn: date(v?.autumn),
    seasonStart: date(v?.seasonStart),
    crops: cropIds(v?.crops),
    reminders: v?.reminders !== false,
  }),
  done: (v) => Object.fromEntries(
    Object.entries(isObject(v) ? v : {}).filter(([, done]) => done === true).slice(-2000),
  ),
  beds: (v) => {
    const count = Math.round(num(v?.count, 1, 12, 4))
    const seasons = list(v?.seasons, 20).map((season, i) => ({
      name: text(season?.name, 40) || `Season ${i + 1}`,
      beds: list(season?.beds, 12).map(cropIds),
    }))
    return {
      count,
      length: num(v?.length, 0.3, 30, 2),
      width: num(v?.width, 0.3, 5, 1),
      seasons: seasons.length ? seasons : [{ name: 'Season 1', beds: [] }],
    }
  },
  journal: (v) => {
    const entries = list(v, MAX_JOURNAL_ENTRIES).filter(isObject)
    const used = new Set(
      entries.map((entry) => text(entry.id, 60)).filter((id, i, ids) => id && ids.indexOf(id) === i),
    )
    const unique = new Set()
    return entries.map((entry, i) => {
      let id = text(entry.id, 60)
      if (!id || used.has(id) && unique.has(id)) id = ''
      if (!id) {
        let n = i
        do {
          id = `entry-${n}`
          n += MAX_JOURNAL_ENTRIES
        } while (used.has(id) || unique.has(id))
      }
      unique.add(id)
      return {
        id,
        date: date(entry.date),
        crop: text(entry.crop, 80),
        type: text(entry.type, 30),
        note: text(entry.note, 1000),
      }
    })
  },
  budget: (v) => ({
    scale: v?.scale === 'smallholding' ? 'smallholding' : 'allotment',
    rows: Object.fromEntries(Object.entries(isObject(v?.rows) ? v.rows : {}).slice(0, 50).map(([id, row]) => [
      id,
      { qty: num(row?.qty, 0, 1e6, null), price: num(row?.price, 0, 1e9, null) },
    ])),
  }),
}

// Used when the browser blocks localStorage (for example in some private modes)
const memory = new Map()
const listeners = new Set()
const unavailableKeys = new Set()

function read(key) {
  if (memory.has(key)) return memory.get(key)
  try {
    return window.localStorage.getItem(PREFIX + key)
  } catch {
    return null
  }
}

function checkStorage(key) {
  if (memory.has(key)) return
  const wasUnavailable = unavailableKeys.has(key)
  try {
    window.localStorage.getItem(PREFIX + key)
    unavailableKeys.delete(key)
  } catch {
    unavailableKeys.add(key)
  }
  if (wasUnavailable !== unavailableKeys.has(key)) {
    listeners.forEach((listener) => listener())
  }
}

function write(key, value) {
  const raw = JSON.stringify(value)
  try {
    window.localStorage.setItem(PREFIX + key, raw)
    memory.delete(key)
    unavailableKeys.delete(key)
  } catch {
    unavailableKeys.add(key)
    memory.set(key, raw)
  }
  listeners.forEach((listener) => listener())
}

function parse(key, raw) {
  try {
    return cleaners[key](JSON.parse(raw) ?? undefined)
  } catch {
    return cleaners[key](undefined)
  }
}

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key) {
  const raw = useSyncExternalStore(subscribe, () => read(key))
  const value = useMemo(() => parse(key, raw), [key, raw])
  useEffect(() => checkStorage(key), [key])
  const update = (change) => {
    const current = parse(key, read(key))
    let next = typeof change === 'function' ? change(current) : { ...current, ...change }
    if (key === 'done' && isObject(next)) {
      const newlyChecked = Object.entries(next)
        .filter(([id, checked]) => checked === true && current[id] !== true)
        .map(([id]) => id)
      if (newlyChecked.length > 0) {
        const reordered = Object.entries(next).filter(([id, checked]) => checked === true && !newlyChecked.includes(id))
        for (const id of newlyChecked) reordered.push([id, true])
        next = Object.fromEntries(reordered)
      }
    }
    write(key, cleaners[key](next))
  }
  return [value, update]
}

export function useStorageUnavailable() {
  return useSyncExternalStore(subscribe, () => unavailableKeys.size > 0 || memory.size > 0)
}

export function exportData() {
  const data = Object.fromEntries(
    Object.keys(cleaners).filter((key) => read(key) !== null).map((key) => [key, parse(key, read(key))]),
  )
  return JSON.stringify({ app: 'open-farming', version: 1, data }, null, 2)
}

// Returns the number of sections restored; throws if the file is not a backup
export function importData(json) {
  if (typeof json !== 'string') throw new Error('Backup must be text')
  const backup = JSON.parse(json)
  if (backup?.app !== 'open-farming' || backup.version !== 1 || !isObject(backup.data)) {
    throw new Error('Not an Open-Farming backup')
  }
  const keys = Object.keys(cleaners).filter((key) => Object.hasOwn(backup.data, key))
  keys.forEach((key) => write(key, cleaners[key](backup.data[key])))
  return keys.length
}
