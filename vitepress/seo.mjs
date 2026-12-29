// What the search engines read about a page of the manual: the description, the canonical URL and
// the same page in the other languages. Used by .vitepress/config.mts (transformPageData, transformHead).
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { moved } from './moved.mjs'

export const SITE = 'https://exment.net'
// the folder of the language -> hreflang (the root is English)
const LANGS = { '': 'en', ja: 'ja', vi: 'vi', zh: 'zh-Hans', ko: 'ko', de: 'de', es: 'es' }

const split = (rel) => {
  const i = rel.indexOf('/')
  const first = i < 0 ? '' : rel.slice(0, i)
  return first && Object.prototype.hasOwnProperty.call(LANGS, first) ? [first, rel.slice(i + 1)] : ['', rel]
}
const urlOf = (base, rel) => SITE + base + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')

/** An old name that only sends the reader to the new page (rel: "ja/plugin_it_support.md", or the URL of the sitemap). */
export const isMoved = (rel) => Object.prototype.hasOwnProperty.call(moved, split(rel)[1].replace(/\.(md|html)$/, ''))

/** The canonical URL and the hreflang links of a page (rel: "ja/quickstart.md"). */
export function seoHead(srcDir, base, rel) {
  if (!rel || rel === '404.md' || !existsSync(join(srcDir, rel))) return []
  const [lang, name] = split(rel)
  // a page that got a new name (moved.mjs) says the URL of the new page, and has no other languages
  if (isMoved(rel)) return [['link', { rel: 'canonical', href: urlOf(base, (lang ? lang + '/' : '') + moved[name.replace(/\.md$/, '')] + '.md') }]]
  const head = [['link', { rel: 'canonical', href: urlOf(base, rel) }]]
  const same = Object.keys(LANGS).filter((l) => existsSync(join(srcDir, l, name)))
  if (same.length > 1) {
    for (const l of same) head.push(['link', { rel: 'alternate', hreflang: LANGS[l], href: urlOf(base, (l ? l + '/' : '') + name) }])
    if (same.includes('')) head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: urlOf(base, name) }])
  }
  return head
}

const plain = (s) => s
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#123;/g, '{').replace(/&#125;/g, '}').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/\*\*|__|`/g, '').replace(/(^|\s)[*_](\S[^*_]*\S)[*_](?=\s|$)/g, '$1$2')
  .replace(/\\([\\`*_{}[\]()#+\-.!|<>])/g, '$1')
  .replace(/\s+/g, ' ').trim()
const width = (s) => [...s].reduce((n, c) => n + (c.codePointAt(0) > 0x2e80 ? 2 : 1), 0)

const NOTE = /^\s*(※|→|Note:|NOTE:|Lưu ý:|Hinweis:|Nota:|注意|注：|참고:)/
const good = (p) => width(plain(p.join(' ')).replace(/https?:\S+/g, '')) >= 24

/** The first sentences of a page as its description (the text of the page itself, nothing is added). */
export function describe(source, max = 240) {
  const lines = source.replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<(svg|style|script|table|figure|details)\b[\s\S]*?<\/\1>/g, '').replace(/^(```|~~~)[\s\S]*?^\1/gm, '').split('\n')
  const paras = []
  let now = []
  const end = () => { if (now.length) paras.push(now); now = [] }
  for (const l of lines) {
    if (/^\s*$/.test(l)) { end(); continue }
    // a heading, a table, a list, a quote, a container, a line of HTML only: not the first sentences
    if (/^\s*(#|\||[-*+]\s|\d+[.)]\s|>|:::|={3,}|-{3,})/.test(l) || (/^\s*</.test(l) && !plain(l))) { end(); if (/^\s*#{2,}/.test(l) && paras.some(good)) break; continue }
    // a note, or the name of a figure, is not what the page is about
    if (NOTE.test(l) || !plain(l)) continue
    now.push(l)
  }
  end()
  let out = ''
  for (const p of paras) {
    const t = plain(p.join(/[\u3040-\u9fff]\s*$/.test(p[0]) ? '' : ' '))
    if (!good(p)) continue
    out += (out && !/[。！？]$/.test(out) ? ' ' : '') + t
    if (width(out) >= 90) break
  }
  if (width(out) <= max) return out
  let cut = ''
  for (const s of out.match(/[^。！？]*[。！？]|.*?[.!?](?=\s|$)|.+$/g) || []) {
    if (width(cut + s) > max) break
    cut += s
  }
  if (width(cut) >= 60) return cut.trim()
  let n = 0
  let short = ''
  for (const c of out) { n += c.codePointAt(0) > 0x2e80 ? 2 : 1; if (n > max - 2) break; short += c }
  return (/[\u3040-\u9fff\uac00-\ud7af]/.test(short) ? short : short.replace(/\s+\S*$/, '')).replace(/[、,，;；:：\s]+$/, '') + '…'
}

export function pageDescription(srcDir, rel, title) {
  const file = join(srcDir, rel || '')
  if (!rel || !existsSync(file)) return ''
  // VitePress writes the text into content="…" as it is: a straight quote would end it
  const d = describe(readFileSync(file, 'utf8')).replace(/"([^"]*)"/g, '“$1”').replace(/"/g, '')
  if (!title) return d
  title = title.replace(/"/g, '')
  // no sentence at the top (a page that moved), or a history that starts with the newest version: the title
  if (!d || /(^|\/)release_note\.md$/.test(rel)) return `${title} | Exment`
  return width(d) < 50 ? `${title} – ${d}` : d
}
