// The language menu (in place of the "composables/langs" of the default theme: the alias in config.mts).
// The same as the default one, but a page that is not in a language opens the English one
// (lang-switch.mjs) instead of a 404.
import { computed } from 'vue'
import { useData } from 'vitepress'
import { pageLocales, switchLocale } from '../../lang-switch.mjs'
// the pages that are not in every language, made by prepare.mjs
import partial from '../lang-pages.json'

const have: Record<string, string[]> = pageLocales(partial)

export function useLangs({ correspondingLink = false } = {}) {
  const { site, localeIndex, page, theme, hash } = useData()
  const top = (key: string) => site.value.locales[key]?.link || (key === 'root' ? '/' : `/${key}/`)
  const currentLang = computed(() => ({
    label: site.value.locales[localeIndex.value]?.label,
    link: top(localeIndex.value),
  }))
  const localeLinks = computed(() =>
    Object.entries(site.value.locales).flatMap(([key, value]) => {
      if (currentLang.value.label === value.label) {
        return []
      }
      let link = top(key)
      if (correspondingLink && theme.value.i18nRouting !== false && !page.value.isNotFound) {
        // "ja/patch/comma.md" -> "patch/comma"
        const name = page.value.relativePath.slice(currentLang.value.link.length - 1).replace(/\.md$/, '')
        const lang = switchLocale(have[name], localeIndex.value, key)
        if (lang) {
          const file = name.replace(/(^|\/)index$/, '$1')
          const ext = file === '' || file.endsWith('/') || site.value.cleanUrls ? '' : '.html'
          link = top(lang).replace(/\/$/, '') + '/' + file + ext + hash.value
        }
      }
      return { text: value.label, link }
    }),
  )
  return { localeLinks, currentLang }
}
