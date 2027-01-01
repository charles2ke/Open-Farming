import FurtherReading from './FurtherReading.jsx'

const fertilizers = [
  {
    icon: '🍂',
    title: 'Compost',
    text: 'Decomposed kitchen scraps, crop residues and manure. Adds balanced nutrients and organic matter. Work 2–5 cm into beds before planting.',
  },
  {
    icon: '🐄',
    title: 'Animal Manure',
    text: (
      <>
        Cow, goat, chicken or rabbit manure is rich in nitrogen. Use properly composted manure; aging alone does not reliably eliminate pathogens. For raw or aged manure, incorporate it into the soil at least 120 days before harvesting crops whose edible parts contact soil, or 90 days for crops whose edible parts do not. Follow local food-safety requirements. <a href="https://www.pubs.ext.vt.edu/FST/FST-39/FST-39NP.html">Learn more about safe manure use.</a>
      </>
    ),
  },
  {
    icon: '🪱',
    title: 'Vermicompost',
    text: 'Worm castings are a gentle, nutrient-rich fertilizer. Mix into seedling soil or sprinkle around plants as a top dressing.',
  },
  {
    icon: '🌿',
    title: 'Liquid Plant Tea',
    text: 'Soak comfrey or Tithonia leaves in water for 2–3 weeks, then dilute 1:10 and apply to the soil around growing crops.',
  },
  {
    icon: '🫘',
    title: 'Green Manure',
    text: 'Grow legumes such as beans, lablab or clover and dig them in before flowering to add nitrogen and organic matter.',
  },
  {
    icon: '🔥',
    title: 'Wood Ash & Bone Meal',
    text: 'Wood ash supplies potassium and raises soil pH; bone meal supplies phosphorus. Use sparingly and avoid ash on alkaline soils.',
  },
]

function Fertilizers() {
  return (
    <section id="fertilizers" className="section">
      <div className="container">
        <h2>Organic Fertilizers</h2>
        <p className="section-intro">Feed the soil, not just the plant. These natural fertilizers can be made or sourced on the farm to keep your soil rich and productive.</p>
        <div className="cards cards-wide">
          {fertilizers.map(({ icon, title, text }) => (
            <article className="card" key={title}>
              <div className="card-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="section-note">Work out amounts with the <a href="#soil">soil and compost tools</a>.</p>
        <FurtherReading
          links={[
            ['US EPA: Composting at Home', 'https://www.epa.gov/recycle/composting-home'],
            ['Virginia Cooperative Extension FST-39: safe manure use', 'https://www.pubs.ext.vt.edu/FST/FST-39/FST-39NP.html'],
          ]}
          note="Permitted inputs differ between organic standards."
        />
      </div>
    </section>
  )
}

export default Fertilizers
