import {existsSync, readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const langs=['en','zh','ar','es','fr','ru']
const load=path=>readFileSync('dist'+path+'index.html','utf8')
const sitemap=readFileSync('dist/sitemap.xml','utf8')
const routes=['','features/','adapters/','download/','developers/','support/','privacy/','releases/']
function check(path){
  const html=load(path)
  assert(html.includes('<h1'),path)
  for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
    assert(!url.includes('..')&&!url.startsWith('//'))
    const [pathname, fragment] = url.split('#')
    const file = 'dist'+pathname+(pathname.endsWith('/')?'index.html':'')
    assert(existsSync(file),path+' → '+url)
    if(fragment) assert(readFileSync(file,'utf8').includes('id="'+decodeURIComponent(fragment)+'"'),url)
  }
  return html
}
for(const lang of langs){
  for(const route of routes){
    const path='/'+lang+'/'+route
    const html=check(path)
    assert(html.includes('dir="'+(lang==='ar'?'rtl':'ltr')+'"'))
    assert(html.includes('rel="canonical" href="https://mirrorpulse.github.io'+path+'"'))
    assert(sitemap.includes('<loc>https://mirrorpulse.github.io'+path+'</loc>'))
    assert.equal(html.match(/hreflang=/g).length,7)
    for(const other of langs)assert(html.includes('href="/'+other+'/'+route+'"'))
    if(!route){
      assert(html.includes('Mirror files in rhythm — one pulse at a time'))
      assert(!html.includes('/cfsharp/'))
    }
  }
  for(const page of ['','editions/','engineering/'])check('/mp/'+lang+'/'+page)
}
for(const path of ['/','/privacy/','/support/','/404/'])check(path)
assert.equal(load('/404/'),readFileSync('dist/404.html','utf8'))

// DocFX resolves its theme, TOC and search data relative to each article.
// A valid manifest alone cannot detect a misplaced relative reference.
if (existsSync('dist/mp/toc.json')) {
  const index = JSON.parse(readFileSync('dist/mp/index.json','utf8'))
  for(const lang of langs) for(const part of ['', 'editions/', 'engineering/']){
    const path = '/mp/'+lang+'/'+part
    const html = load(path)
    assert(Object.hasOwn(index,lang+'/'+part+'index.html'),path)
    assert(html.includes('href="https://mirrorpulse.github.io/'+lang+'/"'),path)
    for(const [,ref] of html.matchAll(/(?:href|src)="(\.[^"]*)"/g)){
      const target = new URL(ref,'https://mirrorpulse.github.io'+path)
      assert(target.pathname.startsWith('/mp/') && existsSync('dist'+target.pathname),path+' → '+ref)
    }
  }
}
