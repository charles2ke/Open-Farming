import { useStored } from '../lib/storage.js'

// Starting quantities only; prices vary too much by place to suggest any
const items = [
  ['beds', 'Bed edging or preparation (per bed)', 3, 20],
  ['soil', 'Bought topsoil or compost (100 L units)', 5, 30],
  ['seeds', 'Seed packets or seedling trays', 10, 25],
  ['tools', 'Hand and digging tools', 4, 10],
  ['water', 'Watering cans, hose or drip lines', 2, 6],
  ['netting', 'Netting, mesh or fencing (rolls)', 1, 5],
  ['test', 'Soil tests', 1, 3],
]

function Budget() {
  const [budget, setBudget] = useStored('budget')
  const column = budget.scale === 'allotment' ? 2 : 3
  const rows = items.map((item) => {
    const [id, name] = item
    const key = `${budget.scale}-${id}`
    const qty = budget.rows[key] ? budget.rows[key].qty : item[column]
    const price = budget.rows[key]?.price ?? null
    return { key, name, qty, price }
  })
  const total = rows.reduce((sum, r) => sum + r.qty * (r.price ?? 0), 0)

  function setRow(row, field, value) {
    setBudget((b) => ({
      ...b,
      rows: { ...b.rows, [row.key]: { qty: row.qty, price: row.price, [field]: value === '' ? null : Number(value) } },
    }))
  }

  return (
    <section id="budget" className="section">
      <div className="container">
        <h2>Startup Budget Estimator</h2>
        <p className="section-intro">Enter local prices in your own currency. Quantities are only a starting point for a first season.</p>
        <label className="search">
          Scale
          <select value={budget.scale} onChange={(e) => setBudget({ scale: e.target.value })}>
            <option value="allotment">Allotment or back garden</option>
            <option value="smallholding">Smallholding</option>
          </select>
        </label>
        <div className="table-wrapper">
          <table className="crop-table">
            <thead>
              <tr>{['Item', 'Quantity', 'Price each', 'Cost'].map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key}>
                  <th scope="row">{row.name}</th>
                  {['qty', 'price'].map((field) => (
                    <td key={field}>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        aria-label={`${row.name}: ${field === 'qty' ? 'quantity' : 'price each'}`}
                        value={row[field] ?? ''}
                        onChange={(e) => setRow(row, field, e.target.value)}
                      />
                    </td>
                  ))}
                  <td>{(row.qty * (row.price ?? 0)).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="result">Estimated total: <strong>{total.toFixed(2)}</strong></p>
      </div>
    </section>
  )
}

export default Budget
