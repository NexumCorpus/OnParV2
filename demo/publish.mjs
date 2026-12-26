// Publish the same fictional kitchen as the downloadable file.
// Run node demo/publish.mjs to rebuild or add --check to verify without writing.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

const input = new URL('./onpar-demo.html', import.meta.url)
const dir = new URL('../docs/', import.meta.url)
const dest = new URL('index.html', dir)
const text = url => readFileSync(url, 'utf8').replaceAll('\r\n','\n')
const html = text(input)
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
if (scripts.length !== 1 || (html.match(/<script\b/ig) || []).length !== 1 ||
    html.includes('Content-Security-Policy') || !html.includes('<meta charset="utf-8">')) {
  throw new Error('Review the standalone page before rebuilding.')
}
const digest = createHash('sha256').update(scripts[0][1]).digest('base64')
const head = `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; base-uri 'none'; form-action 'none'; style-src 'unsafe-inline'; script-src 'sha256-${digest}'">
<link rel="icon" href="data:,">`
const site = html.replace('<meta charset="utf-8">', head)
if (process.argv.length===2) {
  mkdirSync(dir, { recursive: true })
  writeFileSync(dest, site)
} else if (process.argv.length!==3 || process.argv[2]!=='--check') {
  throw new Error('Usage: node demo/publish.mjs [--check]')
}
if (text(dest)!==site) throw new Error('Rebuild docs/index.html with node demo/publish.mjs.')
console.log(createHash('sha256').update(site).digest('hex'), 'docs/index.html')
