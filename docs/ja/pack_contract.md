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
<svg class="flow" viewBox="0 0 760 122" role="img" aria-label="仕事の流れ">
<title>契約を登録する（終了日・PDF） → 承認（申請 →確認 → 決裁） → 90 日前・30 日前に知らせ → 続ける／やめるを決める</title>
<defs><marker id="wf7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">契約</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">契約を登録する</text>
<text x="222" y="56" style="font-size:13px">（終了日・PDF）</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">承認（申請 →</text>
<text x="378" y="56" style="font-size:13px">確認 → 決裁）</text>
<path class="line" marker-end="url(#wf7)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">90 日前・30 日前</text>
<text x="532" y="56" style="font-size:13px">に知らせ</text>
<path class="line" marker-end="url(#wf7)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">続ける／</text>
<text x="688" y="56" style="font-size:13px">やめるを決める</text>
<path class="line" marker-end="url(#wf7)" d="M595 47H623"/>
<text class="sub" x="380" y="108">改定・覚書は「契約の改定・覚書」に足していきます</text>
</svg>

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
