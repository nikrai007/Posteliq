import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'

// Check the actual release CSS: missing icon layers silently leave empty buttons.
const directory = new URL('../dist/static/css/', import.meta.url)
const files = (await readdir(directory)).filter(name => name.endsWith('.css'))
const css = (await Promise.all(files.map(name => readFile(new URL(name, directory), 'utf8')))).join('\n')
const source = new URL('../src/', import.meta.url)
const icons = new Set()
for (const name of await readdir(source, { recursive: true })) {
  if (!/\.(vue|ts|tsx)$/.test(name)) continue
  const text = await readFile(new URL(name, source), 'utf8')
  for (const icon of text.match(/\bi-[a-z][a-z0-9:-]+/g) || []) icons.add(icon)
}
for (const icon of icons) {
  assert.ok(css.includes(`.${icon.replaceAll(':', '\\:')}`), `Missing release icon: ${icon}`)
}
assert.ok(css.includes('data:image/svg+xml'), 'Icons must be bundled locally')
console.log(`All ${icons.size} source icon classes are present in release CSS.`)
