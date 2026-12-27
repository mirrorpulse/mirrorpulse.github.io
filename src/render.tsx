import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import type { Language } from './content'
import type { Route } from './pages'
export { copy,languages } from './content'
export { pages,routes } from './pages'
export const render=(language:Language,route:Route)=>renderToStaticMarkup(<App language={language} route={route}/>)
