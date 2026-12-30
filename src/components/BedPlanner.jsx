import { useState } from 'react'
import { crops, cropsById } from '../data/crops.js'
import { useStored } from '../lib/storage.js'

// Plants of one crop that fit its equal share of a bed, on a square grid
function plantsInBed(crop, length, width, sharing) {
  // Allow for floating-point roundoff at exact spacing boundaries.
  const fits = (n) => Math.floor(n + Number.EPSILON * Math.max(1, n) * 4)
  const columns = fits((length * 100) / sharing / crop.spacing)
  const rows = fits((width * 100) / crop.spacing)
  return columns * rows
}

function BedPlanner() {
  const [plot, setPlot] = useStored('beds')
  const [selected, setSelected] = useState(0)
  const [pending, setPending] = useState({})
  const current = Math.min(selected, plot.seasons.length - 1)
  const season = plot.seasons[current]
  const bedCrops = (s, i) => s.beds[i] ?? []

  function setBed(index, ids) {
    setPlot((p) => ({
      ...p,
      seasons: p.seasons.map((s, i) => {
        if (i !== current) return s
        const beds = s.beds.slice()
        beds[index] = ids
        return { ...s, beds }
      }),
    }))
  }

  function addSeason() {
    setPlot((p) => ({ ...p, seasons: [...p.seasons, { name: `Season ${p.seasons.length + 1}`, beds: [] }] }))
    setSelected(plot.seasons.length)
    setPending({})
  }

  const beds = Array.from({ length: plot.count }, (_, i) => {
    const ids = bedCrops(season, i)
    const warnings = ids.flatMap((id) => {
      const { family, name } = cropsById[id]
      const earlier = plot.seasons.slice(Math.max(0, current - 2), current)
        .filter((s) => bedCrops(s, i).some((other) => cropsById[other].family === family))
      return earlier.length ? [`${name}: ${family} family also grew here in ${earlier.map((s) => s.name).join(' and ')}.`] : []
    })
    const plants = ids.map((id) => [id, plantsInBed(cropsById[id], plot.length, plot.width, ids.length)])
    return { ids, warnings, plants }
  })

  const totals = new Map()
  beds.forEach(({ plants }) => plants.forEach(([id, n]) => totals.set(id, (totals.get(id) ?? 0) + n)))

  const sizes = [['count', 'Number of beds', 1, 12, 1], ['length', 'Bed length (m)', 0.3, 30, 0.1], ['width', 'Bed width (m)', 0.3, 5, 0.1]]

  return (
    <section id="beds" className="section">
      <div className="container">
        <h2>Bed Planner</h2>
        <p className="section-intro">Lay out one plot, season by season. You are warned when a crop family returns to a bed used by it in the previous two seasons.</p>
        <div className="form-grid">
          {sizes.map(([key, label, min, max, step]) => (
            <label key={key}>
              {label}
              {/* Saved on leaving the field, so half-typed numbers are not clamped */}
              <input
                key={plot[key]}
                type="number"
                min={min}
                max={max}
                step={step}
                defaultValue={plot[key]}
                onBlur={(e) => {
                  const typed = e.target.value === '' ? plot[key] : Number(e.target.value)
                  const value = Math.min(max, Math.max(min, key === 'count' ? Math.round(typed) : typed))
                  e.target.value = value
                  setPlot({ [key]: value })
                }}
                onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              />
            </label>
          ))}
          <label>
            Season
            <select value={current} onChange={(e) => { setSelected(Number(e.target.value)); setPending({}) }}>
              {plot.seasons.map((s, i) => <option key={i} value={i}>{s.name}</option>)}
            </select>
          </label>
        </div>
        <div className="actions">
          <button type="button" className="btn" onClick={addSeason} disabled={plot.seasons.length >= 20}>Add next season</button>
        </div>
        <div className="bed-grid">
          {beds.map(({ ids, warnings, plants }, i) => (
            <fieldset key={i} className="bed">
              <legend>Bed {i + 1}</legend>
              <label>
                Add a crop to bed {i + 1}
                <select value={ids.includes(pending[i]) ? '' : pending[i] ?? ''} onChange={(e) => setPending((p) => ({ ...p, [i]: e.target.value }))}>
                  <option value="">Choose…</option>
                  {crops.filter((c) => !ids.includes(c.id)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <button
                type="button"
                disabled={!pending[i] || ids.includes(pending[i])}
                onClick={() => {
                  setBed(i, [...ids, pending[i]])
                  setPending((p) => ({ ...p, [i]: '' }))
                }}
              >Add crop to bed {i + 1}</button>
              <ul>
                {plants.map(([id, n]) => (
                  <li key={id}>
                    {cropsById[id].name}: {n > 0 ? `about ${n} plants` : 'does not fit'}{' '}
                    <button type="button" aria-label={`Remove ${cropsById[id].name} from bed ${i + 1}`} onClick={() => setBed(i, ids.filter((c) => c !== id))}>✕</button>
                  </li>
                ))}
              </ul>
              {warnings.map((w) => <p key={w} className="warning">⚠ {w}</p>)}
            </fieldset>
          ))}
        </div>
        <div className="tool">
          <h3>Seed and plant shopping list: {season.name}</h3>
          {totals.size === 0 ? <p>Add crops to your beds to see how much to buy.</p> : (
            <ul>
              {[...totals].map(([id, n]) => (
                <li key={id}>
                  {cropsById[id].name}: {n} plants — {['potato', 'garlic', 'sweetpotato'].includes(id)
                    ? `buy about ${Math.ceil(n * 1.1)} tubers, cloves or slips`
                    : `buy about ${Math.ceil(n * 1.5)} seeds`}
                </li>
              ))}
            </ul>
          )}
          <p className="hint">Allows 50% extra seed (10% for tubers, cloves and slips) for failures. Adjust for your germination rate.</p>
        </div>
      </div>
    </section>
  )
}

export default BedPlanner
