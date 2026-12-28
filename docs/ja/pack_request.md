# 申請・承認パック
稟議・経費精算・出張・支払い・休暇の申請と、その承認を管理するパックです（Exment 7.3 以降）。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「申請・承認」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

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
<svg class="flow" viewBox="0 0 760 278" role="img" aria-label="仕事の流れ">
<title>申請を作る（稟議・経費など） → 申請する → 知らせを受ける → 承認する／差し戻す → 承認済みを見る → 処理する</title>
<defs><marker id="wf10" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">申請者</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">申請を作る</text>
<text x="235" y="56" style="font-size:13px">（稟議・経費など）</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="47">申請する</text>
<path class="line" marker-end="url(#wf10)" d="M310 47H338"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">承認者</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">知らせを</text>
<text x="235" y="134" style="font-size:13px">受ける</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">承認する／</text>
<text x="415" y="134" style="font-size:13px">差し戻す</text>
<path class="line" marker-end="url(#wf10)" d="M310 125H338"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">経理・総務</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="203">承認済みを見る</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="203">処理する</text>
<path class="line" marker-end="url(#wf10)" d="M310 203H338"/>
<path class="line" marker-end="url(#wf10)" d="M415 72V86H235V98"/>
<path class="line" marker-end="url(#wf10)" d="M415 150V164H235V176"/>
<text class="sub" x="380" y="264">差し戻されたら、申請者が直して、もう一度申請します</text>
</svg>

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
