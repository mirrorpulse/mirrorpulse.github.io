import {createHash} from 'node:crypto'
import {readFileSync,readdirSync,cpSync,lstatSync,existsSync} from 'node:fs'
import {join,relative,sep} from 'node:path'
import assert from 'node:assert/strict'

const projects = {
  cfsharp:['CfSharp','articles/getting-started.html','api/CfSharp.html'],
  adapter:['MirrorPulse Adapter SDK','articles/getting-started.html','api/MirrorPulse.Adapter.Sdk.html'],
  mp:['MirrorPulse','Sample.props']
}
const langs = ['en','zh','fr','es','ar','ru']
export function verifyBundle(parent,project) {
  const root=join(parent,project)
  assert(lstatSync(root).isDirectory())
  const files=new Map()
  const names=new Set()
  function walk(dir) {
    for(const entry of readdirSync(dir,{withFileTypes:true})) {
      const full=join(dir,entry.name)
      const path=relative(root,full).split(sep).join('/')
      const key=path.normalize('NFC').toLowerCase()
      assert(!names.has(key) && !/[\\:#?%]|[. ]$/.test(entry.name),path)
      names.add(key)
      if(entry.isDirectory()) walk(full)
      else {
        assert(entry.isFile(),path)
        files.set(path,readFileSync(full))
      }
    }
  }
  walk(root)
  const manifest=JSON.parse(files.get('manifest.json'))
  files.delete('manifest.json')
  const [name,...required]=projects[project]
  assert.equal(manifest.project,name)
  assert.equal(manifest.contentRoot,project)
  assert.equal(manifest.schemaVersion,1)
  assert.match(manifest.sourceCommit,/^[0-9a-f]{40}$/)
  if(project==='mp'){
    assert.equal(manifest.sourceRepository,'mirrorpulse/MirrorPulse')
    assert.equal(manifest.version,'next')
    assert.deepEqual([...manifest.languages].sort(),[...langs].sort())
    for(const lang of langs) for(const page of ['','editions/','engineering/']) required.push(lang+'/'+page+'index.html')
  }
  for(const path of ['index.html',...required]) assert(files.has(path),path)
  for(const file of manifest.files) {
    const data=files.get(file.path)
    assert(data && data.length===file.bytes,file.path)
    assert.equal(createHash('sha256').update(data).digest('hex'),file.sha256.toLowerCase(),file.path)
    files.delete(file.path)
  }
  assert.equal(files.size,0)
  return manifest
}
if (import.meta.main) {
assert(lstatSync('content').isDirectory())
assert.deepEqual(readdirSync('content').sort(),Object.keys(projects).sort())
for(const project of Object.keys(projects)) {
  const source=verifyBundle('content',project)
  const target=join('dist',project)
  assert(!existsSync(target),'Reserved route already occupied: '+project)
  cpSync(join('content',project),target,{recursive:true,errorOnExist:true,force:false})
  assert.deepEqual(verifyBundle('dist',project),source)
  console.log(project,source.sourceCommit,source.files.length)
}
}
