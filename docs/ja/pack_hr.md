# 人事パック
社員名簿・入退社の手続き・手続きのやることを管理するパックです（「機能の管理」では、8.0 から使えます）。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「人事」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

> **いまの Exment 7.3 では、[テンプレートの画面](/ja/template)で「人事・総務パック」を選んで入れてください。** 「機能の管理」から入れる機能と、「人事の見通し」の画面は、8.0 から使えます。7.3 のパックに入る項目は、このページの表より少ないことがあります。

## 入るもの
| テーブル | 中身 |
| --- | --- |
| 社員名簿（hr_employee） | 社員番号・ユーザー・所属・役職・雇用形態・入社日・内線・勤務地・状態・備考・契約の期限・資格・資格の期限 |
| 入退社の手続き（hr_procedure） | 件名・種類・対象の人・社員・予定日・状態・担当者・備考 |
| やること（hr_procedure_task） | 内容・担当・期限・完了（手続きの子） |

役割グループ：「人事・総務」「社員」。  
通知：手続きの予定日の 7 日前に知らせます。

> **社員名簿の権限**：社員名簿は個人情報です。Exment 7.3.3 までの人事パックは、役割グループ「社員」に社員名簿の「全データの閲覧」を付けていたため、社員がデータの画面でほかの人の全部の項目を見られました。すでに入れたサイトでは、「設定：ユーザーと権限」（以前のバージョンから使っているサイトでは「管理者設定」）→「役割グループ」→「社員」で、社員名簿の「全データの閲覧」を外してください。社員には、[人事のアプリ](/ja/plugin_hr)の名簿（名前・所属・役職・内線・勤務地だけ）を使ってもらいます。

## 向いている会社
- 社員名簿を Excel で持っていて、所属・役職・内線をいつも新しくしておきたいところ。
- 入社・退社のたびの手続き（PC の用意・アカウント・保険・返却物など）を、だれが・いつまでに・何をするかで漏れなく進めたいところ。
- 契約社員の契約の期限や、資格の期限を逃したくないところ。

## 仕事の流れ
<figure class="dg" data-dg="pack_hr" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-idcard"></i>人事</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-list"></i><div class="dg-t"><b>社員名簿に登録する</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flow"></i><div class="dg-t"><b>入社・退社で手続きを作る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-pencil"></i><div class="dg-t"><b>やることを足す</b><small>（担当・期限）</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>担当者</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>7 日前に知らせ</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-list"></i><div class="dg-t"><b>やることを完了にする</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>手続きを完了にする</b></div></div>
</div></div>
<div class="dg-foot box">社員は、人事のアプリの名簿で、名前・所属・内線を探せます</div>
<figcaption>仕事の流れ</figcaption>
</figure>

## 最初の設定
1. 人事の人を役割グループ「人事・総務」に、社員を「社員」に入れます。
2. 上の「社員名簿の権限」の注意を確かめます。
3. 雇用形態・状態・手続きの種類の選択肢を、会社に合わせて変えます。
4. いまの名簿があるときは、社員名簿に[インポート](/ja/data_import_export)します。

## 見通しの画面と業務アプリ
- **人事の見通し**（本体、機能の管理の「人事の見通し」）：状態・雇用形態・部署ごとの人数、これからの入社・退社、もうすぐ終わる契約と資格を 1 つの画面で見ます。見る人の権限で、数える行と出す行が決まります。
- **[人事](/ja/plugin_hr)**（公式プラグイン）：名簿・社員のページ・自分のやること・人事の数と手続き。だれに何を見せるかを、アプリの決まりで決めます。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 社員がほかの人の個人の項目を見られる | 役割グループ「社員」から、社員名簿の「全データの閲覧」を外したか |
| 手続きの知らせが来ない | [タスクスケジュール](/ja/additional_task_schedule)が動いているか。予定日が入っているか |

## 関連項目
- [パック](/ja/pack)
- [人事（公式プラグイン）](/ja/plugin_hr)
