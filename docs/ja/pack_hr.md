# 人事パック
社員名簿・入退社の手続き・手続きのやることを管理するパックです（Exment 7.3 以降）。「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」の「人事」を使うにすると入ります。入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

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
<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="仕事の流れ">
<title>社員名簿に登録する → 入社・退社で手続きを作る → やることを足す（担当・期限） → 7 日前に知らせ → やることを完了にする → 手続きを完了にする</title>
<defs><marker id="wf9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">人事</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">社員名簿に</text>
<text x="235" y="56" style="font-size:13px">登録する</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">入社・退社で</text>
<text x="415" y="56" style="font-size:13px">手続きを作る</text>
<path class="line" marker-end="url(#wf9)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">やることを足す</text>
<text x="595" y="56" style="font-size:13px">（担当・期限）</text>
<path class="line" marker-end="url(#wf9)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">担当者</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">7 日前に</text>
<text x="235" y="134" style="font-size:13px">知らせ</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">やることを</text>
<text x="415" y="134" style="font-size:13px">完了にする</text>
<path class="line" marker-end="url(#wf9)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">手続きを</text>
<text x="595" y="134" style="font-size:13px">完了にする</text>
<path class="line" marker-end="url(#wf9)" d="M490 125H518"/>
<path class="line" marker-end="url(#wf9)" d="M595 72V86H235V98"/>
<text class="sub" x="380" y="186">社員は、人事のアプリの名簿で、名前・所属・内線を探せます</text>
</svg>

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
