import './App.css'
import { initDemo } from './effects'
function init() {
  const root = document.documentElement
  const menus = document.querySelectorAll<HTMLDetailsElement>('nav details')
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape')
      for (const menu of menus)
        if (menu.open) {
          menu.open = false
          menu.querySelector('summary')?.focus()
        }
  })
  document.addEventListener('click', (e) => {
    for (const menu of menus)
      if (!menu.contains(e.target as Node)) menu.open = false
  })
  function theme(light: boolean) {
    root.classList.toggle('light', light)
    document
      .querySelector('meta[name=theme-color]')
      ?.setAttribute('content', light ? '#f8f9ff' : '#070810')
    document.dispatchEvent(new Event('themechange'))
  }
  const system = matchMedia('(prefers-color-scheme:light)')
  let explicit = root.hasAttribute('data-choice')
  system.onchange = () => {
    if (!explicit) theme(system.matches)
  }
  theme(root.classList.contains('light'))
  document.getElementById('theme')!.onclick = () => {
    explicit = true
    const light = !root.classList.contains('light')
    theme(light)
    try {
      localStorage.setItem('mp-theme', light ? 'light' : 'dark')
    } catch {
      /* Storage disabled */
    }
  }
  if (document.getElementById('demo')) initDemo()
  root.classList.add('ready')
}
if (!document.querySelector('#root')?.firstChild && import.meta.env.DEV) {
  const { createRoot } = await import('react-dom/client')
  const { default: App } = await import('./App')
  const { languageFromPath } = await import('./content')
  const { routes } = await import('./pages')
  const lang = languageFromPath(location.pathname)
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  const { flushSync } = await import('react-dom')
  flushSync(() =>
    createRoot(document.getElementById('root')!).render(
      <App
        language={lang}
        route={
          routes.find((r) => location.pathname.includes('/' + r + '/')) ?? ''
        }
      />,
    ),
  )
}
init()
