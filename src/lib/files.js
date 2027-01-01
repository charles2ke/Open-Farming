export function download(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

export function toCsv(rows) {
  const cell = (value) => {
    let s = String(value ?? '')
    // Stop spreadsheets treating typed text as a formula
    if (/^[=+\-@\t\r\n]/.test(s)) s = `'${s}`
    return `"${s.replaceAll('"', '""')}"`
  }
  return rows.map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n'
}

// Print only the element with the given id (see the print rules in styles.css)
export function printSection(id) {
  const target = document.getElementById(id)
  if (!target) return
  const cleanUp = () => {
    target.classList.remove('print-target')
    document.body.classList.remove('printing')
    window.removeEventListener('afterprint', cleanUp)
  }
  target.classList.add('print-target')
  document.body.classList.add('printing')
  window.addEventListener('afterprint', cleanUp)
  window.print()
}
