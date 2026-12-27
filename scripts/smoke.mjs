import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {setTimeout as delay} from 'node:timers/promises'
const base='https://mirrorpulse.github.io'
const checks=new Set(['/explorer.png','/conflict.png','/mirrorpulse.png','/', '/privacy/', '/support/', '/sitemap.xml','/mp/','/adapter/','/cfsharp/'])
for(const edition of ['standard','custom']) {
  for(const page of ['welcome','configuration'])checks.add('/mp/images/'+edition+'-'+page+'.png')
}
for(const lang of ['en','zh','ar','fr','es','ru']){
  for(const route of ['','features/','adapters/','download/','developers/','privacy/','support/','releases/'])checks.add('/'+lang+'/'+route)
  for(const route of ['','editions/','engineering/'])checks.add('/mp/'+lang+'/'+route)
}
for(const root of ['adapter','cfsharp']){
  checks.add('/'+root+'/articles/getting-started.html')
  checks.add('/'+root+'/api/'+(root==='adapter'?'MirrorPulse.Adapter.Sdk':'CfSharp')+'.html')
}
for(const root of ['mp','adapter','cfsharp'])checks.add('/'+root+'/manifest.json')
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
async function check(path){
  const expected=hash(readFileSync('dist'+path+(path.endsWith('/')?'index.html':'')))
  const response=await fetch(base+path+'?v='+expected.slice(0,12),{signal:AbortSignal.timeout(15000)})
  assert.equal(response.status,200,path)
  assert.equal(hash(new Uint8Array(await response.arrayBuffer())),expected,path)
}
for(let round=0;round<5 && checks.size;round++){
  if(round) await delay(15000)
  const queue=[...checks]
  await Promise.all(Array.from({length:4},async()=>{
    while(queue.length){
      const path=queue.pop()
      try{await check(path);checks.delete(path)}
      catch(error){if(round===4)console.error(path,error.message)}
    }
  }))
  console.log('Remaining public URL checks',checks.size)
}
assert.equal(checks.size,0)
assert.equal((await fetch(base+'/missing-page-for-link-check/')).status,404)
