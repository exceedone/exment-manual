# kintone 連携（ExmentKintone・公式プラグイン）
kintone のアプリのレコードを、Exment のテーブルに、決まった時間に取りこむプラグインです（[データ同期](/ja/sync)のコネクタ）。kintone から Exment への乗り換えにも使えます。無料です。

- 名前：Exment Plugin kintone 連携。内部名は `ExmentKintone` です。
- ソースコード：[exceedone/exment-plugins（kintone）](https://github.com/exceedone/exment-plugins/tree/main/kintone)
- 開発中です（0.1.0）。

## できること
- アプリのレコードを、Exment のテーブルに取りこみます。前回から変わったものだけ（更新日時とレコード番号で）を取りこみます。
- 添付ファイルは、データの添付ファイルになります。ユーザーは、ログイン名（メールアドレス）で合わせます。
- プラグインの画面で、アプリの定義から Exment のテーブル（項目ごとの列・選択肢・必須）と、項目の対応がそろったマッピングを作れます。

まだできないこと：レコードの中の表（サブテーブル）、関連レコード、プロセス管理、一覧と権限の写し、Exment から kintone へ送ること。

## 向いている会社
- kintone のデータを、ほかの Exment のデータと一緒に集計したい・見せたいところ。
- kintone から Exment へ乗り換えるので、データを移したいところ。

## 何がどちら向きに同期されるか
| kintone | 向き | Exment |
| --- | --- | --- |
| アプリのレコード | → | 選んだテーブルの行 |
| 添付ファイル | → | 行の添付ファイル |
| ユーザー（ログイン名） | → | ユーザーの列（メールアドレスで合わせる。いないときは空） |

Exment から kintone へは、何も書きません。

## 動作要件
- Exment 7.3.0 以上。機能の管理で「データ同期」がオン。
- サーバーから kintone のサブドメインへ https でつながること。

## 設定
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="はじめて設定するときの流れ">
<title>API トークンを用意する → プラグインを入れデータ同期をオン → kintone の接続を作る → アプリからテーブルを作る → テスト実行 →今すぐ同期</title>
<defs><marker id="kic1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">kintone</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">API トークンを</text>
<text x="224" y="56" style="font-size:13px">用意する</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">プラグインを入れ</text>
<text x="222" y="134" style="font-size:13px">データ同期をオン</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">kintone の</text>
<text x="378" y="134" style="font-size:13px">接続を作る</text>
<path class="line" marker-end="url(#kic1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">アプリから</text>
<text x="532" y="134" style="font-size:13px">テーブルを作る</text>
<path class="line" marker-end="url(#kic1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">テスト実行 →</text>
<text x="688" y="134" style="font-size:13px">今すぐ同期</text>
<path class="line" marker-end="url(#kic1)" d="M595 125H623"/>
<path class="line" marker-end="url(#kic1)" d="M224 72V86H222V98"/>
</svg>

1. プラグインを入れ、「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で「データ同期」をオンにします。
2. 「データ同期」→「kintone」で接続を作ります。サブドメイン・アプリの ID と、API トークン（アプリごと、カンマで区切る）か、ユーザーのログイン名とパスワードを入れて、［接続テスト］を押します。
3. このプラグインの画面（`/plugins/exment_kintone`）でアプリからテーブルを作るか、「データ同期」で今あるテーブルにマッピングを足します。プラグインで作ったマッピングは、自動の同期がオフです。
4. ［テスト実行］→［今すぐ同期］→ マッピングの自動の同期をオンにします。

## 間隔・ぶつかったとき・消したとき・止め方
データ同期の決まりのとおりです（[データ同期](/ja/sync)）。
- 間隔は、マッピングの「○ 分ごと」。すぐ動かすときは［今すぐ同期］。
- kintone で削除したレコードは、マッピングの設定によって、印だけ付けるか、Exment のデータも削除します（ゴミ箱へ）。
- 止めるときは、マッピングの自動の同期をオフにします。結果とエラーは、データ同期の画面で見ます。

## 鍵と権限
- API トークンには、そのアプリの「レコード閲覧」の権限が要ります。
- 鍵の値は Exment が暗号化して保存し、画面とログには出しません。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 接続できない | サブドメイン・アプリの ID・API トークン。サーバーから kintone へ https でつながるか |
| ユーザーの列が空になる | kintone のログイン名（メールアドレス）と同じユーザーが Exment にいるか |
| サブテーブルが取りこまれない | まだできません |

## 関連項目
- [データ同期](/ja/sync)
- [公式プラグインとパックの一覧](/ja/plugin_official)
