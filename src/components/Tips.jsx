import FurtherReading from './FurtherReading.jsx'

const tips = [
  {
    title: 'Use companion planting',
    text: 'Marigolds, garlic and onions help repel many common pests when planted alongside vegetables.',
  },
  {
    title: 'Make a neem or chili spray',
    text: 'Soak neem leaves or crushed chili in water overnight, strain, add a little soap and spray on affected plants.',
  },
  {
    title: 'Rotate your crops',
    text: 'Avoid planting the same crop family in the same bed two seasons in a row to reduce disease and nutrient depletion.',
  },
  {
    title: 'Grow green manure',
    text: 'Legumes like beans, peas and clover fix nitrogen. Dig them into the soil before they set seed.',
  },
]

function Tips() {
  return (
    <section id="tips" className="section section-alt">
      <div className="container">
        <h2>Natural Pest &amp; Soil Tips</h2>
        <div className="tips">
          {tips.map(({ title, text }) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
        <p className="section-note">Plan it: <a href="#beds">rotation planner</a> · <a href="#pests">pest lookup</a></p>
        <FurtherReading
          links={[
            ['FAO: Integrated Pest Management principles', 'https://www.fao.org/pest-and-pesticide-management/ipm/principles-and-practices/en/'],
          ]}
          note="Home-made sprays may not be permitted under your organic standard. Test on a few leaves and check local rules."
        />
      </div>
    </section>
  )
}

export default Tips
