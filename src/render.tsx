import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { copy, languages } from './content.ts'
import type { Language } from './content.ts'

export { copy, languages }

export function render(language: Language) {
  return renderToString(<App language={language} />)
}
