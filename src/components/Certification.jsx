import FurtherReading from './FurtherReading.jsx'
import { download, printSection, toCsv } from '../lib/files.js'

const roadmap = [
  ['Choose your standard', 'Find out which rules apply where you will sell. Growing for your own table needs no certificate, but you should not sell produce as "certified organic" without one.'],
  ['Choose a certifier', 'Ask about fees, small-farm exemptions and group or participatory guarantee schemes.'],
  ['Convert your land', 'For a set period you follow organic rules but cannot yet sell the harvest as organic. Keep records from day one.'],
  ['Write an organic plan', 'Describe your fields, boundaries, inputs, seed sources and how you avoid contamination.'],
  ['Inspection', 'An inspector visits, checks fields, stores and records, and asks questions. The certifier then decides.'],
  ['Renew', 'Expect to update records and be inspected regularly, usually every year.'],
]

const conversion = [
  ['United States (USDA NOP)', 'No prohibited substances for 3 years before harvest (7 CFR 205.202).'],
  ['European Union (Regulation 2018/848)', 'Generally 2 years before sowing annual crops, or 3 years before the first harvest of perennials other than forage.'],
  ['East Africa, India and elsewhere', 'Rules differ (for example the East African Organic Products Standard, or India’s NPOP). Ask your certifier for the current period.'],
]

const templates = [
  ['seeds', 'Seeds and planting stock', ['Date', 'Crop and variety', 'Supplier', 'Organic? (Y/N)', 'Treated? (Y/N)', 'Quantity', 'Receipt no.']],
  ['inputs', 'Inputs applied', ['Date', 'Bed or field', 'Product', 'Source', 'Quantity', 'Reason', 'Permitted by standard?']],
  ['harvest', 'Harvest and sales', ['Date', 'Bed or field', 'Crop', 'Quantity', 'Lot number', 'Buyer']],
  ['fields', 'Field history', ['Bed or field', 'Year', 'Season', 'Crop', 'Last prohibited substance (date)', 'Notes']],
]

function Certification() {
  return (
    <section id="certification" className="section section-alt">
      <div className="container">
        <h2>Organic Certification and Records</h2>
        <ol className="steps">
          {roadmap.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <h3>Conversion periods differ by country</h3>
        <ul>
          {conversion.map(([where, rule]) => <li key={where}><strong>{where}:</strong> {rule}</li>)}
        </ul>
        <h3>Record templates</h3>
        <p>General starting points, not official forms. Your certifier may require other fields.</p>
        <ul>
          {templates.map(([id, title, columns]) => (
            <li key={id}>
              {title}{' '}
              <button type="button" onClick={() => download(`${id}-record.csv`, toCsv([columns]), 'text/csv')} aria-label={`Download ${title} CSV`}>Download CSV</button>{' '}
              <button type="button" onClick={() => printSection(`record-${id}`)} aria-label={`Print ${title}`}>Print</button>
            </li>
          ))}
        </ul>
        {templates.map(([id, title, columns]) => (
          <div key={id} id={`record-${id}`} className="print-only">
            <h3>{title}</h3>
            <table className="record-table">
              <thead><tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>
                {Array.from({ length: 20 }, (_, row) => <tr key={row}>{columns.map((c) => <td key={c}></td>)}</tr>)}
              </tbody>
            </table>
          </div>
        ))}
        <FurtherReading
          links={[
            ['7 CFR 205.202 (eCFR)', 'https://www.ecfr.gov/current/title-7/subtitle-B/chapter-I/subchapter-M/part-205/subpart-C/section-205.202'],
            ['EU Regulation 2018/848', 'https://eur-lex.europa.eu/eli/reg/2018/848/oj'],
            ['Kenya Organic Agriculture Network', 'https://www.koan.co.ke/'],
          ]}
          note="The legal meaning of “organic” differs by country and rules change. This is a plain-language overview, not legal advice."
        />
      </div>
    </section>
  )
}

export default Certification
