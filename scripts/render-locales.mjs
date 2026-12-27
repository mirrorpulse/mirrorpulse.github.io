import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { copy, languages, render, routes, pages } from '../node_modules/.mirrorpulse-render/render.js'
const origin = 'https://mirrorpulse.github.io'
const shell = await readFile('dist/index.html','utf8')
// Avoid a render-blocking round trip for the small shared stylesheet.
const style = shell.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[\w.-]+\.css)"[^>]*>/)
if (!style) throw Error('Missing Vite stylesheet')
const css = await readFile('dist'+style[1],'utf8')
const index = shell.replace(style[0],()=>'<style>'+css+'</style>')
const sitemap = []
for (const route of routes) {
  const path = route ? route+'/' : ''
  const address = lang => origin+'/'+(lang?lang+'/':'')+path
  const aliases = ['', 'privacy','support','404'].includes(route)
  const alternates = languages.map(lang=>'<link rel="alternate" hreflang="'+copy[lang].tag+'" href="'+address(lang)+'">').join('')+
    '<link rel="alternate" hreflang="x-default" href="'+address(aliases?'':'en')+'">'
  for (const lang of aliases?['',...languages]:languages) {
    const key = lang||'en'
    const {tag,intro,title}=copy[key]
    const name = route ? route==='404'?pages[key].missing:pages[key][route] : title
    const description = (route ? name+' · ' : '') + intro.replaceAll('"','&quot;')
    const markup = index
      .replace('</head>','<meta property="og:title" content="'+name+' · MirrorPulse"><meta property="og:type" content="website"><meta property="og:url" content="'+address(key)+'"><meta property="og:description" content="'+description+'"><meta property="og:image" content="'+origin+'/explorer.png"></head>').replace('<html lang="en">','<html lang="'+tag+'" dir="'+(key==='ar'?'rtl':'ltr')+'">')
      .replace(/<title>.*<\/title>/,'<title>'+name+' · MirrorPulse</title>')
      .replace(/<meta name="description".*\/>/,'<meta name="description" content="'+intro.replaceAll('"','&quot;')+'">')
      .replace('</head>',(route==='404'?'<meta name="robots" content="noindex">':alternates+'<link rel="canonical" href="'+address(key)+'">')+'</head>')
      .replace('<div id="root"></div>',()=>'<div id="root">'+render(key,route)+'</div>')
    const dir = 'dist/'+(lang?lang+'/':'')+path
    await mkdir(dir,{recursive:true})
    await writeFile(dir+'index.html',markup)
    if (route==='404'&&!lang) await writeFile('dist/404.html',markup)
    if (lang&&route!=='404') sitemap.push('<url><loc>'+address(lang)+'</loc></url>')
  }
}
await writeFile('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitemap.join('\n')+'</urlset>')
