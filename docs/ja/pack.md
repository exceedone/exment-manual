# パック
パックは、業務に使うテーブル・列・フォーム・ビュー・ダッシュボード・メニュー・通知・役割グループを、まとめて入れる Exment 本体の機能です（Exment 7.3 以降）。「管理者設定」→「[機能の管理](/ja/feature)」で使うにすると入ります。  
このページは、パックを入れる・更新する・元に戻すシステム管理者のためのページです。パックの上で動く業務アプリ（公式プラグイン）は、[公式プラグインとパックの一覧](/ja/plugin_official)をご覧ください。

## パックの一覧
| 機能の管理の名前 | 入るもの | 上で動く業務アプリ |
| --- | --- | --- |
| [営業（CRM・SFA）](/ja/feature_sales) | 顧客・担当者・案件・見積・受注・納品・請求・入金・活動、営業のダッシュボード | [営業（ExmentCRM）](/ja/plugin_crm)・[帳票（ExmentSales）](/ja/plugin_sales) |
| [資産管理](/ja/pack_asset) | 資産・貸し出し・棚卸し・申請・保守 | [資産の管理](/ja/plugin_assets)・[総務](/ja/plugin_ga) |
| [契約管理](/ja/pack_contract) | 契約・改定と覚書・終了と解約の期限 | [総務](/ja/plugin_ga) |
| [総務](/ja/pack_general)（Exment 7.4） | 施設・備品の予約・点検の予定・届け出と更新の期限 | [総務](/ja/plugin_ga) |
| [人事](/ja/pack_hr) | 社員名簿・入退社の手続き・やること | [人事](/ja/plugin_hr) |
| [申請・承認](/ja/pack_request) | 稟議・経費精算・出張・支払い・休暇 | [申請と承認](/ja/plugin_requests) |

パックのほかに、本体には、パックの表を集計して見せる画面（「営業の見通し」「資産の見通し」「人事の見通し」「経費の見通し」「総務の見通し」「契約の期限と集計」）があります。これも機能の管理で使うにします。

## 仕事の流れ
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="仕事の流れ">
<title>機能の管理で「使う」にする → 足りないものだけが入る → 使う人を役割グループに → 業務アプリを入れる（必要なら） → 「パックを更新」が出る → 足すものを確かめて押す → 合わないときは元に戻す</title>
<defs><marker id="wf5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">はじめて</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">機能の管理で</text>
<text x="222" y="56" style="font-size:13px">「使う」にする</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">足りないもの</text>
<text x="378" y="56" style="font-size:13px">だけが入る</text>
<path class="line" marker-end="url(#wf5)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">使う人を</text>
<text x="532" y="56" style="font-size:13px">役割グループに</text>
<path class="line" marker-end="url(#wf5)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">業務アプリを</text>
<text x="688" y="56" style="font-size:13px">入れる（必要なら）</text>
<path class="line" marker-end="url(#wf5)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">Exment の</text>
<text class="left" x="18" y="134">更新のあと</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">「パックを更新」</text>
<text x="235" y="134" style="font-size:13px">が出る</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">足すものを</text>
<text x="415" y="134" style="font-size:13px">確かめて押す</text>
<path class="line" marker-end="url(#wf5)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">合わないときは</text>
<text x="595" y="134" style="font-size:13px">元に戻す</text>
<path class="line" marker-end="url(#wf5)" d="M490 125H518"/>
<path class="line" marker-end="url(#wf5)" d="M688 72V86H235V98"/>
</svg>

## 入れる
1. 「管理者設定」→「機能の管理」を開きます。
2. 使いたいパックの行を「使う」にして、保存します。
3. 「インストールしました。利用するユーザーを役割グループに追加してください。」と出たら、「管理者設定」→「役割グループ」で、使う人をパックの役割グループに入れます。

- 何回入れても、足りないものだけを入れます。同じ名前のテーブル・列・フォーム・ビュー・ダッシュボード・メニュー・役割グループがあるときは、そのまま残します（サイトで変えたところも残ります）。
- 前からある役割グループには、いま作ったテーブルの権限だけを足します。ほかの権限は変えません。
- データ（見本のデータ）は入りません。
- 新しくセットアップするときは、[初期設定](/ja/quickstart)の画面で「最初から使う機能」を選ぶこともできます。

## 使わないにする
機能の管理でパックを「使わない」にしても、何も消しません。テーブルとデータは残ります。メニューから外したいときは「管理者設定」→「メニュー」で、見せたくないときは役割グループの権限で決めてください。

## 更新する
Exment を新しくすると、パックに表や列が足されていることがあります。

1. 機能の管理のパックの行に「このパックに足りない表や列があります」と、足すもの（表「○○」、「○○」の列 ○○）が出ます。パックの版（このサイトに入っている版）も出ます。
2. 足すものを確かめて、［パックを更新］を押します。
3. 足りない表と列だけを足します。今ある表・列・フォーム・ビューは変えません。足した列は、そのテーブルのフォームの最後に入ります。

## 元に戻す

![機能の管理のパックの行](img/pack/pack_feature.png)
更新して困ったときは、パックの行の［最後の更新を元に戻す］を押します。

- 最後の更新で足したもののうち、データの入っていない列と表を消します。データの入っているものは残し、「データが入っているので残しました」と名前を出します。
- 元に戻したものは、Exment を次に更新しても、ひとりでには作り直しません。もう一度ほしいときは［パックを更新］を押します。
- パックの版も、ひとつ前に戻ります。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 「インストールできませんでした」と出る | もう一度「使う」にして保存します。続くときは、ログ（「管理者設定」→「ログの管理」）を見ます |
| 「インストールしたものの一部がありません」と出る | 保存すると、足りないもの（テーブルかダッシュボード）を入れます |
| メニューにパックのテーブルが出ない | 使う人を、パックの役割グループに入れたか |
| 自分で変えた列やビューが元に戻らないか心配 | 入れる・更新するは、足りないものだけを足します。あるものは変えません |
| パックをやめたい | 「使わない」にします。データは残ります。データごと消したいときは、テーブルを消します（元に戻せません） |

## 関連項目
- [機能の管理](/ja/feature)
- [公式プラグインとパックの一覧](/ja/plugin_official)
- [テンプレート](/ja/template)
