# freee（ExmentFreee・公式プラグイン）
freee 会計と Exment の[営業パック](/ja/feature_sales)を、[データ同期](/ja/sync)でつなぐプラグインです（Exment 7.3.1 以降）。取引先・品目をやりとりし、請求書を売上の取引として送って、入金の状態を取りこみます。無料です。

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
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="はじめて設定するときの流れ">
<title>アプリを作る（コールバック URL） → freee 会計の接続を作る → ［接続］で事業所を選ぶ → 対応を作る → テストして［送信］</title>
<defs><marker id="frc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">freee</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">アプリを作る</text>
<text x="224" y="56" style="font-size:13px">（コールバック URL）</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">freee 会計の</text>
<text x="222" y="134" style="font-size:13px">接続を作る</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">［接続］で</text>
<text x="378" y="134" style="font-size:13px">事業所を選ぶ</text>
<path class="line" marker-end="url(#frc1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="125">対応を作る</text>
<path class="line" marker-end="url(#frc1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">テストして</text>
<text x="688" y="134" style="font-size:13px">［送信］</text>
<path class="line" marker-end="url(#frc1)" d="M595 125H623"/>
<path class="line" marker-end="url(#frc1)" d="M224 72V86H222V98"/>
</svg>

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
