import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { slugifySource } from '../slug.mjs'
import { moved } from '../moved.mjs'

// made by prepare.mjs from the _sidebar.md of each language
const sidebar = JSON.parse(readFileSync(fileURLToPath(new URL('./sidebar.json', import.meta.url)), 'utf8'))

// the old URLs of docsify ("/docs/#/ja/file_server?id=heading") open the same page
const oldUrls = `(function () {
  var h = location.hash;
  if (h.indexOf('#/') !== 0) { return; }
  var rest = h.slice(2), id = '', q = rest.indexOf('?');
  if (q >= 0) {
    var m = rest.slice(q + 1).match(/(?:^|&)id=([^&]*)/);
    if (m) { try { id = decodeURIComponent(m[1]); } catch (e) { id = m[1]; } }
    rest = rest.slice(0, q);
  }
  rest = rest.replace(/\\.md$/, '').replace(/\\/$/, '/index');
  if (rest === '' || rest === 'README') { rest = 'index'; }
  rest = rest.replace(/(^|\\/)README$/, '$1index');
  // a page that got a new name (moved.mjs)
  rest = rest.replace(/(^|\\/)([^\\/]+)$/, function (all, dir, name) { return dir + (MOVED.hasOwnProperty(name) ? MOVED[name] : name); });
  // the anchor as VitePress makes it from the heading
  var slug = (SLUGIFY)(id);
  location.replace(BASE + rest + '.html' + (slug ? '#' + slug : ''));
})();`

// a page that got a new name (moved.mjs): its old URL opens the new page, with the heading
const movedPages = `(function () {
  var m = location.pathname.match(/^(.*\\/)([^\\/]+?)(\\.html)?$/);
  if (!m || !MOVED.hasOwnProperty(m[2])) { return; }
  location.replace(m[1] + MOVED[m[2]] + (m[3] || '') + location.search + location.hash);
})();`

const base = process.env.MANUAL_BASE || '/docs/'

// the way back to the site (exment.net) from the header, in the language of the page
const backToSite = (link: string) => [{ text: '← exment.net', link, target: '_self' }]

// The search (MiniSearch) cuts the text at spaces and punctuation only, so a Japanese or Chinese word
// in the middle of a sentence was not found. Han and kana are cut into pairs of characters
// ("必須項目" -> "必須", "須項", "項目"); the other scripts stay as they are.
// "を" is never a part of a word, so it cuts too ("パスワードを忘れた").
// These functions are written into the page as text: they can use nothing from outside of themselves.
const tokenize = (text: string) => {
  const out: string[] = []
  for (const part of text.split(/[\n\r\p{Z}\p{P}を]+/u)) {
    for (const run of part.match(/[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}ー]+|[^\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}ー]+/gu) ?? []) {
      if (run.length > 2 && /^[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}ー]/u.test(run)) {
        for (let i = 0; i < run.length - 1; i++) {
          out.push(run.slice(i, i + 2))
        }
      } else {
        out.push(run)
      }
    }
  }
  return out
}
const searchOptions = {
  // a near spelling is for words with letters, not for pairs of Han and kana
  fuzzy: (term: string) => (/[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}]/u.test(term) ? false : 0.2),
  // the history of the versions comes after the pages that explain the feature
  boostDocument: (id: string) => (/\/(update|patch|weakness)\/|\/(release_note|table_definition)\.html/.test(id) ? 0.2 : 1),
}
const search = {
  provider: 'local' as const,
  options: {
    miniSearch: { options: { tokenize }, searchOptions },
    locales: {
      ja: { translations: { button: { buttonText: '検索' }, modal: { noResultsText: '結果がありませんでした', footer: { selectText: '開く', navigateText: '移動', closeText: '閉じる' } } } },
      vi: { translations: { button: { buttonText: 'Tìm kiếm' }, modal: { noResultsText: 'Không có kết quả' } } },
      zh: { translations: { button: { buttonText: '搜索' }, modal: { noResultsText: '没有结果' } } },
      ko: { translations: { button: { buttonText: '검색' }, modal: { noResultsText: '결과가 없습니다' } } },
      de: { translations: { button: { buttonText: 'Suchen' }, modal: { noResultsText: 'Keine Ergebnisse' } } },
      es: { translations: { button: { buttonText: 'Buscar' }, modal: { noResultsText: 'Sin resultados' } } },
    },
  },
}
// Japanese and Chinese: a section must have all of the words (all of the pairs)
const searchAll = {
  ...search,
  options: { ...search.options, miniSearch: { options: { tokenize }, searchOptions: { ...searchOptions, combineWith: 'AND' as const } } },
}

export default defineConfig({
  srcDir: 'src',
  base,
  title: 'Exment',
  lastUpdated: false,
  // a link to a page that is not there stops the build (ISS02820: no dead links)
  ignoreDeadLinks: process.env.MANUAL_DEAD_LINKS === 'ignore' ? true : 'localhostLinks',
  head: [
    // the same icons as the site (exment.net): without them the browser keeps the old icon of the docsify manual
    ['link', { rel: 'icon', href: '/assets/favicon-32.png', sizes: '32x32' }],
    ['link', { rel: 'icon', href: '/assets/logo-mark.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/assets/apple-touch-icon.png' }],
    ['script', {}, oldUrls.replace('BASE', JSON.stringify(base)).replace('SLUGIFY', () => slugifySource).replace(/MOVED/g, JSON.stringify(moved))],
    ['script', {}, movedPages.replace(/MOVED/g, JSON.stringify(moved))],
  ],
  vite: {
    resolve: {
      // the language menu: a page that is not in a language opens the English one, not a 404
      // (theme/langs.ts in place of the "composables/langs" of the default theme)
      alias: [{ find: /^.*\/composables\/langs(\.js)?$/, replacement: fileURLToPath(new URL('./theme/langs.ts', import.meta.url)) }],
    },
    plugins: [
      {
        // the menus of the default theme use the link as the key of an entry; several languages
        // can open the same English page now, so the key is the name of the language
        name: 'manual-lang-menu-key',
        enforce: 'pre',
        transform(code: string, id: string) {
          if (!/[\\/]theme-default[\\/]components[\\/](VPNavBarTranslations|VPNavScreenTranslations|VPNavBarExtra)\.vue$/.test(id)) {
            return
          }
          if (!code.includes('v-for="locale in localeLinks" :key="locale.link"')) {
            throw new Error('the language menu of VitePress changed: see manual-lang-menu-key in .vitepress/config.mts (' + id + ')')
          }
          return { code: code.replace('v-for="locale in localeLinks" :key="locale.link"', 'v-for="locale in localeLinks" :key="locale.text"'), map: null }
        },
      },
    ],
  },
  markdown: {
    // the tables and notes of the manual are wide: no line numbers
    lineNumbers: false,
    // "{...}" at the end of a line is text in the manual (as "${sum:(table).(column)}"), not attributes
    attrs: { disable: true },
    // ":/" in "http(s)://(URL of Exment)" is text, not a face (":smile:" and the like still work)
    emoji: { shortcuts: {} },
  },
  themeConfig: {
    logo: 'https://exment.net/docs/img/common/exment_logo_side.png',
    siteTitle: false,
    search,
    socialLinks: [{ icon: 'github', link: 'https://github.com/exceedone/exment' }],
    outline: { level: [2, 3] },
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      themeConfig: { nav: backToSite('https://exment.net/en/'), sidebar: sidebar['/'] ?? [], outline: { level: [2, 3], label: 'On this page' } },
    },
    ja: {
      label: '日本語',
      lang: 'ja',
      link: '/ja/',
      themeConfig: {
        search: searchAll,
        nav: backToSite('https://exment.net/'),
        sidebar: sidebar['/ja/'] ?? [],
        outline: { level: [2, 3], label: 'このページの内容' },
        docFooter: { prev: '前のページ', next: '次のページ' },
        returnToTopLabel: '上に戻る',
        sidebarMenuLabel: 'メニュー',
        darkModeSwitchLabel: '表示',
        langMenuLabel: '言語',
      },
    },
    vi: {
      label: 'Tiếng Việt',
      lang: 'vi',
      link: '/vi/',
      themeConfig: { nav: backToSite('https://exment.net/vi/'), sidebar: sidebar['/vi/'] ?? [], outline: { level: [2, 3], label: 'Trong trang này' } },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      themeConfig: { search: searchAll, nav: backToSite('https://exment.net/zh/'), sidebar: sidebar['/zh/'] ?? [], outline: { level: [2, 3], label: '本页内容' } },
    },
    ko: {
      label: '한국어',
      lang: 'ko',
      link: '/ko/',
      themeConfig: { nav: backToSite('https://exment.net/ko/'), sidebar: sidebar['/ko/'] ?? [], outline: { level: [2, 3], label: '이 페이지의 내용' } },
    },
    de: {
      label: 'Deutsch',
      lang: 'de',
      link: '/de/',
      themeConfig: { nav: backToSite('https://exment.net/de/'), sidebar: sidebar['/de/'] ?? [], outline: { level: [2, 3], label: 'Auf dieser Seite' } },
    },
    es: {
      label: 'Español',
      lang: 'es',
      link: '/es/',
      themeConfig: { nav: backToSite('https://exment.net/es/'), sidebar: sidebar['/es/'] ?? [], outline: { level: [2, 3], label: 'En esta página' } },
    },
  },
})
