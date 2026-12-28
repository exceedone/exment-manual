# 資産の管理（Exment Plugin Assets）
資産パックの表のまま、資産の数・貸し出しと返却・棚卸し（QR）・保守の期限を、ひとつのアプリで扱えるようにする公式プラグインです。データは Exment のふつうのテーブルのままなので、項目・ビュー・権限・API はそのまま使えます。

## 仕事の流れ
<svg class="flow" viewBox="0 0 760 252" role="img" aria-label="仕事の流れ">
<title>資産パックを入れる → プラグインを入れ「資産のアプリ」をオン → 役割グループに権限を付ける → 資産を探して貸し出す → 返却する（ボタン 1 つ） → 棚卸しを始める → QR を読んで記録する → 残りを「見つからない」に</title>
<defs><marker id="nf0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">管理者</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">資産パックを</text>
<text x="235" y="56" style="font-size:13px">入れる</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">プラグインを入れ</text>
<text x="415" y="56" style="font-size:13px">「資産のアプリ」をオン</text>
<path class="line" marker-end="url(#nf0)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">役割グループに</text>
<text x="595" y="56" style="font-size:13px">権限を付ける</text>
<path class="line" marker-end="url(#nf0)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">使う人</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">資産を探して</text>
<text x="235" y="134" style="font-size:13px">貸し出す</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">返却する</text>
<text x="415" y="134" style="font-size:13px">（ボタン 1 つ）</text>
<path class="line" marker-end="url(#nf0)" d="M310 125H338"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">棚卸し</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="194" style="font-size:13px">棚卸しを</text>
<text x="235" y="212" style="font-size:13px">始める</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="194" style="font-size:13px">QR を読んで</text>
<text x="415" y="212" style="font-size:13px">記録する</text>
<path class="line" marker-end="url(#nf0)" d="M310 203H338"/>
<rect class="box" x="520" y="178" width="150" height="50" rx="8"/>
<text x="595" y="194" style="font-size:13px">残りを</text>
<text x="595" y="212" style="font-size:13px">「見つからない」に</text>
<path class="line" marker-end="url(#nf0)" d="M490 203H518"/>
<path class="line" marker-end="url(#nf0)" d="M595 72V86H235V98"/>
<path class="line" marker-end="url(#nf0)" d="M415 150V164H235V176"/>
</svg>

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
