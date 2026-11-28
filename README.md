# Exment Manual

The manual of [Exment](https://github.com/exceedone/exment), published at https://exment.net/docs/ .
The pages are Markdown files in `docs/` (English at the top, other languages in `docs/ja/`, `docs/vi/` and so on). [VitePress](https://vitepress.dev/) in `vitepress/` builds them into the site.

## Edit and look at it on your PC

Needs Node.js 22 (the version the CI uses).

```
cd vitepress
npm ci
npm run dev        # http://localhost:5173/docs/ , reloads while you edit
npm run build      # the same build as the CI -> vitepress/.vitepress/dist
npm run preview    # http://localhost:4173/docs/ , the built site
```

- A link to a page that does not exist stops the build. Fix the link (or, only to look, set `MANUAL_DEAD_LINKS=ignore`).
- HTML in a page must be valid for Vue (closed tags). `node prepare.mjs && node check-html.mjs` lists the pages that are not.
- The sidebar comes from `docs/_sidebar.md` (and `docs/<language>/_sidebar.md`).
- More about the build: [vitepress/README.md](vitepress/README.md).

## Pull requests

Send pull requests to `master`. The CI (`.github/workflows/manual.yml`) builds the site on every pull request.

## Publish

**Merging into `master` does not publish the manual.** After the merge, run in Git Bash, on a computer that can reach the exment.net server over SSH (host `exment-xserver`):

```
git checkout master && git pull
sh vitepress/deploy.sh docs     # builds and puts it on https://exment.net/docs/
```

- `deploy.sh docs` keeps the current site on the server (`~/backup_docs_<time>/`) before it replaces it. To try a build first, `sh vitepress/deploy.sh` puts it on https://exment.net/docs-vp/ instead.
- Run it on the day of the merge, so that the published manual does not fall behind.
- Check a page afterwards: `curl -s -o /dev/null -w '%{http_code}' https://exment.net/docs/ja/file_server.html` (200).

## WebAPI reference

The WebAPI reference (`reference/webapi/`) is made with [redoc-cli](https://github.com/Redocly/redoc/tree/master/cli) from the OpenAPI files (edited with [Stoplight Studio](https://stoplight.io/studio/)):

```
redoc-cli bundle reference/webapi/ja/yaml/webapi.v1.yaml -o reference/webapi/ja/webapi.html
redoc-cli bundle reference/webapi/en/yaml/webapi.v1.yaml -o reference/webapi/en/webapi.html
```

---

## 日本語

[Exment](https://github.com/exceedone/exment) のマニュアルです（https://exment.net/docs/ ）。ページは `docs/` の Markdown で、`vitepress/` の VitePress がサイトにします。

- 手元で見る：`cd vitepress && npm ci && npm run dev`（http://localhost:5173/docs/ ）。CI と同じビルドは `npm run build`
- リンク切れと、Vue が読めない HTML（閉じタグのまちがいなど）があると、ビルドが止まります
- Pull Request は `master` に出します。CI がビルドを確かめます
- **マージしただけでは公開されません。** マージしたら、その日のうちに Git Bash で `sh vitepress/deploy.sh docs` を動かします（exment.net のサーバーに SSH で入れる PC で）。前のサイトはサーバーの `~/backup_docs_<日時>/` に残ります
