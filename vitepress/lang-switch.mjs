// The language menu: which language of a page it opens.
// The default menu of VitePress only changes the language in the URL ("/ja/page" -> "/zh/page"),
// so a page that is not translated gave a 404. Here: the page in that language when there is one;
// when not, the English one; when not, the Japanese one; when not, the top of that language.
// Used by .vitepress/theme/langs.ts (the menu) and check-dist.mjs (the check of the built site).

// the languages to try when the page is not in the language of the menu ("root" is English)
export const FALLBACK = ['root', 'ja']

// have: the languages that have the page (undefined: all of them); from: the language of the
// page that is read; to: the language of the menu. The language to open, or null (the top of "to").
export function switchLocale(have, from, to) {
  if (!have || have.includes(to)) {
    return to
  }
  const lang = FALLBACK.find((l) => have.includes(l))
  // when that is the page that is read itself (the menu would do nothing): the top of "to"
  return lang && lang !== from ? lang : null
}

// lang-pages.json ({ "root ja": ["release_note", ...] }, made by prepare.mjs) as page -> languages
export function pageLocales(partial) {
  const have = {}
  for (const [langs, pages] of Object.entries(partial)) {
    for (const page of pages) {
      have[page] = langs.split(' ')
    }
  }
  return have
}
