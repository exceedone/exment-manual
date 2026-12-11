# Misoca 取りこみ（ExmentMisoca・公式プラグイン）
Misoca の取引先・品目・見積書・請求書・納品書を、Exment の[営業パック](/ja/feature_sales)のテーブルに取りこむプラグインです（[データ同期](/ja/sync)のコネクタ）。Exment 7.3.1 以降は、Exment の取引先・品目・帳票を Misoca に送ることもできます。無料です。

- 名前：Exment Plugin Misoca 取りこみ。内部名は `ExmentMisoca` です。
- ソースコード：[exceedone/exment-plugins（misoca）](https://github.com/exceedone/exment-plugins/tree/main/misoca)
- 開発中です（0.1.0）。本物の Misoca での確かめは、これからです。

## 何がどちら向きに同期されるか
| Misoca | 向き | Exment（営業パック） |
| --- | --- | --- |
| 取引先 | ⇄ | 顧客 |
| 品目 | ⇄ | 品目 |
| 見積書 | ⇄ | 見積＋見積明細 |
| 請求書（ゴミ箱のもの以外、処理済みも） | ⇄ | 請求書＋請求明細 |
| 納品書 | ⇄ | 納品書＋納品明細 |
| 領収書 | — | 取りこめません（Misoca に API がありません） |

- 取りこみ（Misoca → Exment）は、決まった間隔か［今すぐ同期］で動きます。送信（Exment → Misoca）は、人が確かめて［送信］を押したときだけです。
- 番号・日付・件名・備考は Misoca のままです。番号を入れて保存するので、Exment の番号は振られません。
- 税率は、Misoca の税区分（10%・軽減 8%・8%・5%・対象外）から決めます。
- 明細の金額と帳票の小計・消費税・合計は、Exment が保存のときに計算します。Misoca の合計と違うときは記録に残します（取りこみは止めません）。
- 元の PDF を、帳票の添付に「Misoca_番号.pdf」で残します。

## 向いている会社
- Misoca で見積・請求をしていて、顧客・案件の管理は Exment でしたいところ。

## 動作要件
- Exment 7.3.1 以上（データ同期と、営業パックの帳票のテーブル）。機能の管理で「データ同期」と「営業（CRM・SFA）」がオン。

## 設定
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="はじめて設定するときの流れ">
<title>アプリを登録（コールバック URL） → Misoca の接続を作る → ［接続］で許可する → 取りこみの対応を作る → 取引先 → 品目 →帳票の順に</title>
<defs><marker id="mic1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Misoca</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">アプリを登録</text>
<text x="224" y="56" style="font-size:13px">（コールバック URL）</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Misoca の</text>
<text x="222" y="134" style="font-size:13px">接続を作る</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">［接続］で</text>
<text x="378" y="134" style="font-size:13px">許可する</text>
<path class="line" marker-end="url(#mic1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">取りこみの</text>
<text x="532" y="134" style="font-size:13px">対応を作る</text>
<path class="line" marker-end="url(#mic1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">取引先 → 品目 →</text>
<text x="688" y="134" style="font-size:13px">帳票の順に</text>
<path class="line" marker-end="url(#mic1)" d="M595 125H623"/>
<path class="line" marker-end="url(#mic1)" d="M224 72V86H222V98"/>
</svg>

1. Misoca の画面（アプリケーション）で、アプリを登録します。コールバック URL は、データ同期の接続の画面に出る「コールバック URL」（例：`https://（サイト）/sync/oauth/callback/misoca`）です。
2. 「データ同期」で、つなぎ先「Misoca」の接続を作り、アプリケーション ID とシークレットを入れます。
3. 接続の画面の［接続］を押して、Misoca の画面で許可します。取りこむだけなら読むだけ（`read`）、送信も使うなら `read write` にします。
4. プラグインの画面（`/plugins/exment_misoca`）で［取りこみの対応を作る］を押します。取引先・品目・見積書・請求書・納品書の 5 つのマッピングができます（自動の同期はオフ）。
5. まず［テスト実行］で件数を見てから、取引先 → 品目 → 帳票の順に取りこみます。

## ぶつかったとき
- 取引先と顧客は、まず Misoca の ID のつながりで合わせます。
- つながりがなく、同じ名前（か登録番号）の顧客がすでにあるときは、**自動でまとめません**。プラグインの画面の「確かめてほしい取引先」に出るので、「その顧客にする」（顧客の今の値はそのまま、空の欄だけ埋める）か「新しい顧客にする」を選びます。
- 取引先がまだ決まっていない帳票は飛ばして、記録に残します。決めたあとで流すと取りこみます。
- 何回流しても重なりません。Misoca で変わったものだけを書きなおします。

## 間隔・消したとき・止め方・ログ
データ同期の決まりのとおりです（[データ同期](/ja/sync)）。Misoca は 1 分に 30 回までにしてあり、呼びすぎ（429）のときは Misoca の言う秒数だけ待ちます。

## 鍵と権限
- アプリケーション ID・シークレット・トークンは、データ同期が暗号化して保存し、画面とログには出しません。
- コールバックは、ログインしているシステム管理者だけが使えます。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 帳票が取りこまれない | その取引先が「確かめてほしい取引先」で決まっているか |
| 合計が Misoca と違う | Exment の計算（税率ごとに端数を処理）で保存します。記録に残るので、元の PDF と見比べます |
| 領収書がない | Misoca に API がないので、取りこめません |

## 関連項目
- [データ同期](/ja/sync)
- [営業（CRM・SFA）](/ja/feature_sales)
- [帳票（Sales）](/ja/plugin_sales)
