# freee（ExmentFreee・公式プラグイン）
freee 会計と Exment の[営業パック](/ja/feature_sales)を、[データ同期](/ja/sync)でつなぐプラグインです（Exment 7.3.1 以降）。取引先・品目をやりとりし、請求書を売上の取引として送って、入金の状態を取りこみます。無料です。

※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

- 内部名は `ExmentFreee` です。
- ソースコード：[exceedone/exment-plugins（freee）](https://github.com/exceedone/exment-plugins/tree/main/freee)
- 開発中です（0.1.0）。

## 何がどちら向きに同期されるか
| freee 会計 | Exment（営業パック） | 取りこみ（freee → Exment） | 送信（Exment → freee） |
| --- | --- | --- | --- |
| 取引先 | 顧客 | する（顧客かもしれない取引先は「確認待ち」） | 作る、そのあとは更新 |
| 品目 | 品目 | する（freee は名前だけを持つ） | 作る、そのあとは更新 |
| 取引（収入） | 請求書 | Exment から送った取引の入金の状態（決済済み → 入金済み、一部 → 一部入金） | 請求書を売上の取引として送る。決済されるまでは更新 |

- 送信は、人がテストして［送信］を押したときだけです。
- freee を変えるのは、取引先・品目・取引を作る・更新するときだけです。入金の登録や削除はしません。
- 取引の勘定科目は「売上高」です。税区分は、会社の税区分（課税売上 10%・軽減 8%）から決めます。

## 向いている会社
- 見積・請求は Exment の営業パックで作り、会計は freee でしている会社。請求書の二重入力をなくしたいところ。

## 動作要件
- Exment 7.3.1 以上。機能の管理で「データ同期」と「営業（CRM・SFA）」がオン。

## 設定
<figure class="dg" data-dg="plugin_freee" role="group" aria-label="はじめて設定するときの流れ">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-cloud"></i>freee</div><div class="dg-row">
<div class="dg-node c-teal sm main"><i class="dg-i i-window"></i><div class="dg-t"><b>アプリを作る</b><small>（コールバック URL）</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Exment</div><div class="dg-row">
<div class="dg-node c-blue sm"><i class="dg-i i-link"></i><div class="dg-t"><b>freee 会計の接続を作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-org"></i><div class="dg-t"><b>［接続］で事業所を選ぶ</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flow"></i><div class="dg-t"><b>対応を作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-upload"></i><div class="dg-t"><b>テストして［送信］</b></div></div>
</div></div>
<figcaption>はじめて設定するときの流れ</figcaption>
</figure>

1. freee アプリストアの開発者の画面でアプリを作ります（権限：読み書き）。コールバック URL は、データ同期の接続の画面に出る「コールバック URL」（例：`https://（サイト）/sync/oauth/callback/freee`）です。
2. 「データ同期」で、つなぎ先「freee 会計」の接続を作り、Client ID と Client Secret を入れます。
3. ［接続］を押して、freee で事業所を選びます。事業所の ID は自動で入ります。
4. プラグインの画面で［対応を作る］を押します。

## ぶつかったとき・消したとき
- 顧客かもしれない取引先（名前が同じなど）は、自動でまとめず「確認待ち」に入れます。人が選んで保存すると、次の同期で書きこみます。
- freee のデータは消しません。

## 間隔・止め方・ログ
データ同期の決まりのとおりです（[データ同期](/ja/sync)）。

## 鍵と権限
- トークンは、接続の中に暗号化して保存します。freee が毎回新しくするリフレッシュトークンも、そのたびに保存しなおします。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 入金の状態が変わらない | Exment から送った請求書（取引）だけが対象です |
| 取引先が取りこまれない | 「確認待ち」に残っていないか |

## 関連項目
- [データ同期](/ja/sync)
- [営業（CRM・SFA）](/ja/feature_sales)
