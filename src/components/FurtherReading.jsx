function FurtherReading({ links, note }) {
  return (
    <div className="further-reading">
      <p>
        <strong>Sources and further reading:</strong>{' '}
        {links.map(([label, href], i) => (
          <span key={href}>{i > 0 && ' · '}<a href={href}>{label}</a></span>
        ))}
      </p>
      {note && <p><strong>Your region:</strong> {note}</p>}
    </div>
  )
}

export default FurtherReading
