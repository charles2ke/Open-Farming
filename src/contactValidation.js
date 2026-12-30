export function isContactFormValid(form) {
  const name = form.elements.name.value.trim()
  const message = form.elements.message.value.trim()

  return form.checkValidity() && Boolean(name) && Boolean(message)
}
