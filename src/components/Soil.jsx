import { useState } from 'react'
import FurtherReading from './FurtherReading.jsx'

// Ground limestone in tons per acre from UC ANR "Changing pH in Soil", Table 1:
// rates for the 7-inch soil layer, from pH 4.5 to 5.5 and 5.5 to 6.5.
// 1 ton/acre is about 0.224 kg/m².
const textures = {
  sand: { label: 'Sand or loamy sand (gritty, will not hold a ribbon)', lime: [0.5, 0.6] },
  sandyLoam: { label: 'Sandy loam (gritty, holds together weakly)', lime: [0.8, 1.3] },
  loam: { label: 'Loam (smooth and slightly gritty, short ribbon)', lime: [1.2, 1.7] },
  clayLoam: { label: 'Clay loam (sticky, long ribbon)', lime: [1.9, 2.3] },
  clay: { label: 'Clay (seek laboratory advice)' },
}
const KG_PER_M2 = 0.224

function advice(ph, texture, area) {
  if (!(ph >= 3 && ph <= 10)) return 'Enter a pH between 3 and 10.'
  if (ph < 6 && texture === 'clay') return 'Acidic. The cited UC ANR table does not give a rate for clay. Get a laboratory or local extension recommendation before applying lime.'
  if (ph === 4.5 || ph === 5.5) {
    const column = ph === 4.5 ? 0 : 1
    const target = ph + 1
    const rate = textures[texture].lime[column] * KG_PER_M2
    return `Acidic. The UC ANR table lists about ${(rate * area).toFixed(1)} kg of ground limestone over ${area} m² (${rate.toFixed(2)} kg/m²) to raise a 7-inch soil layer from pH ${ph} to about ${target}. Dig it in, wait several months and test again before adding more.`
  }
  if (ph < 6) return 'Acidic. The cited UC ANR table only gives example rates for starting pH 4.5 and 5.5. Get a laboratory or local extension recommendation for this pH before applying lime.'
  if (ph <= 7) return 'In the range most vegetables like. No lime needed: keep adding compost.'
  if (ph <= 7.5) return 'Slightly alkaline. Do not add lime or wood ash. Add compost and watch for yellowing leaves.'
  return 'Alkaline. Do not add lime or wood ash. Get a laboratory test and local advice before using elemental sulfur.'
}

function NumberField({ label, value, onChange, ...props }) {
  return (
    <label>
      {label}
      <input type="number" value={value} onChange={(e) => onChange(e.target.value)} {...props} />
    </label>
  )
}

function Soil() {
  const [ph, setPh] = useState('6.5')
  const [texture, setTexture] = useState('loam')
  const [area, setArea] = useState('10')
  const [depth, setDepth] = useState('3')
  const squareMetres = Math.max(0, Number(area) || 0)
  const compost = Math.round(squareMetres * Math.max(0, Number(depth) || 0) * 10)

  return (
    <section id="soil" className="section section-alt">
      <div className="container">
        <h2>Soil Basics: Test and Amend</h2>
        <ol className="steps">
          <li>
            <h3>Sample</h3>
            <p>Take soil from 5–10 spots, about 15 cm deep, with a clean tool. Mix, remove stones and roots, and let it dry.</p>
          </li>
          <li>
            <h3>Test pH</h3>
            <p>Use a laboratory or extension service if you can; a home kit or strips give a rough reading. For a home soil-water slurry, use distilled water rather than tap water, and follow the kit&rsquo;s instructions for the ratio and method.</p>
          </li>
          <li>
            <h3>Test texture</h3>
            <p>Moisten a small ball and squeeze it between thumb and finger into a ribbon. The longer and stickier the ribbon, the more clay.</p>
          </li>
          <li>
            <h3>Amend and re-test</h3>
            <p>Change one thing at a time, add compost each season and test again every few years, or some months after liming.</p>
          </li>
        </ol>
        <div className="form-grid">
          <NumberField label="Measured pH" value={ph} onChange={setPh} min="3" max="10" step="0.1" />
          <label>
            Texture
            <select value={texture} onChange={(e) => setTexture(e.target.value)}>
              {Object.entries(textures).map(([id, t]) => <option key={id} value={id}>{t.label}</option>)}
            </select>
          </label>
          <NumberField label="Bed area (m²)" value={area} onChange={setArea} min="0" step="0.5" />
        </div>
        <p className="result" role="status">{advice(Number(ph), texture, squareMetres)}</p>

        <h3 id="compost-calculator">Compost calculator</h3>
        <div className="form-grid">
          <NumberField label="Compost layer to spread (cm)" value={depth} onChange={setDepth} min="0" max="10" step="0.5" />
        </div>
        <p className="result">
          For {squareMetres} m² you need about <strong>{compost} litres</strong> of finished compost.
          Material shrinks as it rots: assuming it halves, start with about {compost * 2} litres,
          made of roughly {Math.round(compost * 2 * 0.3)} litres of greens (food scraps, fresh cuttings) and {Math.round(compost * 2 * 0.7)} litres
          of browns (dry leaves, straw). A bin of at least {Math.max(200, compost * 2)} litres would hold one batch.
        </p>
        <p className="hint">EPA advises at least two to three times as much browns as greens by volume. The shrinkage and minimum bin size are planning assumptions.</p>
        <FurtherReading
          links={[
            ['UC ANR: Changing pH in Soil', 'https://ucanr.edu/sites/default/files/2010-07/27200.pdf'],
            ['UMass Extension: Soil pH Test', 'https://www.umass.edu/agriculture-food-environment/crops-dairy-livestock-equine/fact-sheets/soil-ph-test'],
            ['US EPA: Composting at Home', 'https://www.epa.gov/recycle/composting-home'],
          ]}
          note="Lime products and soil types vary. A local laboratory recommendation overrides these limited estimates. Check which amendments your organic standard permits."
        />
      </div>
    </section>
  )
}

export default Soil
