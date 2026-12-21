import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { copy, languages, render } from '../node_modules/.mirrorpulse-render/render.js'

const origin = 'https://mirrorpulse.github.io'
const index = await readFile('dist/index.html', 'utf8')
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const url = (language) => `${origin}/${language}/`
const alternates = [
  ...languages.map((language) => `<link rel="alternate" hreflang="${copy[language].tag}" href="${url(language)}" />`),
  `<link rel="alternate" hreflang="x-default" href="${origin}/" />`,
].join('\n    ')

for (const language of ['', ...languages]) {
  const key = language || 'en'
  const page = render(key)
  const { tag, title, intro } = copy[key]
  const direction = key === 'ar' ? 'rtl' : 'ltr'
  const markup = index
    .replace(/<html lang="[^"]+">/, () => `<html lang="${tag}" dir="${direction}">`)
    .replace(/<meta name="description" content="[^"]+"\s*\/>/, () => `<meta name="description" content="${escape(intro)}" />`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>MirrorPulse · ${escape(title)}</title>`)
    .replace('</head>', () => `<link rel="canonical" href="${url(key)}" />\n    ${alternates}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${page}</div>`)

  if (!markup.includes(page) || !markup.includes(`<html lang="${tag}" dir="${direction}">`) ||
      !languages.every((other) => page.includes(`href="/${other}/"`))) {
    throw new Error(`Incomplete static landing page for ${key}`)
  }
  const directory = language ? `dist/${language}` : 'dist'
  await mkdir(directory, { recursive: true })
  await writeFile(`${directory}/index.html`, markup)
}
