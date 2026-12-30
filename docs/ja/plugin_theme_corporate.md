# 企業テーマ（ExmentThemeCorporate・公式プラグイン）
会社のサイトや社内ポータル向けの、サイトの見た目（テーマ）です。無料です。

※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

- 名前：Exment Plugin Theme Corporate（企業）。内部名は `ExmentThemeCorporate`、種類はテーマです。
- ソースコード：[exceedone/exment-plugins（theme-corporate）](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- 開発中です（0.1.0）。

## できること
- 濃い青の色、紺の左のメニュー、アクセントの色の細い線の入った白いヘッダー。
- 会社のフッター：サイトの名前・年・リンク（`theme.json` の `settings.footer_links`）。
- 2 列のログインの画面：左に絵、右に入力。スマホでは、絵は上の帯になります。
- ダークモードでも、テーマの色を保ちます。

## 仕事の流れ
<figure class="dg" data-dg="plugin_theme_corporate" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-gear"></i>システム管理者</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>プラグインを入れる</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-window"></i><div class="dg-t"><b>「外観」で企業を選ぶ</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-pencil"></i><div class="dg-t"><b>色・リンクを直す（必要なら）</b></div></div>
</div></div>
<div class="dg-foot box">色やリンクは、theme.json などを直した zip を入れなおして変えます</div>
<figcaption>仕事の流れ</figcaption>
</figure>

## 動作要件
- Exment 7.3.3 以上。機能の管理で「メニューを業務と管理に分ける」がオン。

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
