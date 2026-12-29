import { useState } from 'react'
import { download, toCsv } from '../lib/files.js'
import { exportData, importData, useStored } from '../lib/storage.js'

const types = ['Sowed', 'Planted', 'Harvested', 'Note']

function Journal() {
  const [entries, setEntries] = useStored('journal')
  const [status, setStatus] = useState('')
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date))

  function addEntry(event) {
    event.preventDefault()
    const form = event.currentTarget
    const value = (name) => form.elements[name].value.trim()
    const entry = { id: `${Date.now()}-${Math.random()}`, date: value('date'), type: value('type'), crop: value('crop'), note: value('note') }
    setEntries((current) => [...current, entry])
    form.reset()
  }

  async function restore(event) {
    const input = event.currentTarget
    const file = input.files[0]
    if (!file) return
    try {
      if (file.size > 2_000_000) throw new Error('File too large')
      if (window.confirm('Replace the plan and journal in this browser with the backup?')) {
        importData(await file.text())
        setStatus('Backup restored.')
      }
    } catch {
      setStatus('That file is not a valid Open-Farming backup.')
    }
    input.value = ''
  }

  const csv = () => toCsv([['Date', 'Type', 'Crop', 'Note'], ...sorted.map((e) => [e.date, e.type, e.crop, e.note])])

  return (
    <section id="journal" className="section section-alt">
      <div className="container">
        <h2>Garden Journal</h2>
        <p className="section-intro">A simple log so next year starts from evidence. It is stored only in this browser: clearing site data deletes it, so export a backup.</p>
        <form className="form-grid" onSubmit={addEntry}>
          <label>Date<input type="date" name="date" required /></label>
          <label>What happened<select name="type">{types.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label>Crop<input type="text" name="crop" maxLength="80" /></label>
          <label>Notes<input type="text" name="note" maxLength="1000" /></label>
          <button type="submit" className="btn">Add entry</button>
        </form>
        <ul className="journal-list">
          {sorted.map((e) => (
            <li key={e.id}>
              <strong>{e.date}</strong> {e.type} {e.crop}{e.note && ` — ${e.note}`}{' '}
              <button type="button" aria-label={`Delete entry ${e.date} ${e.type} ${e.crop}`} onClick={() => setEntries((all) => all.filter((x) => x.id !== e.id))}>Delete</button>
            </li>
          ))}
        </ul>
        <h3>Export and import</h3>
        <div className="actions">
          <button type="button" className="btn" onClick={() => download('open-farming-backup.json', exportData(), 'application/json')}>Export all my data</button>
          <button type="button" className="btn" disabled={entries.length === 0} onClick={() => download('garden-journal.csv', csv(), 'text/csv')}>Export journal CSV</button>
          <label className="inline">
            Import backup
            <input type="file" accept="application/json,.json" onChange={restore} />
          </label>
        </div>
        <p role="status">{status}</p>
      </div>
    </section>
  )
}

export default Journal
