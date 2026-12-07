import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const handlers = {}
let networkFails = false
const networkResponse = new Response('server response')
vm.runInNewContext(await readFile(new URL('../public/sw.js', import.meta.url), 'utf8'), {
  self: { location: { origin: 'https://mail.example.com' }, clients: { claim: async () => {} }, addEventListener: (name, fn) => { handlers[name] = fn } },
  URL, Response,
  fetch: async (_request, options) => { assert.equal(options.cache, 'no-store'); if (networkFails) throw new Error('offline'); return networkResponse },
})
async function navigate(path, mode = 'navigate', method = 'GET') {
  let response
  handlers.fetch({ request: { url: `https://mail.example.com${path}`, mode, method }, respondWith: value => { response = value } })
  return response
}
assert.equal(await navigate('/overview'), networkResponse)
networkFails = true
const fallback = await navigate('/posteliq/overview')
assert.equal(fallback.status, 503)
assert.match(await fallback.text(), /You're offline/)
for (const path of ['/api/mail', '/roundcube/', '/rspamd/']) assert.equal(await navigate(path), undefined)
assert.equal(await navigate('/mail', 'cors'), undefined)
assert.equal(await navigate('/mail', 'navigate', 'POST'), undefined)
const manifest = JSON.parse(await readFile(new URL('../public/site.webmanifest', import.meta.url), 'utf8'))
assert.equal(manifest.display, 'standalone')
assert.equal(manifest.start_url, '/')
for (const icon of manifest.icons) await readFile(new URL(`../public${icon.src}`, import.meta.url))
console.log('PWA checks passed: online passthrough, offline navigation, API/POST bypass and manifest assets.')
