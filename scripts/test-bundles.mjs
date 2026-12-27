import {mkdtempSync,cpSync,writeFileSync,readFileSync,symlinkSync,rmSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const tmp=mkdtempSync(resolve('node_modules','mp-bundle-'))
try{
  const root=join(tmp,'mp')
  cpSync('content/mp',root,{recursive:true})
  const path=join(root,'manifest.json')
  const manifest=readFileSync(path)
  const check=()=>spawnSync(process.execPath,['--input-type=module','-e',
    'import {verifyBundle} from '+JSON.stringify(new URL('./verify-docs-bundles.mjs',import.meta.url).href)+';verifyBundle(process.argv[1],"mp")',tmp],{cwd:resolve(tmp)})
  assert.equal(check().status,0)
  for(const value of ['../escape','/absolute','x\\y','INDEX.html','manifest.json','index.html']){
    const data=JSON.parse(manifest)
    data.files.push({...data.files[0],path:value})
    writeFileSync(path,JSON.stringify(data))
    assert.equal(check().status,1,value)
  }
  writeFileSync(path,manifest)
  const extra=join(root,'unlisted')
  writeFileSync(extra,'extra')
  assert.equal(check().status,1)
  rmSync(extra,{recursive:true})
  symlinkSync(tmp,extra,'junction')
  assert.equal(check().status,1)
  rmSync(extra,{recursive:true})
  writeFileSync(join(root,'index.html'),'bad')
  assert.equal(check().status,1)
}finally{rmSync(tmp,{recursive:true,force:true})}
