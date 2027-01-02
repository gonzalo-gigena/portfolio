// Runs after `vite build`: renders <App /> into dist/index.html so crawlers that don't run JS see the content.
// ponytail: the client still mounts with createRoot and replaces this markup; hydrate if the swap ever shows.
process.env.NODE_ENV = 'production'
import assert from 'node:assert'
import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', logLevel: 'error' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const html = renderToStaticMarkup(createElement(App))
  const page = await readFile('dist/index.html', 'utf8')
  const out = page.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  assert(out !== page && html.includes('<h1') && html.includes('id="contact"'), 'prerender produced no content')
  await writeFile('dist/index.html', out)
  console.log(`prerendered ${(html.length / 1024).toFixed(0)} kB into dist/index.html`)
} finally {
  await server.close()
}
