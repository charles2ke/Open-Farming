import { useState } from 'react'
import { download, toCsv } from '../lib/files.js'
import { exportData, importData, MAX_JOURNAL_ENTRIES, useStored } from '../lib/storage.js'

const types = ['Sowed', 'Planted', 'Harvested', 'Note']
const LARGE_BACKUP_WARNING_BYTES = 5_000_000

function Journal() {
  const [entries, setEntries] = useStored('journal')
  const [status, setStatus] = useState('')
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date))

  function addEntry(event) {
    event.preventDefault()
    if (entries.length >= MAX_JOURNAL_ENTRIES) {
      setStatus(`The journal is full. Delete an entry before adding another (limit: ${MAX_JOURNAL_ENTRIES}).`)
      return
    }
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

    if (file.size > LARGE_BACKUP_WARNING_BYTES && !window.confirm(
      'This backup is large. Reading and restoring it may use substantial memory or make the page unresponsive. Continue?',
    )) {
      setStatus('Large backup import cancelled.')
      input.value = ''
      return
    }

    let contents
    try {
      contents = await file.text()
    } catch (error) {
      setStatus(error instanceof RangeError
        ? 'This backup is too large for the browser to read.'
        : 'Could not read that file. Check that it is available and try again.')
      input.value = ''
      return
    }

    try {
      if (window.confirm('Restore the data in this backup? Any included plan, checklist, beds, budget, or journal sections will replace the matching data in this browser; sections not included will stay unchanged.')) {
        importData(contents)
        setStatus('Backup restored.')
      }
    } catch (error) {
      setStatus(error instanceof RangeError
        ? 'This backup is too large for the browser to restore.'
        : 'That file is not a valid Open-Farming backup.')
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
          <button type="submit" className="btn" disabled={entries.length >= MAX_JOURNAL_ENTRIES}>Add entry</button>
        </form>
        {entries.length >= MAX_JOURNAL_ENTRIES && (
          <p className="warning">The journal has reached its {MAX_JOURNAL_ENTRIES}-entry limit. Delete an entry to add another.</p>
        )}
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
