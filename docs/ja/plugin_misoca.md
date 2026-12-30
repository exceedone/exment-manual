# Misoca 取りこみ（ExmentMisoca・公式プラグイン）
Misoca の取引先・品目・見積書・請求書・納品書を、Exment の[営業パック](/ja/feature_sales)のテーブルに取りこむプラグインです（[データ同期](/ja/sync)のコネクタ）。Exment 7.3.1 以降は、Exment の取引先・品目・帳票を Misoca に送ることもできます。無料です。

※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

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
<figure class="dg" data-dg="plugin_misoca" role="group" aria-label="はじめて設定するときの流れ">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-cloud"></i>Misoca</div><div class="dg-row">
<div class="dg-node c-teal sm main"><i class="dg-i i-window"></i><div class="dg-t"><b>アプリを登録</b><small>（コールバック URL）</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Exment</div><div class="dg-row">
<div class="dg-node c-blue sm"><i class="dg-i i-link"></i><div class="dg-t"><b>Misoca の接続を作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-check"></i><div class="dg-t"><b>［接続］で許可する</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flow"></i><div class="dg-t"><b>取りこみの対応を作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-import"></i><div class="dg-t"><b>取引先 → 品目 → 帳票の順に</b></div></div>
</div></div>
<figcaption>はじめて設定するときの流れ</figcaption>
</figure>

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
