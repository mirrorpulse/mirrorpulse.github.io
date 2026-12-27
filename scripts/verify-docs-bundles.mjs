import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

function verifyBundle(project, api) {
  const root = join(process.cwd(), 'dist', project)
  const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'))
  if (manifest.contentRoot !== project || !Array.isArray(manifest.files)) {
    throw new Error(`Invalid documentation manifest for ${project}`)
  }

  const expected = new Map(manifest.files.map(file => [file.path, file]))
  if (expected.size !== manifest.files.length) throw new Error(`Duplicate paths in ${project}`)
  for (const path of ['index.html', 'articles/getting-started.html', api]) {
    if (!expected.has(path)) throw new Error(`Missing required page: ${project}/${path}`)
  }

  // Walk the copied tree. Never use a manifest field as a filesystem path.
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory()) continue
    if (!entry.isFile()) throw new Error(`Unexpected entry in ${project}`)
    const full = join(entry.parentPath, entry.name)
    const path = relative(root, full).split(sep).join('/')
    if (path === 'manifest.json') continue
    const file = expected.get(path)
    const bytes = readFileSync(full)
    const hash = createHash('sha256').update(bytes).digest('hex')
    if (!file || file.bytes !== bytes.length || file.sha256.toLowerCase() !== hash) {
      throw new Error(`The ${project} bundle does not match its manifest at ${path}`)
    }
    expected.delete(path)
  }
  if (expected.size) throw new Error(`Missing ${project} file: ${expected.keys().next().value}`)
  console.log(`Verified ${project} (${manifest.files.length} files)`)
}

verifyBundle('cfsharp', 'api/CfSharp.html')
verifyBundle('adapter', 'api/MirrorPulse.Adapter.Sdk.html')
