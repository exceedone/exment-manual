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
<svg class="flow" viewBox="0 0 760 252" role="img" aria-label="仕事の流れ">
<title>総務：施設・備品を登録 → 社員：予約する（開始・終了） → 期限・提出先を登録する → 30 日前に知らせ → 出したら「済み」に → 周期・次の日を登録する → 7 日前に知らせ → 終わったら次の日を書く</title>
<defs><marker id="wf8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">予約</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">総務：施設・</text>
<text x="235" y="56" style="font-size:13px">備品を登録</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">社員：予約する</text>
<text x="415" y="56" style="font-size:13px">（開始・終了）</text>
<path class="line" marker-end="url(#wf8)" d="M310 47H338"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">届け出・更新</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">期限・提出先を</text>
<text x="235" y="134" style="font-size:13px">登録する</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">30 日前に</text>
<text x="415" y="134" style="font-size:13px">知らせ</text>
<path class="line" marker-end="url(#wf8)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">出したら</text>
<text x="595" y="134" style="font-size:13px">「済み」に</text>
<path class="line" marker-end="url(#wf8)" d="M490 125H518"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">点検</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="194" style="font-size:13px">周期・次の日を</text>
<text x="235" y="212" style="font-size:13px">登録する</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="194" style="font-size:13px">7 日前に</text>
<text x="415" y="212" style="font-size:13px">知らせ</text>
<path class="line" marker-end="url(#wf8)" d="M310 203H338"/>
<rect class="box" x="520" y="178" width="150" height="50" rx="8"/>
<text x="595" y="194" style="font-size:13px">終わったら</text>
<text x="595" y="212" style="font-size:13px">次の日を書く</text>
<path class="line" marker-end="url(#wf8)" d="M490 203H518"/>
<path class="line" marker-end="url(#wf8)" d="M415 72V86H235V98"/>
<path class="line" marker-end="url(#wf8)" d="M595 150V164H235V176"/>
</svg>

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
