# 添付ファイルの一括ダウンロード（ExmentAttachmentExport・公式プラグイン）
データの一覧で表示しているデータの添付ファイルを、1 つの zip でダウンロードするプラグインです。無料です。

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
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="仕事の流れ">
<title>プラグインを入れる → 使うテーブルを選ぶ → 一覧で絞りこむ → ［添付ファイルをzip でダウンロード］ → _README.txt で数を確かめる</title>
<defs><marker id="nf1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">システム</text>
<text class="left" x="18" y="56">管理者</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">プラグインを</text>
<text x="235" y="56" style="font-size:13px">入れる</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">使うテーブルを</text>
<text x="415" y="56" style="font-size:13px">選ぶ</text>
<path class="line" marker-end="url(#nf1)" d="M310 47H338"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">使う人</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">一覧で</text>
<text x="235" y="134" style="font-size:13px">絞りこむ</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">［添付ファイルを</text>
<text x="415" y="134" style="font-size:13px">zip でダウンロード］</text>
<path class="line" marker-end="url(#nf1)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">_README.txt で</text>
<text x="595" y="134" style="font-size:13px">数を確かめる</text>
<path class="line" marker-end="url(#nf1)" d="M490 125H518"/>
<path class="line" marker-end="url(#nf1)" d="M415 72V86H235V98"/>
</svg>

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
