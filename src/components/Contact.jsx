import { Fragment, useState } from 'react'

function Contact() {
  const [status, setStatus] = useState(null)

  function showStatus(type, text) {
    // A new key on every submit makes React replace the text even when it is
    // unchanged (as setting textContent did), so screen readers can announce
    // a repeated message again.
    setStatus((previous) => ({ type, text, key: (previous?.key ?? 0) + 1 }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const name = form.elements.name.value.trim()
    const message = form.elements.message.value.trim()

    if (!form.checkValidity() || !name || !message) {
      showStatus('error', 'Please fill in all fields with a valid email address.')
      return
    }

    showStatus('success', `Thanks, ${name}! Messages are not sent yet — this form is a preview.`)
    form.reset()
  }

  return (
    <section id="contact" className="section">
      <div className="container contact">
        <h2>Join the Community</h2>
        <p>Open-Farming is an open project. Share your experience, ask questions or contribute to this guide.</p>
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required />
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="4" required></textarea>
          <button type="submit" className="btn">Send</button>
          <p className={status ? `form-status ${status.type}` : 'form-status'} role="status" aria-live="polite">
            {status && <Fragment key={status.key}>{status.text}</Fragment>}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact
