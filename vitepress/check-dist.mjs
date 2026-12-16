// The links of the built site (.vitepress/dist) that open nothing. Run after "vitepress build"
// (npm run build does it). VitePress checks the links written in the pages; this one reads the
// HTML it made, so the links of the theme are checked too: the language menu (a page that is
// not translated gave a 404 there), the sidebar, the header.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pageLocales, switchLocale } from './lang-switch.mjs'

const here = fileURLToPath(new URL('.', import.meta.url))
const dist = join(here, '.vitepress', 'dist')
const base = process.env.MANUAL_BASE || '/docs/'
const LOCALES = ['root', 'ja', 'vi', 'zh', 'ko', 'de', 'es']

const files = []
;(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (name.endsWith('.html')) files.push(p)
  }
})(dist)

// "/docs/ja/page.html#heading" -> the file of dist, or '' when it is not a link into the site
function target(href) {
  if (!href.startsWith(base)) return ''
  let path = decodeURIComponent(href.slice(base.length).replace(/[?#].*$/, ''))
  if (path === '' || path.endsWith('/')) path += 'index.html'
  return path
}
const there = (path) => existsSync(join(dist, path)) || existsSync(join(dist, path + '.html'))

let bad = 0
let menus = 0
const report = (file, what, href) => {
  bad++
  if (bad <= 50) console.log(relative(dist, file).split('\\').join('/'), '|', what, '|', href)
}

// 1. every link of every page
for (const file of files) {
  const html = readFileSync(file, 'utf8')
  const menu = html.match(/<div class="VPFlyout VPNavBarTranslations[\s\S]*?<\/div><\/div><\/div><\/div>/)
  const inMenu = new Set()
  if (menu) {
    menus++
    for (const m of menu[0].matchAll(/<a\s[^>]*?href="([^"]+)"/g)) inMenu.add(m[1])
  }
  const seen = new Set()
  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, '&')
    if (seen.has(href)) continue
    seen.add(href)
    const path = target(href)
    if (path && !there(path)) report(file, inMenu.has(m[1]) ? 'language menu' : 'link', href)
  }
}
// the menu is in the HTML of the pages: when the theme changes and it is not found, say so
if (menus === 0) {
  console.log('the language menu (VPNavBarTranslations) was not found in the HTML: check-dist.mjs has to follow the theme')
  bad++
}

// 2. the language menu of every page and language, as lang-switch.mjs decides it
//    (the menu of the narrow screen is not in the HTML; it uses the same rule)
const have = pageLocales(JSON.parse(readFileSync(join(here, '.vitepress', 'lang-pages.json'), 'utf8')))
const top = (lang) => (lang === 'root' ? '' : lang + '/')
for (const file of files) {
  const parts = relative(dist, file).split('\\').join('/').replace(/\.html$/, '').split('/')
  if (parts[0] === '404') continue
  const from = LOCALES.includes(parts[0]) ? parts.shift() : 'root'
  const name = parts.join('/')
  for (const to of LOCALES) {
    if (to === from) continue
    const lang = switchLocale(have[name], from, to)
    const path = lang ? top(lang) + name + '.html' : top(to) + 'index.html'
    if (!there(path)) report(file, 'language menu -> ' + to, base + path)
  }
}

if (bad > 50) console.log('... and', bad - 50, 'more')
console.log('pages', files.length, 'links that open nothing', bad)
process.exitCode = bad ? 1 : 0
