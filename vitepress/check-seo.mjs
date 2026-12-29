// What the search engines read in the built site (.vitepress/dist). Run after "vitepress build".
// Every page: one description that is not the default of VitePress, one canonical URL that is a page
// of the site, hreflang links that open a page. sitemap.xml: only pages that are there.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE } from './seo.mjs'

const dist = process.argv[2] || join(fileURLToPath(new URL('.', import.meta.url)), '.vitepress', 'dist')
const root = SITE + (process.env.MANUAL_BASE || '/docs/')
const there = (url) => url.startsWith(root) && existsSync(join(dist, url.slice(root.length).replace(/(^|\/)$/, '$1index.html')))
let bad = 0
const say = (...a) => { if (++bad <= 50) console.log(...a) }

const pages = readdirSync(dist, { recursive: true }).map((f) => String(f).split('\\').join('/')).filter((f) => f.endsWith('.html') && f !== '404.html')
for (const f of pages) {
  const head = readFileSync(join(dist, f), 'utf8').split('</head>')[0]
  const desc = [...head.matchAll(/<meta name="description" content="([^"]*)"/g)]
  const canon = [...head.matchAll(/<link rel="canonical" href="([^"]*)"/g)]
  if (desc.length !== 1 || !desc[0][1] || desc[0][1] === 'A VitePress site') say(f, '| description |', desc.map((d) => d[1]).join(' / '))
  if (canon.length !== 1 || !there(canon[0][1])) say(f, '| canonical |', canon.map((c) => c[1]).join(' / '))
  for (const m of head.matchAll(/hreflang="([^"]*)" href="([^"]*)"/g)) if (!there(m[2])) say(f, '| hreflang |', m[1], m[2])
}
const map = join(dist, 'sitemap.xml')
const locs = existsSync(map) ? [...readFileSync(map, 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]) : []
if (locs.length === 0) say('sitemap.xml was not made')
for (const l of locs) if (!there(l)) say('sitemap.xml |', l)
console.log(`check-seo: ${pages.length} pages, ${locs.length} in sitemap.xml, ${bad} to look at`)
process.exit(bad ? 1 : 0)
