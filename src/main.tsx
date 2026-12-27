import './App.css'
// Static navigation and language selection work without JavaScript.
const menu = document.querySelector('details')
document.addEventListener('keydown',event=>{
  if (event.key==='Escape' && menu?.open) {
    menu.open=false
    menu.querySelector('summary')?.focus()
  }
})
document.addEventListener('click', event=>{
  if (menu && !menu.contains(event.target as Node)) menu.open=false
})
if (!document.querySelector('#root')?.firstChild && import.meta.env.DEV) {
  const {createRoot} = await import('react-dom/client')
  const {default: App} = await import('./App')
  const {languageFromPath} = await import('./content')
  const {routes} = await import('./pages')
  const lang = languageFromPath(location.pathname)
  document.documentElement.lang=lang
  document.documentElement.dir=lang==='ar'?'rtl':'ltr'
  createRoot(document.getElementById('root')!).render(<App language={lang} route={routes.find(r=>location.pathname.includes('/'+r+'/'))??''}/>)
}
