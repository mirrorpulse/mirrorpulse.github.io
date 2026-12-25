import './App.css'
import { copy, languages } from './content.ts'
import type { Language } from './content.ts'

const product = 'https://github.com/mirrorpulse/MirrorPulse'

export default function App({ language }: { language: Language }) {
  const text = copy[language]
  const helpLocale = language === 'en' ? 'en-US' : text.tag
  const help = `${product}/blob/develop/docs/help/${helpLocale}.md`

  return (
    <main className="site-shell">
      <nav className="topbar" aria-label={text.navigation}>
        <a className="brand" href={'/' + language + '/'}>
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          MirrorPulse
        </a>
        <ul className="languages" aria-label={text.languages}>
          {languages.map((choice) => (
            <li key={choice}>
              <a href={'/' + choice + '/'} lang={copy[choice].tag}
                aria-current={choice === language ? 'page' : undefined}>
                {copy[choice].language}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" className="status-dot" />{text.status}</p>
          <h1 id="hero-title">{text.title}</h1>
          <p className="hero-lede">{text.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={product}>{text.project}</a>
            <a className="button button-quiet" href={help}>{text.support}</a>
          </div>
        </div>
        <div className="signal-card" aria-hidden="true">
          <div className="signal-orbit orbit-one" />
          <div className="signal-orbit orbit-two" />
          <div className="signal-core"><span className="core-pulse" /></div>
        </div>
      </section>

      <section className="project-grid" aria-label={text.storage}>
        <article className="project-card project-card-featured">
          <h2>{text.storage}</h2>
          <p>{text.storageDescription}</p>
        </article>
        <article className="project-card">
          <h2>{text.adapter}</h2>
          <p>{text.adapterDescription}</p>
          <a className="card-link" href="/adapter/">{text.adapterLink}</a>
        </article>
        <article className="project-card">
          <h2>{text.cfsharp}</h2>
          <p>{text.cfsharpDescription}</p>
          <a className="card-link" href="/cfsharp/">{text.cfsharpLink}</a>
        </article>
      </section>

      <footer className="footer"><span>© MirrorPulse Team</span></footer>
    </main>
  )
}
