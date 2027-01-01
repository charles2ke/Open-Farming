import { useEffect, useMemo, useState } from 'react'
import FurtherReading from './FurtherReading.jsx'
import { crops, cropsById } from '../data/crops.js'
import { cropSchedule, formatDate, migrateSeasonCompletions, migrateTaskCompletions, seasonDates, seasonTasks, toIcs, zones } from '../lib/calendar.js'
import { download, printSection } from '../lib/files.js'
import { useStored } from '../lib/storage.js'

const tools = [
  ['#calendar', 'Planting calendar'],
  ['#checklist', 'Season checklist'],
  ['#catalogue', 'Crop catalogue'],
  ['#beds', 'Bed planner and seed list'],
  ['#soil', 'Soil and compost'],
  ['#pests', 'Pest and disease lookup'],
  ['#certification', 'Certification and records'],
  ['#budget', 'Budget estimator'],
  ['#journal', 'Journal and backup'],
]

const monthName = (d) => d.toLocaleDateString('en-GB', { month: 'short', year: '2-digit', timeZone: 'UTC' })
const monthIndex = (d) => d.getUTCFullYear() * 12 + d.getUTCMonth()

function CalendarTable({ rows }) {
  const all = rows.flatMap(({ schedule }) => schedule)
  const first = Math.min(...all.map((s) => monthIndex(s.sow)))
  const last = Math.max(...all.map((s) => monthIndex(s.harvestEnd)))
  const months = Array.from({ length: last - first + 1 }, (_, i) => first + i)

  function marks(schedule, month) {
    const found = []
    if (schedule.some((s) => monthIndex(s.sow) === month)) found.push('Sow')
    if (schedule.some((s) => s.plant && monthIndex(s.plant) === month)) found.push('Plant')
    if (schedule.some((s) => monthIndex(s.harvestStart) <= month && month <= monthIndex(s.harvestEnd))) found.push('Harvest')
    return found
  }

  return (
    <div className="table-wrapper" tabIndex="0" role="region" aria-label="Planting calendar by month">
      <table className="crop-table calendar-table">
        <thead>
          <tr>
            <th scope="col">Crop</th>
            {months.map((m) => <th scope="col" key={m}>{monthName(new Date(Date.UTC(Math.floor(m / 12), m % 12)))}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ crop, schedule }) => (
            <tr key={crop.id}>
              <th scope="row">{crop.name}</th>
              {months.map((m) => (
                <td key={m}>
                  {marks(schedule, m).map((mark) => <span key={mark} className={`mark mark-${mark.toLowerCase()}`}>{mark}</span>)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Planner() {
  const [plan, setPlan] = useStored('plan')
  const [done, setDone] = useStored('done')
  const [pendingCrop, setPendingCrop] = useState('')
  const dates = useMemo(
    () => seasonDates({
      zone: plan.zone,
      spring: plan.spring,
      autumn: plan.autumn,
      seasonStart: plan.seasonStart,
    }),
    [plan.zone, plan.spring, plan.autumn, plan.seasonStart],
  )
  useEffect(() => {
    if (!dates?.valid || plan.seasonStart === dates.seasonStart) return
    if (migrateSeasonCompletions(done, plan.zone, plan.seasonStart, dates.seasonStart) !== done) {
      setDone((current) => migrateSeasonCompletions(current, plan.zone, plan.seasonStart, dates.seasonStart))
    }
    setPlan({ seasonStart: dates.seasonStart })
  }, [plan.zone, plan.seasonStart, dates?.seasonStart, dates?.valid, done, setDone, setPlan])
  const ready = dates?.valid && plan.crops.length > 0
  const rows = ready
    ? plan.crops.map((id) => ({ crop: cropsById[id], schedule: cropSchedule(cropsById[id], dates) }))
    : []
  const tasks = useMemo(
    () => ready ? seasonTasks(plan.crops, dates) : [],
    [ready, plan.crops, dates],
  )
  useEffect(() => {
    if (!tasks.some(({ id, legacyId, legacyAliases = [] }) => [legacyId, ...legacyAliases]
      .some((key) => key !== id && done[key] === true))) return
    setDone((current) => migrateTaskCompletions(tasks, current))
  }, [tasks, done, setDone])
  const byMonth = tasks.reduce((map, t) => map.set(monthName(t.date), [...(map.get(monthName(t.date)) ?? []), t]), new Map())
  const label = [plan.location, dates?.zone.label].filter(Boolean).join(' · ')
  const tooShort = rows.filter(({ schedule }) => schedule.some((s) => s.tooShort))

  return (
    <section id="planner" className="section">
      <div className="container">
        <h2>Beginner&rsquo;s Planner</h2>
        <p className="section-intro">Turn the guide into a plan for your own plot. No account needed: what you enter stays in this browser, and you can <a href="#journal">export a backup</a>.</p>
        <ul className="tool-links">
          {tools.map(([href, name]) => <li key={href}><a href={href}>{name}</a></li>)}
        </ul>

        <div id="calendar" className="tool">
          <h3>Planting calendar</h3>
          <div className="form-grid">
            <label>
              Climate zone
              {/* Changing zone drops the dates typed for the previous one */}
              <select
                value={plan.zone}
                onChange={(e) => {
                  const zone = e.target.value
                  const selected = seasonDates({ zone })
                  setPlan({ zone, spring: '', autumn: '', seasonStart: selected?.spring ?? '' })
                }}
              >
                <option value="">Choose a zone…</option>
                {zones.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
              </select>
            </label>
            <label>
              Your location (optional label)
              <input type="text" maxLength="80" value={plan.location} onChange={(e) => setPlan({ location: e.target.value })} />
            </label>
            {dates && (
              <>
                <label>
                  {dates.zone.rains ? 'Long rains start' : 'Last spring frost'}
                  <input type="date" value={dates.spring} onChange={(e) => setPlan({ spring: e.target.value })} />
                </label>
                <label>
                  {dates.zone.rains ? 'Short rains start' : 'First autumn frost'}
                  <input type="date" value={dates.autumn} onChange={(e) => setPlan({ autumn: e.target.value })} />
                </label>
                <button
                  type="button"
                  disabled={!dates.valid}
                  onClick={() => {
                    const nextYear = Number(dates.seasonStart.slice(0, 4)) + 1
                    setPlan({
                      seasonStart: `${nextYear}-${dates.zone.spring}`,
                      spring: '',
                      autumn: '',
                    })
                  }}
                >Start next season (reset entered dates)</button>
              </>
            )}
            <label>
              Add a crop
              <select value={plan.crops.includes(pendingCrop) ? '' : pendingCrop} onChange={(e) => setPendingCrop(e.target.value)}>
                <option value="">Choose a crop…</option>
                {crops.filter((c) => !plan.crops.includes(c.id)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <button
              type="button"
              disabled={!pendingCrop || plan.crops.includes(pendingCrop)}
              onClick={() => {
                setPlan((p) => ({ ...p, crops: [...p.crops, pendingCrop] }))
                setPendingCrop('')
              }}
            >Add crop to plan</button>
          </div>
          {dates && (
            <p className="hint">
              {plan.spring || plan.autumn ? 'Using the dates you entered.' : 'These dates are rough zone averages, not a forecast.'}{' '}
              Replace them with local ones from a neighbour, extension officer or weather service.
            </p>
          )}
          {plan.crops.length > 0 && (
            <ul className="chips" aria-label="Crops in your plan">
              {plan.crops.map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => setPlan({ crops: plan.crops.filter((c) => c !== id) })} aria-label={`Remove ${cropsById[id].name}`}>
                    {cropsById[id].name} ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
          {dates && !dates.valid && <p className="warning" role="alert">The second date must be within a year after the first.</p>}
          {!ready && dates?.valid !== false && <p>Choose a climate zone and at least one crop to see your calendar.</p>}
          {ready && (
            <div id="calendar-print">
              <h4>Sow, plant and harvest months{label && ` — ${label}`}</h4>
              <CalendarTable rows={rows} />
              {tooShort.length > 0 && (
                <p className="warning">May not ripen before your first frost: {tooShort.map(({ crop }) => crop.name).join(', ')}.</p>
              )}
              <div className="actions no-print">
                <button type="button" className="btn" onClick={() => printSection('calendar-print')}>Print calendar</button>
                <button type="button" className="btn" onClick={() => download('open-farming.ics', toIcs(tasks, plan), 'text/calendar')}>Download .ics</button>
                <label className="inline">
                  <input type="checkbox" checked={plan.reminders} onChange={(e) => setPlan({ reminders: e.target.checked })} />
                  Include reminders the day before
                </label>
              </div>
            </div>
          )}
        </div>

        <div id="checklist" className="tool">
          <h3>Season checklist</h3>
          {!ready && <p>Your month-by-month checklist appears once the <a href="#calendar">calendar</a> has a zone and crops.</p>}
          {ready && (
            <div id="checklist-print">
              {[...byMonth].map(([month, items]) => (
                <fieldset key={month} className="checklist">
                  <legend>{month}</legend>
                  {items.map((task) => (
                    <label key={task.id} className="inline">
                      <input
                        type="checkbox"
                        checked={done[task.id] === true}
                        onChange={(e) => setDone((current) => ({ ...current, [task.id]: e.target.checked }))}
                      />
                                      {formatDate(task.date)}: {task.title}
                    </label>
                  ))}
                </fieldset>
              ))}
              <button type="button" className="btn no-print" onClick={() => printSection('checklist-print')}>Print checklist</button>
            </div>
          )}
        </div>

        <FurtherReading
          links={[
            ['Virginia Cooperative Extension 426-331: planting guide', 'https://www.pubs.ext.vt.edu/426/426-331/426-331.html'],
            ['US climate normals (NOAA)', 'https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals'],
            ['Kenya Meteorological Department', 'https://meteo.go.ke/'],
          ]}
          note="Calendar timings are approximate rules of thumb, not copied from any one source. Altitude, microclimate and variety can shift them by weeks."
        />
      </div>
    </section>
  )
}

export default Planner
