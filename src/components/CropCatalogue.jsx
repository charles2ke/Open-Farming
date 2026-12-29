import { useState } from 'react'
import FurtherReading from './FurtherReading.jsx'
import { crops } from '../data/crops.js'
import { useStored } from '../lib/storage.js'

function CropCatalogue() {
  const [query, setQuery] = useState('')
  const [plan, setPlan] = useStored('plan')
  const needle = query.trim().toLowerCase()
  const found = crops.filter((c) => `${c.name} ${c.family} ${c.problems} ${c.sun} ${c.water} water`.toLowerCase().includes(needle))

  return (
    <section id="catalogue" className="section section-alt">
      <div className="container">
        <h2>Crop Catalogue</h2>
        <p className="section-intro">{crops.length} beginner crops. Add one to build your <a href="#calendar">calendar</a> and <a href="#checklist">checklist</a>.</p>
        <label className="search">
          Search by crop, family or problem
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <p role="status">{found.length} of {crops.length} crops shown</p>
        <div className="table-wrapper scroll-tall" tabIndex="0" role="region" aria-label="Crop catalogue">
          <table className="crop-table">
            <thead>
              <tr>
                {['Crop', 'Family', 'Spacing (cm)', 'Days to harvest', 'Sun', 'Water', 'Common problems', 'My plan'].map((h) => <th scope="col" key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {found.map((c) => {
                const added = plan.crops.includes(c.id)
                return (
                  <tr key={c.id}>
                    <th scope="row">{c.name}</th>
                    <td>{c.family}</td>
                    <td>{c.spacing}</td>
                    <td>{c.days[0]}–{c.days[1]}{c.transplant !== null && ' after transplanting'}</td>
                    <td>{c.sun}</td>
                    <td>{c.water}</td>
                    <td>{c.problems}</td>
                    <td>
                      <button
                        type="button"
                        aria-label={`${added ? 'Remove' : 'Add'} ${c.name}`}
                        onClick={() => setPlan({ crops: added ? plan.crops.filter((id) => id !== c.id) : [...plan.crops, c.id] })}
                      >
                        {added ? 'Remove' : 'Add'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <FurtherReading
          links={[['Virginia Cooperative Extension 426-331: spacing and planting', 'https://www.pubs.ext.vt.edu/426/426-331/426-331.html']]}
          note="Figures are approximate general values for comparison, not verified row by row against the source. Your seed packet and local variety take priority."
        />
      </div>
    </section>
  )
}

export default CropCatalogue
