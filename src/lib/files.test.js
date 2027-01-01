import assert from 'node:assert/strict'
import test from 'node:test'
import { toCsv } from './files.js'

test('protects formula and control-character prefixes in CSV cells', () => {
  for (const prefix of ['=', '+', '-', '@', '\t', '\r', '\n']) {
    assert.equal(toCsv([[`${prefix}1+1`]]), `"'${prefix}1+1"\r\n`)
  }
})

test('preserves ordinary cells and quotes CSV delimiters', () => {
  assert.equal(toCsv([['ordinary', 'text, "quoted"', 'line\nbreak', null]]),
    '"ordinary","text, ""quoted""","line\nbreak",""\r\n')
})
