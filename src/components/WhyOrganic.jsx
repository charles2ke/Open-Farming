import FurtherReading from './FurtherReading.jsx'

const reasons = [
  {
    icon: '🌍',
    title: 'Healthy Soil',
    text: 'Compost and crop rotation build living soil that holds water and nutrients for years to come.',
  },
  {
    icon: '🥕',
    title: 'Healthy Food',
    text: 'Grow fresh produce free from synthetic pesticides and fertilizers for your family and community.',
  },
  {
    icon: '🐝',
    title: 'Biodiversity',
    text: 'Organic practices welcome pollinators, birds and beneficial insects back to the land.',
  },
  {
    icon: '💰',
    title: 'Lower Input Costs',
    text: 'Make your own compost, save your own seeds and reduce dependence on expensive inputs.',
  },
]

function WhyOrganic() {
  return (
    <section id="why" className="section">
      <div className="container">
        <h2>Why Go Organic?</h2>
        <div className="cards">
          {reasons.map(({ icon, title, text }) => (
            <article className="card" key={title}>
              <div className="card-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <FurtherReading
          links={[
            ['FAO: Organic agriculture FAQ', 'https://www.fao.org/organicag/oa-faq/en/'],
          ]}
          note="What may legally be called organic differs by country."
        />
      </div>
    </section>
  )
}

export default WhyOrganic
