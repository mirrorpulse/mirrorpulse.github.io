import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { copy, languageFromPath } from './content.ts'

const language = languageFromPath(location.pathname)
document.documentElement.lang = copy[language].tag
document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
const container = document.getElementById('root')!
const page = (
  <StrictMode>
    <App language={language} />
  </StrictMode>
)
if (container.firstElementChild) hydrateRoot(container, page)
else createRoot(container).render(page)
