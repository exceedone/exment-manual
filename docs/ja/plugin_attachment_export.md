# 添付ファイルの一括ダウンロード（ExmentAttachmentExport・公式プラグイン）
データの一覧で表示しているデータの添付ファイルを、1 つの zip でダウンロードするプラグインです。無料です。

※公開の準備中です（0.1.0）。公開したら、ほかの公式プラグインと同じく「機能の管理」の「無料の公式プラグイン」と [GitHub の Releases](https://github.com/exceedone/exment-plugins/releases) から入れられます（[公式プラグインとパックの一覧](/ja/plugin_official)）。

- 名前：Exment Plugin Attachment Export（添付ファイルの一括ダウンロード）。内部名は `ExmentAttachmentExport`、種類はエクスポートです。
- ソースコード：[exceedone/exment-plugins（attachment-export）](https://github.com/exceedone/exment-plugins/tree/main/attachment-export)
- 開発中です（0.1.0）。

## できること
- 一覧で絞りこんだデータ（ビューの絞りこみと検索のとおり）の、データの添付ファイルと、ファイル列・画像列のファイルを、1 つの zip にします。
- zip の中は、データごとのフォルダー（`見出し_ID/`）です。同じフォルダーに同じ名前のファイルがあるときは、番号を付けます（`a (2).pdf`）。`_README.txt` に、ファイルの数と大きさを書きます。
- その人が見られるデータのファイルだけが入ります。

## 向いている会社
- 案件・契約・申請などのデータに付けた書類を、まとめて取り出したい・渡したいところ（監査・引き継ぎ・お客さまへの提出）。

## 仕事の流れ
<figure class="dg" data-dg="plugin_attachment_export" role="group" aria-label="仕事の流れ">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-gear"></i>システム管理者</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>プラグインを入れる</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-table"></i><div class="dg-t"><b>使うテーブルを選ぶ</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>使う人</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-search"></i><div class="dg-t"><b>一覧で絞りこむ</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-zip"></i><div class="dg-t"><b>［添付ファイルをzip でダウンロード］</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>_README.txt で数を確かめる</b></div></div>
</div></div>
<figcaption>仕事の流れ</figcaption>
</figure>

## 動作要件
- Exment 7（PHP 8.2 以上、PHP の zip の拡張）

## 入れ方と設定
1. プラグインを入れます（[公式プラグインとパックの一覧](/ja/plugin_official)）。Exment SaaS では、マーケットから入れます。
2. 「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「プラグイン」→ このプラグインで、使うテーブル（`target_tables`）を選びます。

| 設定 | 初めの値 | 中身 |
| --- | --- | --- |
| 1 回の zip のファイルの数の上限（`max_files`） | 2000 | 超えると、そこで zip を止め、`_README.txt` に書きます |
| 1 回の zip の大きさの上限（MB）（`max_megabytes`） | 1024 | サーバーの一時的な場所で、この大きさまで zip を作ります |

## 使い方
1. テーブルの一覧で、ほしいデータに絞りこみます。
2. 「インポート・エクスポート」→［添付ファイルを zip でダウンロード］を押します。
3. zip を開き、`_README.txt` で数と大きさを確かめます。

## よくある質問
| 困ったこと | 見るところ |
| --- | --- |
| ボタンが出ない | プラグインの設定で、そのテーブルを選んだか |
| 途中までしか入っていない | 上限で止まりました（`_README.txt` に書いてあります）。一覧を絞りこんで、分けてダウンロードします |
| クラウドの保存先（S3）のファイル | zip を作るあいだだけ一時的な場所にコピーし、終わったら消します |

## 関連項目
- [データのインポート・エクスポート](/ja/data_import_export)
- [公式プラグインとパックの一覧](/ja/plugin_official)
