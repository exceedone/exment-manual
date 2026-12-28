# 人事（Exment Plugin HR）
人事パック（社員名簿・入退社の手続き・やること）の表のまま、名簿・社員のページ・自分のやること・人事の数と手続きを、ひとつのアプリで扱えるようにする公式プラグインです。社員名簿は個人情報なので、だれに何を見せるかをアプリの決まりで決めます。

- ソースコード・説明：[exceedone/exment-plugins（hr）](https://github.com/exceedone/exment-plugins/tree/main/hr)
- 名前：Exment Plugin HR（人事）。内部名は `ExmentHR` です。

## できること
| 画面 | できること |
| --- | --- |
| ホーム | 自分のカード・部下・名簿・自分のやること。人事の人には、在籍・休職・退職の数、今月の入社・退社、進行中の手続き |
| 名簿 | 名前・所属・役職・内線・勤務地で、社員を探す（探す言葉か所属を選んだときだけ、50 人まで） |
| 社員のページ | 見てよい人に、社員番号・雇用形態・入社日・状態などの個人の項目を出す（開くと操作ログに残る） |

## 向いている会社
- 社員に名簿（内線・所属）は見せたいが、入社日や雇用形態などの個人の項目は人事と上長だけに見せたいところ。
- 入社・退社の手続きのやることを、担当ごとに進めたいところ。

## 仕事の流れ
<figure class="dg" data-dg="plugin_hr" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-idcard"></i>人事</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-list"></i><div class="dg-t"><b>社員名簿に登録する</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-org"></i><div class="dg-t"><b>上長の列に上長を入れる</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>社員</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-search"></i><div class="dg-t"><b>名簿で人を探す</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>自分のやることを完了にする</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-users"></i>上長・人事</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-eye"></i><div class="dg-t"><b>部下の項目と手続きを見る</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-chart"></i><div class="dg-t"><b>人数・入退社・進み具合を見る</b></div></div>
</div></div>
<figcaption>仕事の流れ</figcaption>
</figure>

## やりたいことから探す
| やりたいこと | 見るところ |
| --- | --- |
| はじめて入れる | [入れ方](/ja/plugin_hr?id=入れ方) |
| だれが、どの項目を見られるかを知る | [見えてよい範囲](/ja/plugin_hr?id=見えてよい範囲) |
| 人数・入社と退社・手続きを見る | [人事のホーム](/ja/plugin_hr?id=人事のホーム) |
| 上長を決める | [上長の列](/ja/plugin_hr?id=上長の列) |
| 新しい版にする・元に戻す | [更新と元に戻す](/ja/plugin_hr?id=更新と元に戻す) |
| うまく動かない | [よくある質問](/ja/plugin_hr?id=よくある質問) |

## 動作要件
- Exment 7.3.0 以上（PHP 8.2 以上）
- [人事パック](/ja/pack_hr)（機能の管理の「人事」）

## 入れ方
※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

1. 「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で「人事」を使うにして、[人事パック](/ja/pack_hr)を入れます。人事の人を「人事・総務」、社員を「社員」の役割グループに入れます。いまの Exment 7.3 では、[テンプレートの画面](/ja/template)で「人事・総務パック」を選んで入れます（「機能の管理」からは、8.0 から使えます）。
2. プラグインを入れて、「設定：システム」→「機能の管理」で「人事のアプリ」をオンにします（はじめはオフ）。
3. 管理者がアプリのホームを開くと、まだ権限のないパックの役割グループと「これらの役割グループに権限を付ける」ボタンが出ます（管理者だけ）。押して確かめると、その役割グループの人がアプリを使えるようになり、操作ログに残ります。あとで変えるときは、役割グループの画面で変えます。開いただけでは権限は変わりません。

![権限のボタン](img/plugin_apps/requests_r5-access-button.png)

## 見えてよい範囲
| だれ | 見えるもの |
| --- | --- |
| 社員 | 名簿：名前・所属・役職・内線・勤務地だけ。自分と部下の個人の項目 |
| 上長（社員名簿の「上長」の列） | 部下の個人の項目（社員番号・雇用形態・入社日・状態・備考）と手続き |
| 人事（「人事・総務」、システム管理者） | 全員の個人の項目、在籍・休職・退職の数、今月の入社・退社、進行中の手続き |
| 人事パックの役割のない人 | 何も見えません |

- 名簿は、探す言葉か所属を選んだときだけ、50 人まで出します。全員の一覧・並べ替え・ページ送り・書き出しはありません。
- 個人の項目のある社員のページを開くと、Exment の操作ログに残ります（だれがだれを見たか）。
- 出す項目はアプリの中に決めてあり、設定や URL で広げられません。

**人事パックの権限について**：Exment 7.3.3 までの人事パックは、役割「社員」に社員名簿の「全データの閲覧」を付けていて、社員が Exment のデータの画面でほかの人の全部の項目を見られます。「設定：ユーザーと権限」（以前のバージョンから使っているサイトでは「管理者設定」）→役割グループ →「社員」で、社員名簿の「全データの閲覧」を外してください（Exment 7.3.4 で、パックの初めの権限を直す予定です）。このアプリの名簿は、それでも名前・所属・役職・内線・勤務地を見せます。

![名簿（社員）](img/plugin_apps/hr_h1-directory-staff.png)

ほかの部署の社員が開いた社員のページ（名簿の項目だけ）：

![社員のページ](img/plugin_apps/hr_h2-employee-directory-only.png)

## 人事のホーム
人事の人には、在籍・休職・退職の数、今月の入社・退社、進行中の手続きとやることの進み具合が出ます。

![人事のホーム](img/plugin_apps/hr_h4-home-hr.png)

## 上長の列
上長に部下の個人の項目を見せるには、管理者がホームの「『上長』の列を足す」を押し、人事が社員ごとに上長を入れます。社員は社員名簿を編集できないので、自分を上長にすることはできません。

## 更新と元に戻す
- 新しい版は、機能の管理のお知らせから更新します（[公式プラグインとパックの一覧](/ja/plugin_official)）。
- 人事パックの表や列が足された版の Exment にしたときは、機能の管理の［パックを更新］で足します（[パック](/ja/pack)）。［パックを更新］は、8.0 から使えます。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| アプリを開くと 403 になる | その人が、人事パックの役割グループ（「人事・総務」か「社員」）に入っているか。ホームの［これらの役割グループに権限を付ける］を押したか |
| 名簿に全員が出ない | 名簿は、探す言葉か所属を選んだときだけ、50 人まで出します。退職した人は出ません |
| 上長が部下の項目を見られない | ホームの「『上長』の列を足す」を押し、人事が社員ごとに上長を入れたか |
| 社員がデータの画面でほかの人の項目を見られる | 役割グループ「社員」から、社員名簿の「全データの閲覧」を外したか（[人事パック](/ja/pack_hr)） |

## 関連項目
- [人事パック](/ja/pack_hr)
- [パック](/ja/pack)
