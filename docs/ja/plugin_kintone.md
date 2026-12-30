# kintone 連携（ExmentKintone・公式プラグイン）
kintone のアプリのレコードを、Exment のテーブルに、決まった時間に取りこむプラグインです（[データ同期](/ja/sync)のコネクタ）。kintone から Exment への乗り換えにも使えます。無料です。

※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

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
<figure class="dg" data-dg="plugin_kintone" role="group" aria-label="はじめて設定するときの流れ">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-cloud"></i>kintone</div><div class="dg-row">
<div class="dg-node c-teal sm main"><i class="dg-i i-key"></i><div class="dg-t"><b>API トークンを用意する</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Exment</div><div class="dg-row">
<div class="dg-node c-blue sm"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>プラグインを入れデータ同期をオン</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-link"></i><div class="dg-t"><b>kintone の接続を作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-table"></i><div class="dg-t"><b>アプリからテーブルを作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-update"></i><div class="dg-t"><b>テスト実行 → 今すぐ同期</b></div></div>
</div></div>
<figcaption>はじめて設定するときの流れ</figcaption>
</figure>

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
