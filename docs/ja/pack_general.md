# 総務パック
> **このパックは、まだ公開していません。** いまの Exment 7.3 では使えません。

会議室・社用車・備品の予約、届け出・更新の期限、建物や設備の点検の予定を管理するパックです。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「総務」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

## 入るもの
| テーブル | 中身 |
| --- | --- |
| 施設・備品（general_resource） | 名前・種類・場所・定員・数・予約できる・メモ |
| 予約（general_booking） | 施設・備品・用件・開始・終了・予約した人・メモ |
| 届け出・更新（general_filing） | 件名・種類・提出先・相手・期限・状態・担当・書類・メモ |
| 点検の予定（general_inspection） | 件名・対象（施設・設備）・担当者・周期・次の点検の日・前回の点検の日・業者・備考 |

通知：
- 届け出・更新の期限の 30 日前に知らせます。
- 点検の日の 7 日前に知らせます。

## 向いている会社
- 会議室や社用車の予約を、紙やホワイトボードで管理しているところ。
- 役所への届け出・許認可の更新・消防や電気設備の点検など、年に何回かの期限を、担当がかわっても逃したくないところ。

## 仕事の流れ
<figure class="dg" data-dg="pack_general" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-calendar"></i>予約</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-org"></i><div class="dg-t"><b>総務：施設・備品を登録</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-user"></i><div class="dg-t"><b>社員：予約する</b><small>（開始・終了）</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-file"></i>届け出・更新</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-pencil"></i><div class="dg-t"><b>期限・提出先を登録する</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>30 日前に知らせ</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>出したら「済み」に</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-search"></i>点検</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-clock"></i><div class="dg-t"><b>周期・次の日を登録する</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>7 日前に知らせ</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-calendar"></i><div class="dg-t"><b>終わったら次の日を書く</b></div></div>
</div></div>
<figcaption>仕事の流れ</figcaption>
</figure>

## 最初の設定
1. 総務の人を役割グループ「総務」に、社員を「社員」に入れます。総務は全部を、社員は予約と自分が担当のものだけを見ます。
2. 施設・備品を登録し、予約させないものは「予約できる」を外します。
3. 届け出・更新と点検の予定を登録します。

## 見通しの画面と業務アプリ

![総務の見通し](img/pack/general_board.png)
- **総務の見通し**（本体、機能の管理の同じ名前）：今日と次の何日かの予約、いま使っている部屋・備品、期限が近い・過ぎた届け出と更新、近い・過ぎた点検を 1 つの画面で見ます。社員は予約だけを、総務は届け出も見ます。
- **[総務](/ja/plugin_ga)**（公式プラグイン）：契約・点検・資産の保守の期限を 1 つのホームに出します。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 期限の知らせが来ない | [タスクスケジュール](/ja/additional_task_schedule)が動いているか。期限・次の点検の日が入っているか |
| 社員が届け出を見られない | 社員は、自分が担当のものだけを見ます。全部を見る人は「総務」に入れます |

## 関連項目
- [パック](/ja/pack)
- [総務（公式プラグイン）](/ja/plugin_ga)
