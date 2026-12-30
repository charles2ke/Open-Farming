import assert from 'node:assert/strict'
import test from 'node:test'
import { isContactFormValid } from '../src/contactValidation.js'

function createForm({ valid = true, name = 'Amina', message = 'Hello' } = {}) {
  return {
    checkValidity: () => valid,
    elements: {
      name: { value: name },
      message: { value: message },
    },
  }
}

test('accepts a valid contact form', () => {
  assert.equal(isContactFormValid(createForm()), true)
})

test('rejects invalid browser form fields', () => {
  assert.equal(isContactFormValid(createForm({ valid: false })), false)
})

test('rejects blank or whitespace-only name and message fields', () => {
  assert.equal(isContactFormValid(createForm({ name: '' })), false)
  assert.equal(isContactFormValid(createForm({ name: '  ' })), false)
  assert.equal(isContactFormValid(createForm({ message: '' })), false)
  assert.equal(isContactFormValid(createForm({ message: ' \n ' })), false)
})
