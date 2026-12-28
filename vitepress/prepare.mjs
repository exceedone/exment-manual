// Trial (ISS02820): make the VitePress source (src/) from the docsify manual (../docs).
// ../docs is not changed: the docsify site keeps working while the two are compared.
//
// - README.md -> index.md (the home of each language)
// - links "page?id=heading" (docsify) -> "page#heading" (VitePress)
// - "{{" outside code is written as an entity (Vue reads "{{ }}" in a page)
// - _sidebar.md of each language -> sidebar.json, read by .vitepress/config.mts
// - overlay/ (the pages of the trial, as "what you want to do") is put over it
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { slugify } from './slug.mjs'
import { moved } from './moved.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const docs = join(here, '..', 'docs')
const src = join(here, 'src')
const overlay = join(here, 'overlay')

// the docsify files that are not pages
const SKIP = new Set(['index.html', 'docs.css', 'bootstrap-grid.min.css', '_sidebar.md', '.nojekyll'])

rmSync(src, { recursive: true, force: true })
mkdirSync(src, { recursive: true })

function walk(dir, fn) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) {
      walk(path, fn)
    } else {
      fn(path)
    }
  }
}

// "?id=" of docsify is the heading text: VitePress makes the anchor from the same text
function convertLinks(text) {
  return text.replace(/\]\(([^)\s]*?)(\.md)?\?id=([^)\s]+)\)/g, (all, page, md, id) => {
    let heading = id
    try {
      heading = decodeURIComponent(id)
    } catch (e) {
      // as it is
    }
    return `](${page}#${slugify(heading)})`
  })
}

// the docsify links written in HTML ("<a href=\"#/ja/concept\">", "#/vi/publicform?id=role_user"):
// VitePress takes "#/..." as an anchor of the same page, so a click went nowhere. They become
// the page in the new form, relative to the page that has them ("concept.html",
// "../vi/publicform.html#role_user"). A page without a language ("#/release_note") is the page
// of the same language when it is there (the reader reads that language), else the root one.
const LANGS = ['ja', 'vi', 'zh', 'ko', 'de', 'es']
function convertHashLinks(text, rel) {
  const parts = rel.split(/[\\/]/)
  const lang = LANGS.includes(parts[0]) ? parts[0] : ''
  const dir = dirname(join(src, rel))
  return text.replace(/href=(["'])#\/([^"']*)\1/g, (all, quote, target) => {
    let rest = target
    let id = ''
    const q = rest.indexOf('?')
    if (q >= 0) {
      const m = rest.slice(q + 1).match(/(?:^|&)id=([^&]*)/)
      if (m) {
        try {
          id = decodeURIComponent(m[1])
        } catch (e) {
          id = m[1]
        }
      }
      rest = rest.slice(0, q)
    }
    rest = rest.replace(/\.md$/, '').replace(/\/$/, '/index')
    if (rest === '' || rest === 'README') {
      rest = 'index'
    }
    rest = rest.replace(/(^|\/)README$/, '$1index')
    rest = rest.replace(/(^|\/)([^\/]+)$/, (m0, d, name) => d + (Object.prototype.hasOwnProperty.call(moved, name) ? moved[name] : name))
    if (lang && !LANGS.includes(rest.split('/')[0]) && existsSync(join(docs, lang, (rest === 'index' ? 'README' : rest) + '.md'))) {
      rest = lang + '/' + rest
    }
    let href = relative(dir, join(src, rest + '.html')).split('\\').join('/')
    if (!href.startsWith('.')) {
      href = './' + href
    }
    // an anchor written in the page itself ('<h3 id="role_user">') stays as it is; else the heading text
    const page = join(docs, (rest === 'index' ? 'README' : rest.replace(/(^|\/)index$/, '$1README')) + '.md')
    const own = id && existsSync(page) && readFileSync(page, 'utf8').includes(`id="${id}"`)
    const slug = own ? id : slugify(id)
    return `href=${quote}${href}${slug ? '#' + slug : ''}${quote}`
  })
}

// "{{" outside code (fenced and inline) as entities
function escapeMustache(text) {
  const out = []
  let fenced = false
  for (const line of text.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced
      out.push(line)
      continue
    }
    if (fenced) {
      out.push(line)
      continue
    }
    out.push(line.split(/(`[^`]*`)/).map((part, i) => (i % 2 === 1 ? part : part.replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;'))).join(''))
  }
  return out.join('\n')
}

// a <script> in a page (docsify runs it; Vue would take it as the code of the page):
// left out. Only the zip link of quickstart_easy used one (bustZip does it now).
function dropScripts(text) {
  const out = []
  let fenced = false
  let inScript = false
  for (const line of text.split('\n')) {
    if (!inScript && /^\s*(```|~~~)/.test(line)) {
      fenced = !fenced
    }
    if (!fenced && !inScript && /^\s*<script[\s>]/.test(line)) {
      inScript = !/<\/script>/.test(line)
      continue
    }
    if (inScript) {
      if (/<\/script>/.test(line)) {
        inScript = false
      }
      continue
    }
    out.push(line)
  }
  return out.join('\n')
}

// the zip of Exment on the install page: docsify put the time of the visit after it (a <script>,
// so that a cache does not give an old zip); here the time of the build
const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14)
function bustZip(text) {
  return text.replace(/(<a id="link" href="https:\/\/exment\.net\/downloads\/[^"?]+\.zip)"/g, `$1?ver=${stamp}"`)
}

walk(docs, (path) => {
  const rel = relative(docs, path)
  const base = rel.split(/[\\/]/).pop()
  if (SKIP.has(base)) {
    return
  }
  let to = join(src, rel)
  if (base === 'README.md') {
    to = join(dirname(to), 'index.md')
  }
  mkdirSync(dirname(to), { recursive: true })
  if (path.endsWith('.md')) {
    writeFileSync(to, escapeMustache(convertHashLinks(convertLinks(bustZip(dropScripts(readFileSync(path, 'utf8')))), rel)))
  } else {
    cpSync(path, to)
  }
})

// the pages that got a new name: a small page at the old name (the browser is sent on by
// the script of .vitepress/config.mts; this is for when it does not run)
for (const lang of ['', 'ja', 'vi', 'zh', 'ko', 'de', 'es']) {
  for (const [from, to] of Object.entries(moved)) {
    if (existsSync(join(src, lang, to + '.md')) && !existsSync(join(src, lang, from + '.md'))) {
      const link = (lang ? '/' + lang : '') + '/' + to
      writeFileSync(join(src, lang, from + '.md'), `---\nsearch: false\nsidebar: false\n---\n\n→ [${link}](${link})\n`)
    }
  }
}

// the sidebar: "* 【group】" with "  * [title](/ja/page)" under it, and "    * [..]" under that:
// an item with items under it is closed until it is opened. "  * 【name】" is a name without a page.
function sidebar(file) {
  const groups = []
  let stack = []
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^(\s*)\*\s+(.*)$/)
    if (!m) {
      continue
    }
    const depth = Math.floor(m[1].length / 2)
    const body = m[2].trim()
    const link = body.match(/^\[(.+?)\]\((.+?)\)/)
    const item = link
      ? { text: link[1], link: link[2].replace(/\.md$/, '') }
      : { text: body.replace(/^【|】$/g, ''), collapsed: true, items: [] }
    if (depth === 0) {
      groups.push(link ? { items: [item] } : item)
      stack = [item]
      continue
    }
    const parent = stack[Math.min(depth, stack.length) - 1]
    if (!parent.items) {
      parent.items = []
      parent.collapsed = true
    }
    parent.items.push(item)
    stack = [...stack.slice(0, depth), item]
  }
  return groups
}

const bars = {}
for (const [lang, file] of [['/', join(docs, '_sidebar.md')], ['/ja/', join(docs, 'ja', '_sidebar.md')], ['/vi/', join(docs, 'vi', '_sidebar.md')], ['/zh/', join(docs, 'zh', '_sidebar.md')], ['/ko/', join(docs, 'ko', '_sidebar.md')], ['/de/', join(docs, 'de', '_sidebar.md')], ['/es/', join(docs, 'es', '_sidebar.md')]]) {
  if (existsSync(file)) {
    bars[lang] = sidebar(file)
  }
}

// the pages of the trial
if (existsSync(overlay)) {
  cpSync(overlay, src, { recursive: true })
  const tasks = join(overlay, 'tasks.json')
  if (existsSync(tasks)) {
    // "what you want to do" comes first in the sidebar, for a language whose home page does not have it
    const t = JSON.parse(readFileSync(tasks, 'utf8'))
    // Vietnamese: its page when there is one, the English one when not
    for (const item of t['/vi/']?.items ?? []) {
      if (existsSync(join(src, 'vi', item.link.replace(/^\//, '') + '.md'))) {
        item.link = '/vi' + item.link
      }
    }
    for (const lang of Object.keys(t)) {
      bars[lang] = [t[lang], ...(bars[lang] || [])]
    }
    rmSync(join(src, 'tasks.json'))
  }
}

mkdirSync(join(here, '.vitepress'), { recursive: true })
writeFileSync(join(here, '.vitepress', 'sidebar.json'), JSON.stringify(bars, null, 2))

// the pages that are not in every language, for the language menu (.vitepress/theme/langs.ts):
// { "root ja": ["release_note", ...] } = these pages are in English and Japanese only.
// A page in every language is not listed, so the file stays small.
const ALL = ['root', ...LANGS]
const pageLangs = {}
walk(src, (path) => {
  if (!path.endsWith('.md')) {
    return
  }
  const parts = relative(src, path).replace(/\.md$/, '').split(/[\\/]/)
  const lang = LANGS.includes(parts[0]) ? parts.shift() : 'root'
  ;(pageLangs[parts.join('/')] ??= new Set()).add(lang)
})
const partial = {}
for (const page of Object.keys(pageLangs).sort()) {
  if (pageLangs[page].size < ALL.length) {
    ;(partial[ALL.filter((lang) => pageLangs[page].has(lang)).join(' ')] ??= []).push(page)
  }
}
writeFileSync(join(here, '.vitepress', 'lang-pages.json'), JSON.stringify(partial))

// a docsify link left in a page (an anchor "#/..." that goes nowhere) stops the build
const left = []
walk(src, (path) => {
  if (path.endsWith('.md') && /href=["']#\//.test(readFileSync(path, 'utf8'))) {
    left.push(relative(src, path))
  }
})
if (left.length) {
  console.error('docsify links "#/..." left in: ' + left.join(', '))
  process.exit(1)
}
console.log('prepared', relative(here, src))
