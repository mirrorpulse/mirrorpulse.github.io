import { copy, languages, type Language } from './content'
import { pages, routes, type Route } from './pages'
import './App.css'

const product = 'https://github.com/mirrorpulse/MirrorPulse'
export default function App({language,route}: {language:Language,route:Route}) {
  const t = copy[language], p = pages[language]
  const url = (path:Route,lang=language) => '/'+lang+'/'+(path?path+'/':'')
  const help = '/mp/'+language+'/'
  const home = !route
  const title = !route ? copy.en.title : route==='404'?p.missing:p[route]
  const links = (items:readonly Route[]) => items.map(path=>path && path!=='404' &&
    <a key={path} href={url(path)} aria-current={path===route?'page':undefined}>{p[path]}</a>)
  const start = <a className="primary" href={help}>{p.start} <span aria-hidden="true">↗</span></a>
  const showcase = <div className="visual">
    <img src="/explorer.png" alt={p.open+" · "+p.fetch} fetchPriority="high"/>
    <img src="/conflict.png" alt={p.conflict}/>
  </div>
  return <>
    <header><nav aria-label={t.navigation}>
      <a className="brand" href={url('')}><img src="/mirrorpulse.png" alt="" width="36" height="36"/> MirrorPulse</a>
      <div className="wide">{links(['features','adapters','developers','support'])}</div>
      <details><summary aria-label={t.language+" · "+t.languages}>{t.language}</summary>
        <div>{languages.map(lang=><a key={lang} lang={copy[lang].tag} href={url(route==='404'?'':route,lang)}>{copy[lang].language}</a>)}</div>
      </details>
      <a className="pill" href={url('download')}>{p.download}</a>
    </nav></header>
    <main>
      <section className={home?'hero':'intro'}>
        <div>
          <small>{t.status}</small>
          <h1 lang={home?'en':undefined} dir={home?'ltr':undefined}>{title}</h1>
          {home && <><p>{t.intro}</p><div className="actions">{start}<a href={product}>{t.project}</a></div></>}
        </div>
        {home && showcase}
      </section>
      {route==='404' && <a href={url('')}>{p.home}</a>}
      {(home||route==='features') && <>
        <section id="start"><h2>{p.steps}</h2><ol>{[p.choose,p.name,p.open].map(step=><li key={step}>{step}</li>)}</ol></section>
        <section className="pair" id="sync">
          <article><h2>{p.demand}</h2><p>{p.fetch}</p><a href={help}>{p.start} ↗</a></article>
          <article><h2>{p.conflict}</h2><p>{p.compare}</p><a href={url('support')}>{t.support} ↗</a></article>
        </section>
        {!home && <section className="pair gallery">
          <a href="/explorer.png"><img src="/explorer.png" alt={p.open} loading="lazy"/>{p.demand} ↗</a>
          <a href="/conflict.png"><img src="/conflict.png" alt={p.compare} loading="lazy"/>{p.conflict} ↗</a>
        </section>}
      </>}
      {(home||route==='adapters') && <section id="adapters">
        <h2>{p.adapters}</h2><p>{t.storageDescription}</p>
        <h3>{p.optional}</h3><p>{p.trust}</p>
        {['ftp','sftp'].map(name=><a className="chip" key={name} href={'https://github.com/mirrorpulse/adapter-'+name}>{name.toUpperCase()} ↗</a>)}
      </section>}
      {(home||route==='developers') && <section id="developers">
        <h2>{p.developers}</h2><p>{t.adapterDescription}</p>
        <div className="actions"><a href={language==="en"?"/adapter/articles/getting-started.html":"/adapter/articles/"+t.tag+"/getting-started.html"}>{t.adapterLink} ↗</a><a href={help+'editions/'}>{p.editions} ↗</a><a href={product}>GitHub ↗</a></div>
      </section>}
      {(home||route==='download') && <section id="system">
        <h2>{p.system}</h2><strong dir="ltr">Windows 11 24H2+ · x64 / ARM64</strong><p>{p.limit}</p>
        <div className="actions">{start}{links(['releases','support'])}</div>
      </section>}
      {route==='support' && <section><h2>{p.report}</h2><p>{p.details}</p>
        <div className="actions">{start}<a href={product+'/issues'}>GitHub Issues ↗</a><a href={product+'/security/advisories/new'}>{p.security} ↗</a></div>
      </section>}
      {route==='privacy' && <section><h2>{p.data}</h2><p>{p.storage}</p><p>{p.records}</p><p>{p.site}</p>
        <div className="actions">{links(['support'])}<a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub ↗</a></div>
      </section>}
      {route==='releases' && <section><h2>MirrorPulse Preview</h2><p>{p.history}</p><div className="actions">{start}<a href={product+'/releases'}>GitHub Releases ↗</a></div></section>}
    </main>
    <footer><a className="brand" href={url('')}>MirrorPulse</a>{links(routes)}</footer>
  </>
}
