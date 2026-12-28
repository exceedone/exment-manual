// The default theme of VitePress, with the classes the pages of the manual use
// (docs/docs.css of the docsify site, and the grid of its Bootstrap as far as the pages use it).
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { useRoute } from 'vitepress'
import { nextTick, onMounted, watch } from 'vue'
import mediumZoom from 'medium-zoom'
import './manual.css'
import './icons.css'

// The screenshots open larger on a click (and close on a click, Esc or scroll).
// Only the images in the text of a page; not one in a link (it keeps its link),
// not one marked data-no-zoom, and not a small one such as an icon.
const ZOOMABLE = '.vp-doc img:not(a img):not([data-no-zoom])'
const MIN_WIDTH = 120

// The videos start muted (<video muted playsinline controls>); a button over each one says it has
// sound, and turns the sound on and plays it. Gone once the sound is on (the button or the
// player's own controls). The same as on exment.net (assets/video-sound.js).
const SOUND_LABEL: Record<string, string> = {
  ja: '音声あり（押すと音が出ます）',
  en: 'Sound on — press for sound',
  vi: 'Có âm thanh — bấm để nghe',
  zh: '有声音（点击播放声音）',
  ko: '소리 있음 (누르면 소리가 나옵니다)',
  de: 'Mit Ton — drücken für Ton',
  es: 'Con sonido — pulse para oírlo',
}
function addSoundButtons() {
  if (typeof document === 'undefined') return
  const lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase()
  const label = SOUND_LABEL[lang] || SOUND_LABEL.en
  document.querySelectorAll<HTMLVideoElement>('.vp-doc video').forEach((v) => {
    if (v.dataset.soundButton || !(v.muted || v.hasAttribute('muted'))) return
    v.dataset.soundButton = '1'
    let box = v.parentElement as HTMLElement
    if (!box.classList.contains('video-sound-box')) {
      box = document.createElement('span')
      box.className = 'video-sound-box'
      v.parentNode?.insertBefore(box, v)
      box.appendChild(v)
    }
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'video-sound'
    b.innerHTML = '<span aria-hidden="true">🔊</span> '
    b.appendChild(document.createTextNode(label))
    box.appendChild(b)
    const done = () => b.remove()
    b.addEventListener('click', () => {
      v.muted = false
      if (v.volume === 0) v.volume = 1
      v.play().catch(() => {})
      done()
      v.focus()
    })
    v.addEventListener('volumechange', () => { if (!v.muted && v.volume > 0) done() })
  })
}

export default {
  extends: DefaultTheme,
  setup() {
    const route = useRoute()
    const zoom = typeof window === 'undefined'
      ? null
      : mediumZoom({ margin: window.innerWidth < 640 ? 8 : 24, background: 'var(--vp-c-bg)' })

    const attach = (img: HTMLImageElement) => {
      if (img.naturalWidth >= MIN_WIDTH) {
        img.classList.add('zoomable')
        zoom?.attach(img)
      }
    }
    const refresh = () => {
      if (!zoom) return
      zoom.close()
      zoom.detach()
      document.querySelectorAll<HTMLImageElement>(ZOOMABLE).forEach((img) => {
        if (img.complete) attach(img)
        else img.addEventListener('load', () => attach(img), { once: true })
      })
    }

    onMounted(() => { refresh(); addSoundButtons() })
    watch(() => route.path, () => nextTick(() => { refresh(); addSoundButtons() }))
  },
} satisfies Theme
