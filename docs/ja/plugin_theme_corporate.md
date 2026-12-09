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
