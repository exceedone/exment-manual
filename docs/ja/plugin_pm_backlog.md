# Backlog の取りこみ（ExmentPMBacklog・公式プラグイン）
Backlog のプロジェクトの課題・コメント・添付ファイル・Wiki・共有ファイル・プルリクエストを、[プロジェクト管理](/ja/plugin_pm)（ExmentPM）のプロジェクトへ、決まった間隔で取りこむプラグインです。Backlog が正で、Backlog から Exment への片方向です。Backlog から Exment への乗り換えにも使えます。無料です。

- 名前：Exment Plugin PM Backlog 連携。内部名は `ExmentPMBacklog` です（0.2.2）。
- ソースコード：[exceedone/exment-plugins（project-management/ExmentPMBacklog）](https://github.com/exceedone/exment-plugins/tree/main/project-management/ExmentPMBacklog)

## 向いている会社
- Backlog から Exment のプロジェクト管理へ乗り換えたいところ。しばらく両方を使いながら、Exment に寄せていきたいところ。

## 何がどちら向きに同期されるか
| Backlog | 向き | Exment（プロジェクト管理） | 条件 |
| --- | --- | --- | --- |
| 課題（件名・詳細・状態・種別・優先度・カテゴリー・マイルストーン・担当者・開始日・期限日・予定と実績の時間・完了理由・親課題） | → | 課題 | |
| カスタム属性 | → | 課題のカスタム属性（同じ名前の項目） | ExmentPM のスキーマ 31 以降 |
| コメント | → | コメント | |
| 添付ファイル（20MB まで） | → | 課題の添付。本文の `![image][名前]` はその添付を指すように書きかえる | |
| Wiki | → | プロジェクトの Wiki（「親/子」の名前は親子のページに） | プロジェクトの「Wiki」がオン |
| 共有ファイル（20MB まで） | → | プロジェクトのファイルの「Backlog」フォルダー（変わったものは新しい版） | プロジェクトの「ファイル」がオン |
| Git のプルリクエスト | → | Wiki の「Git: リポジトリ名」の下のページ（差分は持たない） | プロジェクトの「Wiki」がオン |

- Exment から Backlog へは、何も書きません。Exment で直した内容は、次の取りこみで Backlog の内容に上書きされます。
- 作成日時・更新日時・登録者は Backlog のものにします。Backlog の登録者などは、課題の「移行元」にも残します。
- 取りこみでは、通知を出しません（コメントの @ も知らせません）。
- Git のリポジトリ（コード）は取りこみません。つながりの画面に、ほかの Git サービスへ移すコマンド（`git clone --mirror`・`git push --mirror`）と、移した先を書く欄が出ます。

## 動作要件
- プロジェクト管理（ExmentPM）1.7.7 以降
- 決まった時間に動かすには、[タスクスケジュール](/ja/additional_task_schedule)（`php artisan schedule:run` を毎分）が要ります。動いていなくても、［今すぐ同期］とコマンドは使えます。
- サーバーから Backlog のスペースへ https でつながること

## 設定
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="はじめて設定するときの流れ">
<title>API キーを用意する → プラグインを入れる → つながりを追加する → 状態・ユーザーを割り付ける → 今すぐ同期 →自動に</title>
<defs><marker id="pmc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Backlog</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">API キーを</text>
<text x="224" y="56" style="font-size:13px">用意する</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">プラグインを</text>
<text x="222" y="134" style="font-size:13px">入れる</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">つながりを</text>
<text x="378" y="134" style="font-size:13px">追加する</text>
<path class="line" marker-end="url(#pmc1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">状態・ユーザーを</text>
<text x="532" y="134" style="font-size:13px">割り付ける</text>
<path class="line" marker-end="url(#pmc1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">今すぐ同期 →</text>
<text x="688" y="134" style="font-size:13px">自動に</text>
<path class="line" marker-end="url(#pmc1)" d="M595 125H623"/>
<path class="line" marker-end="url(#pmc1)" d="M224 72V86H222V98"/>
</svg>

1. プラグインを入れます（[公式プラグインとパックの一覧](/ja/plugin_official)）。プラグインのテーブル `pmbl_connections`・`pmbl_links`・`pmbl_runs` ができます。
2. 「Backlog 連携」（`/plugins/exment_pm_backlog`）を開き、［つながりを追加］を押します。Backlog のスペースの URL・API キー・プロジェクトキー・取りこみ先の Exment のプロジェクト・間隔（初めは 30 分、5 分以上）を入れます。
3. 「割り付け」で、Backlog の状態・種別・優先度・カテゴリー・マイルストーン・完了理由とユーザーを、Exment のものに合わせます。［読み直して、足りない状態・種別・カテゴリー・マイルストーンを作る］も使えます。ユーザーはメールアドレスで合わせ、合わない人は画面で選びます。
4. ［今すぐ同期］（1 回 100 件まで）で試し、よければ「決まった間隔で自動に取りこむ」をオンにします。

Exment 7.3.0 以降では、つながりの一覧の［データ同期に移す］で、つながりを Exment の[データ同期](/ja/sync)に移せます（1 回だけ）。移したつながりは、データ同期が決まった時間に動かします。

以前の同期ツール（backlog_sync）を使っていたときは、設定の画面から state.json・mapping.json を引き継げます。取りこみ済みの課題・コメント・添付は、二重に入りません。

## 間隔と手で動かすとき
- 前回から変わった課題だけを取ります。1 回 300 件まで（［今すぐ同期］は 100 件まで）で、残りは次の回に続きます。
- 同じつながりは、同時に 1 つしか動きません（ロックは 60 分で外れます）。失敗が続くと、間隔を広げます（最大 1 日）。
- コマンドでも動かせます。

```
php artisan exment:batch --name=ExmentPMBacklog                                  # 時間の来たつながり
php artisan exment:batch --name=ExmentPMBacklog --param1=<つながりの id> --param2=<件数>   # そのつながりを今
```

## ぶつかったとき・消したとき
- Backlog が正です。Exment で直した課題・Wiki・ファイルは、Backlog で変わったときに Backlog の内容で上書きされます。
- Exment にいない担当者や、プロジェクトのメンバーでない担当者は空にし、名前を「移行元の担当者」に残します。
- 子課題が使えないプロジェクトなど、親課題をつなげないときは、親なしで取りこんで記録に残します。
- 1 日 1 回、Backlog の全部の課題番号と見比べます。
  - Backlog で削除された課題は、Exment からは消さず、印を付けてコメントを残します。
  - 別のプロジェクトに移された課題は、そのプロジェクトにもつながりがあれば、次の同期で Exment の課題も移ります。つながりがなければ、印とコメントだけです。
- Backlog で消えた共有ファイル・プルリクエストは、Exment に残します。

## 止め方とログ
- 止めるときは、つながりの「決まった間隔で自動に取りこむ」をオフにします。取りこんだ課題は残ります。
- 動いた記録は 200 回分を残し、設定の画面に出します。1 件の失敗はその課題だけで、次の回にもう一度取ります。
- 同期が失敗しはじめたときと、直ったときに、システム管理者のベルに知らせます（失敗のたびには知らせません）。

## 鍵と権限
- 「Backlog 連携」の画面は、システム管理者だけが使えます。
- Backlog の API キーが要ります（その人がプロジェクトを見られること）。キーは暗号化して保存し、画面・記録・ログ・お知らせには出しません。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 自動で取りこまれない | 「決まった間隔で自動に取りこむ」がオンか。[タスクスケジュール](/ja/additional_task_schedule)が動いているか |
| 担当者が空になる | Backlog のユーザーのメールアドレスと同じユーザーが Exment にいるか。プロジェクトのメンバーか。名前は「移行元の担当者」に残っています |
| Wiki・共有ファイルが来ない | Exment のプロジェクトの設定で「Wiki」「ファイル」がオンか |
| Exment で直した内容が戻る | Backlog が正のためです。Exment で直すのは、乗り換えが終わって取りこみを止めてからにします |

## 関連項目
- [プロジェクト管理](/ja/plugin_pm)
- [データ同期](/ja/sync)
