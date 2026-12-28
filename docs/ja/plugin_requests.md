# 申請と承認（Exment Plugin Requests）
申請パック（稟議・経費精算・出張・支払い・休暇）の表のまま、自分の申請の状態・承認の受け箱・経費のまとめを、ひとつのアプリで見られるようにする公式プラグインです。承認は Exment のワークフローのままで、アプリが独自の承認の流れを持つことはありません。

- ソースコード・説明：[exceedone/exment-plugins（requests）](https://github.com/exceedone/exment-plugins/tree/main/requests)
- 名前：Exment Plugin Requests（申請と承認）。内部名は `ExmentRequests` です。

## できること
| 画面 | できること |
| --- | --- |
| ホーム | 新しい申請のボタン、承認を待っているもの・自分の申請の状態ごとの数、自分の経費精算の今月・先月の合計、承認の受け箱（最初の 10 件）、自分の申請 |
| 承認の受け箱 | いま自分が承認・差し戻しをできる申請の一覧 |

## 向いている会社
- 申請する人も承認する人も、「自分が何をすればよいか」を 1 つの画面で見たいところ。
- 経費の今月・先月の合計を、申請者は自分の分、承認者は全体で見たいところ。

## 仕事の流れ
<figure class="dg" data-dg="plugin_requests" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-user"></i>申請者</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-pencil"></i><div class="dg-t"><b>ホームの［新しい申請］</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-upload"></i><div class="dg-t"><b>入れて申請する</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-eye"></i><div class="dg-t"><b>ホームで状態を見る</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-shield"></i>承認者</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-mail"></i><div class="dg-t"><b>ホームの承認の受け箱</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-window"></i><div class="dg-t"><b>［開く］</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-check"></i><div class="dg-t"><b>承認する／差し戻す</b></div></div>
</div></div>
<figcaption>仕事の流れ</figcaption>
</figure>

## やりたいことから探す
| やりたいこと | 見るところ |
| --- | --- |
| はじめて入れる | [入れ方](/ja/plugin_requests?id=入れ方) |
| 申請する・自分の申請の状態を見る | [ホーム](/ja/plugin_requests?id=ホーム) |
| 承認する・差し戻す | [承認の受け箱](/ja/plugin_requests?id=承認の受け箱) |
| 申請の種類（稟議・経費など）を知る | [申請・承認パック](/ja/pack_request) |
| 新しい版にする・元に戻す | [更新と元に戻す](/ja/plugin_requests?id=更新と元に戻す) |
| うまく動かない | [よくある質問](/ja/plugin_requests?id=よくある質問) |

## 動作要件
- Exment 7.3.0 以上（PHP 8.2 以上）
- [申請・承認パック](/ja/pack_request)（機能の管理の「申請・承認」）

## 入れ方
※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

1. 「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で「申請・承認」を使うにして、[申請・承認パック](/ja/pack_request)を入れます。申請する人を「申請者」、承認する人を「承認者」の役割グループに入れます。いまの Exment 7.3 では、[テンプレートの画面](/ja/template)で「申請パック」を選んで入れます（「機能の管理」からは、8.0 から使えます）。
2. プラグインを入れて、「設定：システム」→「機能の管理」で「申請と承認のアプリ」をオンにします（はじめはオフ）。
3. 管理者がアプリのホームを開くと、まだ権限のないパックの役割グループと「これらの役割グループに権限を付ける」ボタンが出ます（管理者だけ）。押して確かめると、その役割グループの人がアプリを使えるようになり、操作ログに残ります。あとで変えるときは、役割グループの画面で変えます。開いただけでは権限は変わりません。

![権限のボタン](img/plugin_apps/requests_r5-access-button.png)

## ホーム
新しい申請のボタン、承認を待っているもの（自分が対応）の数、自分の申請の申請中・差し戻し・承認済みの数、自分の経費精算の今月・先月の合計を出します。経費精算を自分のぶんより多く見られる人（承認者など）には、見られるすべての経費精算の合計も出します。どの数字も、その人が見る権限のある行だけで数えます。

![ホーム](img/plugin_apps/requests_r1-home-approver.png)

## 承認の受け箱
いま自分が承認・差し戻しをできる申請の一覧です。Exment のヘッダーのワークフローのアイコンと同じ一覧を、申請パックの表に絞って出します。見る権限のない申請は出ません。

![承認の受け箱](img/plugin_apps/requests_r2-inbox.png)

「開く」で Exment のデータの画面が開きます。承認・差し戻しは、その画面のワークフローのボタンでします。

![ワークフローのボタン](img/plugin_apps/requests_r3-core-workflow.png)

## 更新と元に戻す
- 新しい版は、機能の管理のお知らせから更新します（[公式プラグインとパックの一覧](/ja/plugin_official)）。
- 申請・承認パックの表や列が足された版の Exment にしたときは、機能の管理の［パックを更新］で足します（[パック](/ja/pack)）。［パックを更新］は、8.0 から使えます。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 承認の受け箱が空 | いま自分が承認・差し戻しをできる申請だけが出ます。ワークフローの承認する人の設定と、申請の状態を確かめます |
| 経費の合計が思ったより少ない | どの数字も、その人が見る権限のある行だけで数えます |
| 承認・差し戻しのボタンがアプリにない | 承認・差し戻しは、［開く］で開いたデータの画面のワークフローのボタンでします |

## 関連項目
- [申請・承認パック](/ja/pack_request)
- [パック](/ja/pack)
- [ワークフロー設定](/ja/workflow_setting)
