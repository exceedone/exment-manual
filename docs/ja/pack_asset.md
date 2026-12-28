# 資産管理パック
会社の PC・机・機械などの資産と、その貸し出し・棚卸し・申請・保守を管理するパックです（「機能の管理」では、8.0 から使えます）。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「資産管理」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

> **いまの Exment 7.3 では、[テンプレートの画面](/ja/template)で「資産パック」を選んで入れてください。** 「機能の管理」から入れる機能と、「資産の見通し」の画面は、8.0 から使えます。7.3 のパックに入る項目は、このページの表より少ないことがあります。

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
<figure class="dg" data-dg="pack_asset" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-box"></i>資産</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-pencil"></i><div class="dg-t"><b>資産を登録する</b><small>（写真・保守の日）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-share"></i><div class="dg-t"><b>貸し出す</b><small>（返却予定日）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>返す／過ぎたら次の日に知らせ</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>ほしいとき</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-form"></i><div class="dg-t"><b>「資産の申請」</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>承認</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-list"></i>棚卸</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-play"></i><div class="dg-t"><b>棚卸を作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-search"></i><div class="dg-t"><b>あった・なかった・場所がちがう</b></div></div>
</div></div>
<figcaption>仕事の流れ</figcaption>
</figure>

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
