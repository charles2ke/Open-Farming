import { useState } from 'react'
import FurtherReading from './FurtherReading.jsx'

const problems = [
  ['Clusters of small soft insects, curled leaves', 'Aphids', 'Squash or wash off with water, pinch out infested tips, let ladybirds and hoverflies work.', 'A few colonies on a healthy plant can be left as food for predators.'],
  ['Ragged holes in leaves, droppings', 'Caterpillars', 'Check leaf undersides, pick off eggs and larvae, cover young plants with fine netting.', 'Some holes in outer leaves do not spoil the harvest.'],
  ['Holes and slime trails, seedlings vanish', 'Slugs and snails', 'Hand-pick at dusk, remove hiding places, water in the morning, protect seedlings with collars.', 'Re-sow if most seedlings are gone.'],
  ['Many tiny round holes', 'Flea beetles', 'Cover with fine mesh from sowing and keep soil moist.', 'Established plants usually outgrow light damage.'],
  ['White powdery coating on leaves', 'Powdery mildew', 'Water the soil not the leaves, space plants for airflow, remove the worst leaves.', 'Late in the season, keep harvesting and remove the plant when it stops cropping.'],
  ['Dark spreading patches on leaves and fruit, fast collapse', 'Blight', 'Remove affected plants promptly, do not compost them, rotate crops and choose resistant varieties.', 'Accept the loss: it rarely recovers, and removing it protects neighbours.'],
  ['Sunken dark patch at the base of tomatoes or peppers', 'Blossom end rot', 'Water evenly and mulch.', 'Discard damaged fruit; later fruit is often fine.'],
  ['Yellow stippling, fine webbing', 'Spider mites', 'Spray leaf undersides with water and reduce drought stress.', 'Pull a badly webbed plant before mites spread.'],
  ['Tiny white insects fly up when touched', 'Whitefly', 'Hang yellow sticky traps, remove the worst leaves, encourage beneficial insects.', 'Low numbers outdoors rarely matter.'],
  ['Winding pale trails inside leaves', 'Leaf miners', 'Pick off mined leaves and cover crops with mesh.', 'Eat around minor damage.'],
  ['Holes in maize stems or whorls', 'Stem borers or fall armyworm', 'Scout twice a week, crush egg masses and larvae, remove crop remains after harvest.', 'Report heavy outbreaks to your extension officer.'],
  ['Wilting although the soil is moist', 'Root disease or root pests', 'Dig up one plant and inspect the roots; rotate and improve drainage.', 'Remove plants with rotted roots.'],
]

function Pests() {
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = problems.filter((p) => words.every((w) => `${p[0]} ${p[1]}`.toLowerCase().includes(w)))

  return (
    <section id="pests" className="section">
      <div className="container">
        <h2>Pest and Disease Lookup</h2>
        <p className="section-intro">Search by what you see. Only non-chemical controls are listed here; symptoms overlap, so confirm with someone local before pulling a whole crop.</p>
        <label className="search">
          Symptom or pest
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <p role="status">{found.length === 0 ? 'No match. Try fewer words.' : `${found.length} shown`}</p>
        <div className="tips">
          {found.map(([symptom, name, control, loss]) => (
            <details key={name}>
              <summary>{symptom} — {name}</summary>
              <p><strong>What to do:</strong> {control}</p>
              <p><strong>When to accept losses:</strong> {loss}</p>
            </details>
          ))}
        </div>
        <FurtherReading
          links={[['FAO: Integrated Pest Management principles', 'https://www.fao.org/pest-and-pesticide-management/ipm/principles-and-practices/en/']]}
          note="Pests differ by region, and some must be reported to authorities."
        />
      </div>
    </section>
  )
}

export default Pests
