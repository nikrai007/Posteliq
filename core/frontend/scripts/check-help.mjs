import assert from 'node:assert/strict'
import { readFile, writeFile, readdir, access } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')
const frontend = resolve(root, 'core/frontend')
async function files(dir) {
  const entries = await readdir(resolve(frontend, dir), { withFileTypes: true })
  return (await Promise.all(entries.map(e => e.isDirectory() ? files(`${dir}/${e.name}`) : `${dir}/${e.name}`))).flat().sort()
}
const guideFor = path => {
  if (path.includes('features/EmailEditor/') || /views\/(template|market\/template)\//.test(path)) return 'brand-templates'
  if (path.endsWith('/DomainConfiguration.vue')) return 'domain-dns'
  if (path.includes('views/domain/pages/')) return 'brand-templates'
  if (path.includes('views/domain/')) return 'domain-dns'
  if (path.includes('views/mailbox/')) return 'mailboxes'
  if (path.includes('views/smtp/')) return 'smtp-relay'
  if (path.includes('views/contacts/') || path.endsWith('/CreateGroup.vue')) return 'contacts-fields'
  if (/views\/(api|market)\//.test(path)) return 'campaign-api'
  if (/views\/(automation|video-outreach|settings\/ai-model)\//.test(path)) return 'ai-video'
  if (/views\/(settings|logs|overview)\//.test(path)) return 'settings'
  if (path.includes('views/login/')) return '00-start'
  throw new Error(`Assign an admin guide for ${path}`)
}
const inventory = {}
for (const path of [...await files('src/views'), ...await files('src/features/EmailEditor')]) {
  if (!/\.(vue|tsx)$/.test(path) || /\.(test|spec)\./.test(path) || path.includes('/test/')) continue
  const source = (await readFile(resolve(frontend, path), 'utf8')).replace(/<!--[\s\S]*?-->/g, '')
  // ponytail: syntax inventory, not a Vue parser or proof of semantic coverage.
  // Review non-bound controls manually; use a compiler AST if UI syntax outgrows this scan.
  const fields = [...new Set([...source.matchAll(/v-model(?::[\w-]+)?=(?:"([^"]+)"|\{([^}]+)\})|attrKey:\s*'([^']+)'/g)].map(m => m[1] || m[2] || `style:${m[3]}`))].sort()
  inventory[path] = { guide: guideFor(path), fields }
}
const routes = {}
for (const path of await files('src/router/modules')) {
  if (!/\.ts$/.test(path) || /\.(test|spec)\./.test(path)) continue
  routes[path] = [...(await readFile(resolve(frontend, path), 'utf8')).matchAll(/(?:path:\s*'([^']+)'|import\('(@\/views\/[^']+)'\))/g)].map(m => m[1] || m[2])
}
const current = { routes, inventory }
const snapshotPath = resolve(root, 'help-center/coverage.json')
if (process.argv.includes('--snapshot')) {
  await writeFile(snapshotPath, JSON.stringify(current, null, 2) + '\n')
  console.log('Updated review inventory. Review guide mappings and content before accepting it.')
} else {
  assert.deepEqual(current, JSON.parse(await readFile(snapshotPath, 'utf8')), 'UI fields/routes changed: review the admin guides, then deliberately update the inventory.')
}
for (const guide of new Set(Object.values(inventory).map(item => item.guide))) {
  await access(resolve(root, `help-center/guides/${guide}.md`))
}
const out = resolve(frontend, 'public/help-center')
const index = JSON.parse(await readFile(resolve(out, 'index.json'), 'utf8'))
assert.equal(new Set(index.map(a => a.id)).size, index.length, 'Duplicate guide IDs')
let links = 0
for (const article of index) {
  const html = await readFile(resolve(frontend, `public${article.url}`), 'utf8')
  for (const match of html.matchAll(/(?:href|src)="(\/help-center\/[^"#?]+)(?:[?#][^"]*)?"/g)) {
    const target = resolve(frontend, `public${decodeURIComponent(match[1])}`)
    assert.ok(target.startsWith(out + '/'), 'Help path escapes its directory')
    await access(target)
    links++
  }
}
console.log(`Checked ${Object.keys(inventory).length} UI source files, ${Object.keys(routes).length} route modules, ${index.length} guides and ${links} local links/assets. Content accuracy still requires source review.`)
