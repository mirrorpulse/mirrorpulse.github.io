import { copy, languages, type Language } from './content'
import { pages, type Route } from './pages'
import { words } from './words'
import { Demo } from './Demo'
import { Icon, Github } from './Icon'
import './App.css'

const product = 'https://github.com/mirrorpulse/MirrorPulse'
export default function App({
  language,
  route,
}: {
  language: Language
  route: Route
}) {
  const t = copy[language],
    p = pages[language],
    d = words[language]
  const url = (path: Route, lang = language) =>
    '/' + lang + '/' + (path ? path + '/' : '')
  const help = '/mp/' + language + '/'
  const sdk =
    language === 'en'
      ? '/adapter/articles/getting-started.html'
      : '/adapter/articles/' + t.tag + '/getting-started.html'
  const home = route === ''
  const links = (items: Route[]) =>
    items.map(
      (path) =>
        path !== '404' && (
          <a
            key={path}
            href={url(path)}
            aria-current={path === route ? 'page' : undefined}
          >
            {path ? p[path] : p.home}
          </a>
        ),
    )
  const nav = links(['', 'features', 'adapters', 'developers', 'support'])
  const download = (
    <a className="btn primary" href={product + '/releases'}>
      {p.download}
      <Icon name="down" />
    </a>
  )
  const start = (
    <a className="btn primary" href={help}>
      {p.start}
      <Icon name="arrow" />
    </a>
  )
  const faq = (
    <section className="faq">
      <div>
        <h2>{d.faq}</h2>
        <a href={home ? url('support') : help}>
          {home ? t.support : p.start} ↗
        </a>
      </div>
      <div>
        {[
          [d.q1, d.a1],
          [d.q2, d.a2],
          [d.q3, d.a3],
          [d.q4, d.a4],
          [d.q5, d.a5],
          [p.updateQuestion, p.updateAnswer],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
  const cards = (
    <section id="sync" className="trio">
      <article>
        <Icon name="cloud" />
        <h2>{p.demand}</h2>
        <p>{p.fetch}</p>
        <a href={help}>{p.start} ↗</a>
      </article>
      <article>
        <Icon name="check" />
        <h2>{d.offline}</h2>
        <p>{d.a2}</p>
        <a href={url('features') + '#gallery'}>{p.features} ↗</a>
      </article>
      <article>
        <Icon name="folder" />
        <h2>{p.adapters}</h2>
        <p>{t.storageDescription}</p>
        <a href={url('adapters')}>{p.adapters} ↗</a>
      </article>
    </section>
  )
  return (
    <>
      <header className={home ? undefined : 'floating'}>
        <nav aria-label={t.navigation}>
          <a href={url('')} className="brand">
            MirrorPulse
          </a>
          <div className="links">{nav}</div>
          <div className="toolsNav">
            <details className="picker">
              <summary aria-label={t.languages}>
                <Icon name="globe" />
                <span>{t.language}</span>
              </summary>
              <div>
                {languages.map((l) => (
                  <a
                    key={l}
                    lang={copy[l].tag}
                    dir="auto"
                    href={url(route === '404' ? '' : route, l)}
                  >
                    {copy[l].language}
                  </a>
                ))}
              </div>
            </details>
            <button
              className="theme enhanced"
              id="theme"
              title={d.theme}
              aria-label={d.theme}
            >
              <Icon name="sun" />
              <Icon name="moon" />
            </button>
            <details className="menu">
              <summary aria-label={t.navigation}>
                <Icon name="menu" />
              </summary>
              <div>
                {nav}
                {links(['download', 'privacy', 'releases'])}
              </div>
            </details>
            <a aria-label="GitHub" className="btn gh" href={product}>
              <Github />
              <span>GitHub</span>
            </a>
          </div>
        </nav>
      </header>
      <main>
        {home ? (
          <>
            <canvas id="sky" aria-hidden="true" />
            <div className="hero">
              <div className="pill">
                <svg aria-hidden="true" viewBox="0 0 16 16">
                  <path d="M0 0h7.4v7.4H0zM8.6 0H16v7.4H8.6zM0 8.6h7.4V16H0zM8.6 8.6H16V16H8.6z" />
                </svg>
                Windows 11 · {t.status}
              </div>
              <h1>
                {d.hero}
                <span>{d.accent}</span>
              </h1>
              <p>{t.intro}</p>
              <div className="buttons">
                {download}
                <a href="#demo" id="play" className="btn enhanced">
                  <Icon name="play" />
                  {d.demo}
                </a>
              </div>
              <button
                className="motion enhanced"
                id="motion"
                aria-label={d.motion}
                title={d.motion}
                aria-pressed="true"
              >
                <Icon name="pause" />
                <Icon name="play" />
              </button>
            </div>
            <Demo language={language} />
          </>
        ) : (
          <div className="intro">
            <small>MirrorPulse / {t.status}</small>
            <h1>{route === '404' ? p.missing : p[route]}</h1>
            {route === '404' && (
              <a className="btn" href={url('')}>
                {p.home}
              </a>
            )}
          </div>
        )}
        {(home || route === 'features') && (
          <>
            {cards}
            <section className="split" id="conflict">
              <div>
                <h2>{p.conflict}</h2>
                <p>{p.compare}</p>
                <p>{d.decision}</p>
                <a href={help}>{t.support} ↗</a>
              </div>
              <div className="compare">
                <div>
                  <Icon name="image" />
                  <bdi>{d.one}.jpg</bdi>
                </div>
                {[d.local, d.remote].map((label, i) => (
                  <div key={label}>
                    <Icon name={i ? 'cloud' : 'desktop'} />
                    {label}
                    <bdi>{i ? '14:28 · 5.2 MB' : '14:32 · 4.8 MB'}</bdi>
                  </div>
                ))}
                <small>
                  {d.retry} · {d.removeLocal} · {d.removeRemote}
                </small>
              </div>
            </section>
            {route === 'features' && (
              <section className="gallery" id="gallery">
                {['explorer', 'conflict'].map((file, i) => (
                  <a key={file} href={'/' + file + '.png'}>
                    <img
                      src={'/' + file + '.png'}
                      alt={i ? p.compare : p.open}
                      loading="lazy"
                    />
                    {i ? p.conflict : p.demand} ↗
                  </a>
                ))}
              </section>
            )}
            <section className="steps" id="start">
              <h2>{p.steps}</h2>
              <ol>
                {[p.choose, p.name, p.open].map((step, i) => (
                  <li key={step}>
                    <small>0{i + 1}</small>
                    {step}
                  </li>
                ))}
              </ol>
              <p>
                {d.q1} {d.a1}
              </p>
              {start}
            </section>
          </>
        )}
        {route === 'adapters' && (
          <>
            <section id="adapters" className="story">
              <h2>{p.choose}</h2>
              <p>{t.storageDescription}</p>
              <div className="chips">
                {['Local', 'WebDAV', 'SMB'].map((name) => (
                  <a
                    key={name}
                    href={
                      'https://github.com/mirrorpulse/adapter-' +
                      name.toLowerCase()
                    }
                  >
                    {name} ↗
                  </a>
                ))}
              </div>
              <h2>{p.name}</h2>
              <p>
                {d.q1} {d.a1}
              </p>
              <a href={help}>{p.start} ↗</a>
              <h2>{p.optional}</h2>
              <p>{p.trust}</p>
              <p>{d.updates}</p>
              <div className="chips">
                {['ftp', 'sftp'].map((name) => (
                  <a
                    key={name}
                    href={'https://github.com/mirrorpulse/adapter-' + name}
                  >
                    {name.toUpperCase()} ↗
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
        {home && (
          <section className="split">
            <article>
              <Icon name="box" />
              <h2>{p.data}</h2>
              <p>{p.storage}</p>
              <a href={url('privacy')}>{p.privacy} ↗</a>
            </article>
            <article id="developers">
              <Icon name="desktop" />
              <h2>{p.developers}</h2>
              <p>{t.adapterDescription}</p>
              <a href={url('developers')}>{t.adapterLink} ↗</a>
            </article>
          </section>
        )}
        {route === 'developers' && (
          <section className="story" id="developers">
            <h2>Adapter SDK</h2>
            <p>{t.adapterDescription}</p>
            <div className="chips">
              <a href={sdk}>{t.adapterLink} ↗</a>
              <a href="https://github.com/mirrorpulse/adapter-template">
                Adapter Template ↗
              </a>
              <a href="/adapter/api/MirrorPulse.Adapter.Sdk.html">API ↗</a>
            </div>
            <h2 id="editions">{p.editions}</h2>
            <p>{d.custom}</p>
            <div className="chips">
              <a href={help + 'editions/'}>{p.start} ↗</a>
              <a href={help + 'engineering/'}>{p.editions} · CLI ↗</a>
            </div>
            <h2 id="about">{d.about}</h2>
            <p>{d.aboutText}</p>
            <a href={product}>{t.project} ↗</a> ·{' '}
            <a href={product + '/blob/develop/LICENSE'}>Apache-2.0 ↗</a>
          </section>
        )}
        {(home || route === 'download') && (
          <section className="system" id="system">
            <h2>{home ? d.story : p.system}</h2>
            <strong dir="ltr">Windows 11 24H2+ · x64 / ARM64</strong>
            <p>{p.limit}</p>
            {!home && <p>{p.verifyInstaller}</p>}
            <div className="buttons">
              {download}
              {home ? (
                <a className="btn" href={help}>{p.start} <Icon name="arrow" /></a>
              ) : links(['releases', 'support'])}
            </div>
          </section>
        )}
        {(home || route === 'support') && faq}
        {route === 'support' && (
          <section className="story">
            <h2>{p.report}</h2>
            <p>{p.details}</p>
            <p>{p.verifyInstaller}</p>
            <div className="chips">
              <a href={product + '/issues'}>GitHub Issues ↗</a>
              <a href={product + '/security/advisories/new'}>{p.security} ↗</a>
              {links(['privacy'])}
            </div>
          </section>
        )}
        {route === 'privacy' && (
          <section className="story">
            <h2>{p.data}</h2>
            <p>{p.storage}</p>
            <p>{p.records}</p>
            <h2>GitHub Releases</h2>
            <p>{p.updatePrivacy}</p>
            <h2>{p.adapters}</h2>
            <p>{d.updates}</p>
            <h2>{d.q5}</h2>
            <p>{d.a5}</p>
            <h2>GitHub Pages</h2>
            <p>{p.site}</p>
            <div className="chips">
              {links(['support'])}
              <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub ↗
              </a>
            </div>
          </section>
        )}
        {route === 'releases' && (
          <section className="story">
            <h2>MirrorPulse Preview</h2>
            <p>{p.history}</p>
            <p>{p.limit}</p>
            {!home && <p>{p.verifyInstaller}</p>}
            <div className="chips">
              {links(['download'])}
              <a href={product + '/releases'}>GitHub Releases ↗</a>
            </div>
          </section>
        )}
      </main>
      <footer>
        <div className="columns">
          <div>
            <a href={url('')} className="brand">
              MirrorPulse
            </a>
            <p lang="en" dir="ltr">
              {copy.en.title}
            </p>
          </div>
          <div>
            <strong>MirrorPulse</strong>
            {links(['features', 'adapters', 'download', 'releases'])}
          </div>
          <div>
            <strong>{p.developers}</strong>
            <a href={sdk}>Adapter SDK</a>
            <a href={url('developers') + '#editions'}>{p.editions}</a>
            <a href={product}>GitHub ↗</a>
          </div>
          <div>
            <strong>{p.support}</strong>
            <a href={help}>{p.start}</a>
            {links(['support', 'privacy'])}
            <a href={url('developers') + '#about'}>{d.about}</a>
          </div>
        </div>
        <div className="signature">
          <span>© MirrorPulse Team</span>
          <a href="#root">{p.home} ↑</a>
        </div>
      </footer>
    </>
  )
}
