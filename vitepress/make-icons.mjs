// The icons of the diagrams and the home pages (.vitepress/theme/icons.css).
// Drawn here by hand on a 24 x 24 grid (lines of width 2, round ends); nothing is downloaded.
// Each icon is a CSS mask, so it takes the colour of its place and works in the dark mode.
//
//   node make-icons.mjs      (after an icon is added or changed)
//
// In a page:  <i class="dg-i i-table"></i>
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const icons = {
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10"/>',
  column: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
  form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8"/><rect x="12" y="15.5" width="4.5" height="2.5" rx="1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  kanban: '<rect x="3" y="4" width="5" height="14" rx="1.5"/><rect x="9.5" y="4" width="5" height="9" rx="1.5"/><rect x="16" y="4" width="5" height="16" rx="1.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8.5 16v-4M12.5 16V8M16.5 16v-6"/>',
  data: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-4 3.6-6 7.5-6s6.900 2 7.500 6"/>',
  users: '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.5-3.500 3-5.500 6.500-5.500s6 2 6.500 5.500"/><path d="M15.500 5.200a3.500 3.500 0 0 1 0 6.600M18 14.800c2 .7 3.200 2.500 3.500 5.200"/>',
  org: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  shield: '<path d="M12 3l7.500 3v5.500c0 4.500-3 8-7.500 9.500-4.500-1.500-7.500-5-7.500-9.500V6z"/><path d="M8.800 12l2.300 2.300 4.200-4.600"/>',
  key: '<circle cx="8" cy="15" r="4.500"/><path d="M11.300 11.700L20 3M16 7l3 3M13.500 9.500l2 2"/>',
  lock: '<rect x="4.500" y="10.500" width="15" height="10.500" rx="2"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2.500"/>',
  bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l2 2H4z"/><path d="M10 21h4M12 3v2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7l8.500 6.500L20.500 7"/>',
  chat: '<path d="M4 5.500h16a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6.500a1 1 0 0 1 1-1z"/><path d="M8 10h8M8 13.500h5"/>',
  flow: '<rect x="3" y="3.500" width="7" height="5" rx="1.500"/><rect x="14" y="15.500" width="7" height="5" rx="1.500"/><path d="M10 6h5.500a2 2 0 0 1 2 2v7.500M15 12.500l2.500 3 2.500-3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.800 2.800L16.200 9.300"/>',
  back: '<path d="M9 7L4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 5 5v1"/>',
  file: '<path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  folder: '<path d="M3 6.500a1.500 1.500 0 0 1 1.500-1.500H9l2.500 3h8A1.500 1.500 0 0 1 21 9.500V18a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18z"/>',
  zip: '<rect x="3.500" y="4" width="17" height="5" rx="1.500"/><path d="M5 9v9.500a1.500 1.500 0 0 0 1.500 1.500h11a1.500 1.500 0 0 0 1.500-1.500V9M9.500 13.500h5"/>',
  download: '<path d="M12 3.500v11M7.500 10.500l4.500 4.500 4.500-4.500M4 19.500h16"/>',
  upload: '<path d="M12 15.500V4M7.500 8.500L12 4l4.500 4.500M4 19.500h16"/>',
  restore: '<path d="M4 12a8 8 0 1 0 2.600-5.900"/><path d="M4 4.500V9h4.500M12 8v4.500l3 2"/>',
  update: '<path d="M20 12a8 8 0 0 1-14.300 4.900M4 12a8 8 0 0 1 14.300-4.900"/><path d="M19 3v4.500h-4.500M5 21v-4.500h4.500"/>',
  cloud: '<path d="M7 18.500a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 18 10.500a4 4 0 0 1-.5 8z"/>',
  server: '<rect x="3.500" y="4" width="17" height="7" rx="1.500"/><rect x="3.500" y="13" width="17" height="7" rx="1.500"/><path d="M7 7.500h.01M7 16.500h.01M11 7.500h6M11 16.500h6"/>',
  box: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>',
  terminal: '<rect x="3" y="4.500" width="18" height="15" rx="2"/><path d="M7 9.500l3 2.500-3 2.500M12.500 15h4.500"/>',
  plug: '<path d="M9 3v5M15 3v5M6.500 8h11v3.500a5.500 5.500 0 0 1-11 0zM12 17v4"/>',
  puzzle: '<path d="M9 4.500h2.200a2 2 0 1 1 3.600 0H19v4.700a2 2 0 1 0 0 3.600V19.500H4.500v-4.200a2 2 0 1 0 0-3.600V4.500z"/>',
  code: '<path d="M8.500 7L3.500 12l5 5M15.500 7l5 5-5 5M13.500 5l-3 14"/>',
  ai: '<rect x="5" y="8" width="14" height="11" rx="2.500"/><path d="M12 8V4.500M9.500 13h.01M14.500 13h.01M9.500 16h5M2.500 12.500v3M21.500 12.500v3"/><circle cx="12" cy="3.500" r="1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.800 2.700 4 5.600 4 9s-1.200 6.300-4 9c-2.800-2.700-4-5.600-4-9s1.200-6.300 4-9z"/>',
  link: '<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3a4.500 4.500 0 0 0-6.400-6.400l-1 1"/><path d="M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/>',
  search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  gantt: '<path d="M4 4v16h16"/><path d="M8 7.500h6M11 12h6M14 16.500h5"/>',
  gear: '<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',
  rocket: '<path d="M13 4.500c3-1.500 5.500-1.500 7.500-1 .5 2 .5 4.500-1 7.500L13 17.500 6.500 11z"/><path d="M6.500 11L3 12l3-4.500 3.500-.5M13 17.500L12 21l4.500-3 .5-3.500M15 9h.01M5 16c-1 1-1.500 2.500-1.500 4.500C5.500 20.500 7 20 8 19"/>',
  book: '<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500z"/><path d="M4 20.500A2.500 2.500 0 0 0 6.500 21H20v-3M8.500 7.500h7M8.500 11h5"/>',
  wrench: '<path d="M14.500 6.500a4.500 4.500 0 0 0-5.900 5.600L3.500 17.200v3.300h3.300l5.100-5.100a4.500 4.500 0 0 0 5.600-5.900l-3 3-2.500-.5-.5-2.500z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.500l3.500 2"/>',
  phone: '<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M10.500 18h3"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8.500h18M6 6.300h.01M8.500 6.300h.01"/>',
  eye: '<path d="M2.500 12C4.500 7.500 8 5.500 12 5.500s7.500 2 9.500 6.500c-2 4.500-5.500 6.500-9.500 6.500S4.500 16.500 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  pencil: '<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500z"/><path d="M14.500 6l3 3"/>',
  import: '<path d="M12 3v10M8 9.500l4 4 4-4"/><path d="M4 14v4.500A1.500 1.500 0 0 0 5.500 20h13a1.500 1.500 0 0 0 1.500-1.500V14"/>',
  share: '<circle cx="6" cy="12" r="2.500"/><circle cx="17.500" cy="5.500" r="2.500"/><circle cx="17.500" cy="18.500" r="2.500"/><path d="M8.200 10.800l7.100-4M8.200 13.200l7.100 4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.300 9.300a2.800 2.800 0 1 1 4.200 2.400c-.9.600-1.500 1.200-1.500 2.300M12 17.300h.01"/>',
  flag: '<path d="M5 21V4M5 4.500h12l-2.500 4 2.500 4H5"/>',
  star: '<path d="M12 3.500l2.600 5.300 5.900.9-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.300-4.100 5.900-.9z"/>',
  login: '<path d="M14 4h4.500A1.500 1.500 0 0 1 20 5.500v13a1.500 1.500 0 0 1-1.500 1.500H14M3.500 12h11M10.500 8l4 4-4 4"/>',
  idcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.500" cy="11" r="2"/><path d="M5.500 16c.5-1.500 1.500-2 3-2s2.500.5 3 2M14.500 10h4M14.500 13.500h3"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.500v7l6-3.500z"/>',
  home: '<path d="M3.500 11.500L12 4l8.500 7.500M6 10v9.500h12V10M10 19.500v-5h4v5"/>',
  warn: '<path d="M12 4l9 15.500H3z"/><path d="M12 10v4.500M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500h.01"/>',
  arrow: '<path d="M5 12h14M13.500 6.500L19 12l-5.500 5.500"/>',
}

const head = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E"
const tail = '%3C/svg%3E")'
const enc = (s) => s.replace(/"/g, "'").replace(/</g, '%3C').replace(/>/g, '%3E').replace(/#/g, '%23')

let css = '/* Made by make-icons.mjs: do not edit here. */\n'
for (const [name, body] of Object.entries(icons)) {
  css += `.i-${name}{--i:${head}${enc(body)}${tail}}\n`
}
writeFileSync(fileURLToPath(new URL('./.vitepress/theme/icons.css', import.meta.url)), css)
console.log(Object.keys(icons).length + ' icons')
