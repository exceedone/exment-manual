# 資産管理パック
会社の PC・机・機械などの資産と、その貸し出し・棚卸し・申請・保守を管理するパックです（Exment 7.3 以降）。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「資産管理」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

## 入るもの
| テーブル | 中身 |
| --- | --- |
| 資産（asset_item） | 資産番号・名前・区分・場所・管理部署・使う人・購入日・購入金額・状態・写真・備考・保証の期限・次の保守日 |
| 資産の申請（asset_request） | 件名・種類・資産・金額・希望日・理由 |
| 棚卸（asset_stocktake） | 棚卸名・実施日・担当者・備考 |
| 棚卸の明細（asset_stocktake_detail） | 資産・結果・見つけた場所・備考 |
| 貸出（asset_lending） | 資産・借りる人・貸出日・返却予定日・返却日・備考 |

通知：
- 返却予定日を過ぎた貸出を、次の日に知らせます。
- 資産の申請の、申請・承認・差し戻しを知らせます。

## 向いている会社
- 資産の台帳を Excel で持っていて、だれが何を使っているか・どこにあるかを、いつでも見られるようにしたいところ。
- 貸し出し（PC・プロジェクター・社用車など）の返し忘れを減らしたいところ。
- 年に 1〜2 回の棚卸しを、紙でなく画面（QR）で行いたいところ。

## 仕事の流れ
<svg class="flow" viewBox="0 0 760 252" role="img" aria-label="仕事の流れ">
<title>資産を登録する（写真・保守の日） → 貸し出す（返却予定日） → 返す／過ぎたら次の日に知らせ → 「資産の申請」 → 承認 → 棚卸を作る → あった・なかった・場所がちがう</title>
<defs><marker id="wf6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">資産</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">資産を登録する</text>
<text x="235" y="56" style="font-size:13px">（写真・保守の日）</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">貸し出す</text>
<text x="415" y="56" style="font-size:13px">（返却予定日）</text>
<path class="line" marker-end="url(#wf6)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">返す／過ぎたら</text>
<text x="595" y="56" style="font-size:13px">次の日に知らせ</text>
<path class="line" marker-end="url(#wf6)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">ほしいとき</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="125">「資産の申請」</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="125">承認</text>
<path class="line" marker-end="url(#wf6)" d="M310 125H338"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">棚卸</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="203">棚卸を作る</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="194" style="font-size:13px">あった・なかった・</text>
<text x="415" y="212" style="font-size:13px">場所がちがう</text>
<path class="line" marker-end="url(#wf6)" d="M310 203H338"/>
<path class="line" marker-end="url(#wf6)" d="M595 72V86H235V98"/>
<path class="line" marker-end="url(#wf6)" d="M415 150V164H235V176"/>
</svg>

## 最初の設定
1. 使う人を、パックの役割グループに入れます（「設定：ユーザーと権限」→「役割グループ」）。
2. 区分・場所・管理部署の選択肢を、会社に合わせて変えます（テーブルの列の設定）。
3. いまの台帳があるときは、資産のテーブルに[インポート](/ja/data_import_export)します。

## 見通しの画面と業務アプリ

![資産の見通し](img/pack/asset_board.png)
- **資産の見通し**（本体、機能の管理の「資産の見通し」）：資産と状態、貸し出し中と返却の遅れ、近づく保証の期限と保守、区分ごとの数と金額を 1 つの画面で見ます。その人が見られる行だけで数えます。
- **[資産の管理](/ja/plugin_assets)**（公式プラグイン）：貸し出しと返却・棚卸し（QR）・保守の期限の画面です。
- **[総務](/ja/plugin_ga)**（公式プラグイン）：保守の期限を、契約・点検と一緒にホームに出します。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 返却の遅れの知らせが来ない | [タスクスケジュール](/ja/additional_task_schedule)が動いているか（知らせは毎日の処理で送ります） |
| 自分で足した列が更新で消えないか | パックの更新は、足りない表と列を足すだけです。あるものは変えません |

## 関連項目
- [パック](/ja/pack)
- [公式プラグインとパックの一覧](/ja/plugin_official)
