# 資産の管理（Exment Plugin Assets）
資産パックの表のまま、資産の数・貸し出しと返却・棚卸し（QR）・保守の期限を、ひとつのアプリで扱えるようにする公式プラグインです。データは Exment のふつうのテーブルのままなので、項目・ビュー・権限・API はそのまま使えます。

## 仕事の流れ
<figure class="dg" data-dg="plugin_assets" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-gear"></i>管理者</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-zip"></i><div class="dg-t"><b>資産パックを入れる</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>プラグインを入れ「資産のアプリ」をオン</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-shield"></i><div class="dg-t"><b>役割グループに権限を付ける</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>使う人</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-search"></i><div class="dg-t"><b>資産を探して貸し出す</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-back"></i><div class="dg-t"><b>返却する</b><small>（ボタン 1 つ）</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-list"></i>棚卸し</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-play"></i><div class="dg-t"><b>棚卸しを始める</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-phone"></i><div class="dg-t"><b>QR を読んで記録する</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-help"></i><div class="dg-t"><b>残りを「見つからない」に</b></div></div>
</div></div>
<figcaption>仕事の流れ</figcaption>
</figure>

## 入れ方
※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグイン](/ja/plugin_official)）。

1. テンプレートの「資産パック」を入れます（「設定：データと画面」→「テンプレート」）。資産管理者を「資産管理者」、使う人を「資産の利用者」の役割グループに入れます。
2. プラグインを入れて、「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で「資産のアプリ」をオンにします（はじめはオフ）。
3. 管理者がアプリのホームを開くと、まだ権限のないパックの役割グループと「これらの役割グループに権限を付ける」ボタンが出ます（管理者だけ）。押して確かめると、その役割グループの人がアプリを使えるようになり、操作ログに残ります。あとで変えるときは、役割グループの画面で変えます。開いただけでは権限は変わりません。

![権限のボタン](img/plugin_apps/requests_r5-access-button.png)

## ホーム
資産の数（廃棄済みを除く）・状態ごとの数・返す日を過ぎた貸出・7 日以内に返す貸出・保守の期限（30 日以内）と、自分が借りているものを出します。数は、その人が見られる行だけで数えます。

![ホーム](img/plugin_apps/assets_1-home.png)

## 貸し出しと返却
資産番号か名前で、貸し出せる資産（在庫・使用中）を探し、借りる人・返却予定日を入れて貸し出します。資産は「貸出中」になり、「使う人」が借りる人になります。返却はボタン 1 つで、資産は「在庫」に戻ります。貸し出し・返却ができるのは、資産と貸出の両方の表を編集できる人だけです。

![貸し出しと返却](img/plugin_apps/assets_2-lend-return.png)

## 棚卸し
棚卸しを始め、資産番号を入れるか、QR ラベル・バーコードを読んで「あり・見つからない・破損」を記録します。スマホでは「カメラで読む」（対応するブラウザー）か、スマホのカメラで QR ラベルを読んで開いた資産のページから記録します。最後に「残りを『見つからない』にする」でまとめて記録できます。

![棚卸し](img/plugin_apps/assets_5-stocktake.png)

## QR ラベル
資産のページを開く QR と資産番号・名前のラベルを、1 回に 200 件まで印刷します。

![QR ラベル](img/plugin_apps/assets_7-labels.png)

## 保守の期限
資産パックには保守の列がありません。管理者がホームの「『次の保守の日』の列を足す」を押すと、資産に日付の列を足します（同じ名前の列があるときは、それを使います）。
