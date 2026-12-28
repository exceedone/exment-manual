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
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="仕事の流れ">
<title>ホームの［新しい申請］ → 入れて申請する → ホームで状態を見る → ホームの承認の受け箱 → ［開く］ → 承認する／差し戻す</title>
<defs><marker id="wf2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">申請者</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">ホームの</text>
<text x="235" y="56" style="font-size:13px">［新しい申請］</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">入れて</text>
<text x="415" y="56" style="font-size:13px">申請する</text>
<path class="line" marker-end="url(#wf2)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">ホームで</text>
<text x="595" y="56" style="font-size:13px">状態を見る</text>
<path class="line" marker-end="url(#wf2)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">承認者</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">ホームの</text>
<text x="235" y="134" style="font-size:13px">承認の受け箱</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="125">［開く］</text>
<path class="line" marker-end="url(#wf2)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">承認する／</text>
<text x="595" y="134" style="font-size:13px">差し戻す</text>
<path class="line" marker-end="url(#wf2)" d="M490 125H518"/>
<path class="line" marker-end="url(#wf2)" d="M595 72V86H235V98"/>
</svg>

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

1. 「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で「申請・承認」を使うにして、[申請・承認パック](/ja/pack_request)を入れます。申請する人を「申請者」、承認する人を「承認者」の役割グループに入れます。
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
- 申請・承認パックの表や列が足された版の Exment にしたときは、機能の管理の［パックを更新］で足します（[パック](/ja/pack)）。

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
