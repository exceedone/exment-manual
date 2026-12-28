# 総務（Exment Plugin GA）
契約書・文書の期限、点検の予定、資産の保守の期限を、ひとつのホームで見られるようにする公式プラグインです。資産の管理・サポートデスク・グループウェアが入っていれば、そこへの入口も出します。データは Exment のふつうのテーブルのままです。無料です。

- ソースコード・説明：[exceedone/exment-plugins（ga）](https://github.com/exceedone/exment-plugins/tree/main/ga)
- 名前：Exment Plugin GA（総務）。内部名は `ExmentGA` です。
- 開発中です（0.1.0）。

## できること
| 画面 | できること |
| --- | --- |
| ホーム | 契約書・文書の終わりの日が 90 日以内のもの（終了したものは除く）、点検の予定が 30 日以内のもの、資産の保守の日が 30 日以内のものを、過ぎたものを先に、あと何日・何日過ぎで出します |
| 数字のタイル | 期限の近いもの・過ぎたものの数 |
| 入口 | 各テーブルと、資産の管理・サポートデスク・グループウェアへの入口 |

どの表も、その人が見られる行だけを出します。

## 向いている会社
- 総務の人が、契約・届け出・点検・資産の保守の期限を、毎朝 1 つの画面で確かめたいところ。

## 仕事の流れ
<svg class="flow" viewBox="0 0 760 122" role="img" aria-label="仕事の流れ">
<title>総務のホームを開く → 過ぎたもの・近いものを上から片づける → 契約・点検・届け出・保守を更新する</title>
<defs><marker id="wf4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">総務（毎朝）</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">総務の</text>
<text x="235" y="56" style="font-size:13px">ホームを開く</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">過ぎたもの・近いもの</text>
<text x="415" y="56" style="font-size:13px">を上から片づける</text>
<path class="line" marker-end="url(#wf4)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">契約・点検・届け出・</text>
<text x="595" y="56" style="font-size:13px">保守を更新する</text>
<path class="line" marker-end="url(#wf4)" d="M490 47H518"/>
<text class="sub" x="380" y="108">更新は、契約管理パック・総務パック・資産管理パックの画面でします</text>
</svg>

## やりたいことから探す
| やりたいこと | 見るところ |
| --- | --- |
| はじめて入れる | [入れ方と最初の設定](/ja/plugin_ga?id=入れ方と最初の設定) |
| 期限が近いもの・過ぎたものを片づける | [使い方](/ja/plugin_ga?id=使い方) |
| 契約を管理する | [契約管理パック](/ja/pack_contract) |
| 点検・届け出・予約を管理する | [総務パック](/ja/pack_general) |
| 新しい版にする・元に戻す | [更新と元に戻す](/ja/plugin_ga?id=更新と元に戻す) |
| うまく動かない | [よくある質問](/ja/plugin_ga?id=よくある質問) |

## 動作要件
- Exment 7.3.0 以上（PHP 8.2 以上）
- 契約書・文書は[契約管理パック](/ja/pack_contract)、点検の予定は[総務パック](/ja/pack_general)（どちらも Exment 7.4）、資産の保守は[資産管理パック](/ja/pack_asset)の表です。Exment 7.3 では、ある表（資産の保守など）だけを出します。

## 入れ方と最初の設定
※公開の準備中です。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

1. 機能の管理で、使うパック（契約管理・総務・資産管理）を使うにします（[パック](/ja/pack)）。総務の人を「総務」、社員を「社員」の役割グループに入れます。総務は全部を、社員は自分が担当のものだけを見ます。
2. プラグインを入れて、「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で「総務のアプリ」をオンにします（初めはオフ）。
3. 管理者がアプリのホームを開くと、まだ権限のないパックの役割グループと［これらの役割グループに権限を付ける］ボタンが出ます（管理者だけ）。押して確かめると、その役割グループの人がアプリを使えるようになり、操作ログに残ります。あとで変えるときは、役割グループの画面で変えます。開いただけでは権限は変わりません。

![権限のボタン](img/plugin_apps/requests_r5-access-button.png)

## 使い方
1. 左のメニューの「総務」を開きます。
2. ホームの上のタイルで、過ぎたもの・近いものの数を見ます。
3. 一覧の行を押すと、その契約・点検・資産の画面が開きます。終わったら、そこで状態や次の日を更新します。

![ホーム](img/plugin_apps/ga_home-ga.png)

## 更新と元に戻す
- 新しい版は、機能の管理のお知らせから更新します（[公式プラグインとパックの一覧](/ja/plugin_official)）。
- パックの表や列が足された版の Exment にしたときは、機能の管理の［パックを更新］で足します（[パック](/ja/pack)）。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| 契約や点検が出ない | Exment 7.4 で、契約管理パック・総務パックを入れたか。Exment 7.3 では資産の保守だけが出ます |
| 資産の保守が出ない | 資産のテーブルに「次の保守日」の列があるか |
| 社員にアプリが開けない | ホームの［これらの役割グループに権限を付ける］を押したか |

## 関連項目
- [契約管理パック](/ja/pack_contract)
- [総務パック](/ja/pack_general)
- [資産管理パック](/ja/pack_asset)
