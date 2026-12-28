# The manual with VitePress (ISS02820)

The pages stay in `../docs` (Markdown). This folder builds them with VitePress; https://exment.net/docs/ is this site (since 2026-11-22, it replaced docsify).

```
cd vitepress
npm install
npm run build      # prepare.mjs, then vitepress build -> .vitepress/dist, then check-dist.mjs
npm run preview    # http://localhost:4173/docs/
```

- `prepare.mjs` copies `../docs` to `src/` and changes the following on the way:
  - `README.md` becomes `index.md`.
  - `page?id=heading` becomes `page#heading`.
  - `{{` outside code is escaped.
  - A `<script>` in a page is left out. The zip link of the install page gets the time of the build instead.
  - `_sidebar.md` becomes the sidebar. An item with items under it (two more spaces) is closed until it is opened. `* 【name】` is a name without a page.
- `overlay/tasks.json`: the "what you want to do" group at the top of the sidebar, closed (vi). The home pages of ja and en have it as cards, one for each of the 9 parts of the manual.
- The old URLs (`/docs/#/ja/page?id=heading`) are sent to the new page and heading by a script in the head.
- A link to a page that is not there stops the build (`localhost` links are allowed). Set `MANUAL_DEAD_LINKS=ignore` to build anyway.
- The search is the local search of VitePress. `tokenize` in `.vitepress/config.mts` cuts Japanese and Chinese into pairs of characters, so that a word in the middle of a sentence is found.
- `check-html.mjs` lists the pages whose HTML Vue cannot read.
- The language menu opens the same page in the other language. A page that is not translated opens the English one (when there is none, the Japanese one; when none, the top of that language), not a 404. `prepare.mjs` writes the pages that are not in every language to `.vitepress/lang-pages.json`; `lang-switch.mjs` has the rule; `.vitepress/theme/langs.ts` is the menu.
- `check-dist.mjs` (the last step of `npm run build`) reads the built HTML and stops on a link that opens nothing, the language menu included.
- The base path is `/docs/`. Change it with `MANUAL_BASE`.
- `.vitepress/theme/`: the default theme, with the classes the pages use (`red`, `small`, `tile`, `row`, `col-sm-*` and others, from `docs/docs.css`).
- The look (`.vitepress/theme/manual.css`): the blue of exment.net, the fonts of the reader's machine (nothing is downloaded), headings, numbered lists as steps, notes, tables, the frame of pictures, light and dark. `manualLook` in `.vitepress/config.mts` adds to the pages while they are built:
  - a picture alone in a paragraph is a `<figure class="shot">`; its alt text is the caption when it has 16 characters or more.
  - a paragraph that starts with `※` or `Note:` is a note; a quote (`>`) is a note with a frame.
  - `**1. Title**` alone in a paragraph is the title of a step.
- Diagrams. There are two kinds, in the same colours:
  - `<figure class="dg">`: boxes of the page (HTML and CSS), written in the page itself. A row turns into a column on a narrow page and the arrows point down; the text is found by the search. The parts: `dg-row`, `dg-col`, `dg-group` (`dg-title`), `dg-node` (`dg-t` with `<b>` and `<small>`; `main`, `ghost`, `sm`, `h`, `v`), `dg-arrow` (`both`, `back`, `down`), `dg-two`, `dg-chips`, `dg-foot`, and the colours `c-blue` (Exment), `c-teal` (people, the way in), `c-green` (the result), `c-amber` (take care, a condition), `c-violet` (programs, AI, plugins), `c-gray` (other things). No blank line inside a figure.
  - `<svg class="flow">` (the older ones): the build puts each in `<figure class="dgx">` with its `aria-label` under it. On a phone it scrolls sideways, or `flow-tall` takes its place when the page has one.
  - Icons: `<i class="dg-i i-table"></i>`. They are drawn in `make-icons.mjs` (run `node make-icons.mjs` after a change; it writes `.vitepress/theme/icons.css`).
- CI (`.github/workflows/manual.yml`) builds it on every pull request. The site is kept as the artifact `manual-site`.

## Publish (run it yourself, in Git Bash)
```
sh vitepress/deploy.sh docs     # https://exment.net/docs/ (the current files are kept in ~/backup_docs_<time>/ first)
sh vitepress/deploy.sh          # https://exment.net/docs-vp/ (to try a build)
```
