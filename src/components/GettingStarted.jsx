import FurtherReading from './FurtherReading.jsx'

const steps = [
  {
    title: 'Choose Your Site',
    text: 'Pick a spot with at least 6 hours of sunlight, good drainage and access to water.',
  },
  {
    title: 'Test Your Soil',
    text: 'Check soil pH and texture. Most vegetables prefer a pH between 6.0 and 7.0.',
  },
  {
    title: 'Start Composting',
    text: 'Mix green materials (kitchen scraps, fresh manure) with brown materials (dry leaves, straw) to make rich compost.',
  },
  {
    title: 'Plan Your Beds',
    text: 'Start small with a few raised or mulched beds. Plan crop rotation to keep soil healthy and break pest cycles.',
  },
  {
    title: 'Source Organic Seeds',
    text: 'Use untreated, open-pollinated seeds so you can save seeds from your best plants each season.',
  },
  {
    title: 'Plant, Mulch & Observe',
    text: 'Plant at the right season, mulch to conserve moisture and walk your farm daily to spot problems early.',
  },
]

function GettingStarted() {
  return (
    <section id="steps" className="section section-alt">
      <div className="container">
        <h2>Getting Started in 6 Steps</h2>
        <ol className="steps">
          {steps.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="section-note">Plan it: <a href="#soil">test your soil</a> · <a href="#beds">lay out beds</a> · <a href="#calendar">build a planting calendar</a></p>
        <FurtherReading
          links={[
            ['Virginia Cooperative Extension 426-331', 'https://www.pubs.ext.vt.edu/426/426-331/426-331.html'],
            ['US EPA: Composting at Home', 'https://www.epa.gov/recycle/composting-home'],
          ]}
          note="Sunlight, pH and planting advice are general; local conditions vary."
        />
      </div>
    </section>
  )
}

export default GettingStarted
