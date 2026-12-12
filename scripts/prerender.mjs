// Writes the server-rendered page into dist/index.html, then removes the
// temporary server bundle. Runs as the last step of `npm run build`.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const dist = resolve('dist')
const ssr = resolve('dist-ssr')
const { render } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href)

const file = resolve(dist, 'index.html')
const page = await readFile(file, 'utf8')
const slot = '<div id="root"></div>'
if (!page.includes(slot)) throw new Error('prerender: root element not found in dist/index.html')

await writeFile(file, page.replace(slot, `<div id="root">${render()}</div>`))
await rm(ssr, { recursive: true, force: true })
console.log('prerender: wrote page text into dist/index.html')
