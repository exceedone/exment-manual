# 契約管理パック
> **このパックは、まだ公開していません。** いまの Exment 7.3 では使えません。

会社の契約（取引先との契約・リース・保守・ソフトウェアのライセンスなど）と、その改定・覚書を管理するパックです。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「契約管理」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

## 入るもの
| テーブル | 中身 |
| --- | --- |
| 契約（legal_contract） | 契約番号・件名・相手先・種類・開始日・終了日・自動更新・解約の申し出の期限（終了の何日前まで）・金額・担当者・担当部署・状態・契約書・備考 |
| 契約の改定・覚書（legal_contract_revision） | 種類・日付・内容・書類 |

ビュー：一覧・終了日が近い契約（90 日）・状態ごとのかんばん。

通知：
- 契約の終了日が近いことを、90 日前と 30 日前に知らせます。
- 契約の承認（申請・確認・決裁・差し戻し）を知らせます。

## 向いている会社
- 契約書が紙・共有フォルダー・メールにちらばっていて、どれがいつ終わるかが分からないところ。
- 自動更新の契約の、解約の申し出の期限を逃したくないところ。

## 仕事の流れ
<figure class="dg" data-dg="pack_contract" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-file"></i>契約</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-pencil"></i><div class="dg-t"><b>契約を登録する</b><small>（終了日・PDF）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-shield"></i><div class="dg-t"><b>承認</b><small>（申請 → 確認 → 決裁）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>90 日前・30 日前に知らせ</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flag"></i><div class="dg-t"><b>続ける／やめるを決める</b></div></div>
</div></div>
<div class="dg-foot box">改定・覚書は「契約の改定・覚書」に足していきます</div>
<figcaption>仕事の流れ</figcaption>
</figure>

## 最初の設定
1. 使う人を、パックの役割グループに入れます。
2. 契約の種類・状態の選択肢を、会社に合わせて変えます。
3. いまの契約の一覧があるときは、契約のテーブルに[インポート](/ja/data_import_export)します。契約書の PDF は、あとから各契約に添付します。

## 見通しの画面と業務アプリ

![契約の期限と集計](img/pack/contract_board.png)
- **契約の期限と集計**（本体、機能の管理の同じ名前）：いま有効な契約、もうすぐ終わる契約、解約の申し出の期限が近い契約、その金額を 1 つの画面で見ます。その人が見られる行だけで数えます。
- **[総務](/ja/plugin_ga)**（公式プラグイン）：契約の期限を、点検・資産の保守と一緒にホームに出します。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 期限の知らせが来ない | [タスクスケジュール](/ja/additional_task_schedule)が動いているか。終了日が入っているか |
| 自動更新の契約の解約を忘れそう | 「解約の申し出の期限（終了の何日前まで）」を入れると、見通しの画面で期限が近いものに出ます |

## 関連項目
- [パック](/ja/pack)
- [公式プラグインとパックの一覧](/ja/plugin_official)
