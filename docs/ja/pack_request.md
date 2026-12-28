# 申請・承認パック
稟議・経費精算・出張・支払い・休暇の申請と、その承認を管理するパックです（「機能の管理」では、8.0 から使えます）。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「申請・承認」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

> **いまの Exment 7.3 では、[テンプレートの画面](/ja/template)で「申請パック」を選んで入れてください。** 「機能の管理」から入れる機能と、「経費の見通し」の画面は、8.0 から使えます。7.3 のパックに入る項目は、このページの表より少ないことがあります。

## 入るもの
| テーブル | 中身 |
| --- | --- |
| 稟議（request_ringi） | 件名・金額・希望日・内容と理由・添付資料 |
| 経費精算（request_expense） | 件名・申請日・合計・備考・部署 |
| 経費明細（request_expense_detail） | 日付・科目・支払先・金額・領収書（経費精算の子） |
| 出張申請（request_trip） | 出張先・目的・開始日・終了日・交通手段・概算費用・備考 |
| 支払い申請（request_payment） | 支払先・金額・支払期日・請求書・内容 |
| 休暇申請（request_leave） | 休暇の種類・開始日・終了日・日数・理由 |

役割グループ：「申請者」「承認者」。  
ワークフロー：「申請・承認（標準）」（申請中 → 承認済み／差し戻し）。  
通知：申請・承認・差し戻しを知らせます。

## 向いている会社
- 稟議書・経費の精算書・休暇届を紙や Excel で回していて、いまどこで止まっているかが分からないところ。
- 承認の記録と、添付した領収書・請求書を、あとから探せるように残したいところ。

## 仕事の流れ
<figure class="dg" data-dg="pack_request" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-user"></i>申請者</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-pencil"></i><div class="dg-t"><b>申請を作る</b><small>（稟議・経費など）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-upload"></i><div class="dg-t"><b>申請する</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-shield"></i>承認者</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>知らせを受ける</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>承認する／差し戻す</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-chart"></i>経理・総務</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-eye"></i><div class="dg-t"><b>承認済みを見る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-gear"></i><div class="dg-t"><b>処理する</b></div></div>
</div></div>
<div class="dg-foot box">差し戻されたら、申請者が直して、もう一度申請します</div>
<figcaption>仕事の流れ</figcaption>
</figure>

## 最初の設定
1. 申請する人を役割グループ「申請者」に、承認する人を「承認者」に入れます。
2. 承認する人や段階を会社に合わせるときは、「設定：データと画面」（以前のバージョンから使っているサイトでは「管理者設定」）→「[ワークフロー](/ja/workflow_setting)」で「申請・承認（標準）」を変えます。
3. 経費の科目・休暇の種類の選択肢を、会社に合わせて変えます。

## 見通しの画面と業務アプリ
- **経費の見通し**（本体、機能の管理の「経費の見通し」）：今月の経費精算とその額、承認待ち、部署ごと・科目ごとの今月の額を 1 つの画面で見ます。申請者は自分の分を、承認者は全部を見ます。
- **[申請と承認](/ja/plugin_requests)**（公式プラグイン）：自分の申請の状態・承認の受け箱・経費のまとめを 1 つのホームで見ます。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 承認者に知らせが来ない | 承認者が役割グループ「承認者」に入っているか。ワークフローの承認する人の設定 |
| 申請のボタンが出ない | 申請する人が役割グループ「申請者」に入っているか |

## 関連項目
- [パック](/ja/pack)
- [申請と承認（公式プラグイン）](/ja/plugin_requests)
- [ワークフロー](/ja/workflow_setting)
