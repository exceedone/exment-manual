# 企業テーマ（ExmentThemeCorporate・公式プラグイン）
会社のサイトや社内ポータル向けの、サイトの見た目（テーマ）です。無料です。

- 名前：Exment Plugin Theme Corporate（企業）。内部名は `ExmentThemeCorporate`、種類はテーマです。
- ソースコード：[exceedone/exment-plugins（theme-corporate）](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- 開発中です（0.1.0）。

## できること
- 濃い青の色、紺の左のメニュー、アクセントの色の細い線の入った白いヘッダー。
- 会社のフッター：サイトの名前・年・リンク（`theme.json` の `settings.footer_links`）。
- 2 列のログインの画面：左に絵、右に入力。スマホでは、絵は上の帯になります。
- ダークモードでも、テーマの色を保ちます。

## 仕事の流れ
<svg class="flow" viewBox="0 0 760 122" role="img" aria-label="仕事の流れ">
<title>プラグインを入れる → 「外観」で企業を選ぶ → 色・リンクを直す（必要なら）</title>
<defs><marker id="nf2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">システム</text>
<text class="left" x="18" y="56">管理者</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">プラグインを</text>
<text x="235" y="56" style="font-size:13px">入れる</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">「外観」で</text>
<text x="415" y="56" style="font-size:13px">企業を選ぶ</text>
<path class="line" marker-end="url(#nf2)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">色・リンクを</text>
<text x="595" y="56" style="font-size:13px">直す（必要なら）</text>
<path class="line" marker-end="url(#nf2)" d="M490 47H518"/>
<text class="sub" x="380" y="108">色やリンクは、theme.json などを直した zip を入れなおして変えます</text>
</svg>

## 動作要件
- Exment 7.3.3 以上。機能の管理で「サイトのデザイン」がオン。

## 入れ方
1. プラグインを入れます（[公式プラグインとパックの一覧](/ja/plugin_official)）。
2. 「外観」で「企業 (Corporate)」を選びます。

## 変えられること
| ファイル | 中身 |
| --- | --- |
| `theme.json` | もとのテーマ（standard）、色（`variables`）、スタイルシート（`css`）、フッターのリンク（`settings`） |
| `views/admin/partials/footer.blade.php` | 会社のフッター |
| `assets/corporate.css` | ヘッダー・左のメニュー・フッター・ログインの画面 |
| `assets/login.svg` | ログインの画面の絵 |

色やリンクを会社に合わせるときは、これらを直した zip を入れなおします。

## 関連項目
- [公式プラグインとパックの一覧](/ja/plugin_official)
