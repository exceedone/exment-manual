# 通知時の添付ファイルの暗号化
通知メールには、添付ファイルを付けられます。  
この設定を行うと、システムが添付ファイルを自動で暗号化してから送信します（パスワード付きの zip ファイルになります）。zip ファイルのパスワードは、別のメールで送信されます。

必要な設定は、次の 2 つです。

1. `.env` に 1 行を追加する（Windows・Linux 共通）
2. サーバーに、zip ファイルを作成するソフトウェアをインストールする（Windows と Linux で異なります）

## Windows、Linux共通

- 次の内容を `.env` に追加します。

~~~
EXMENT_ARCHIVE_MAIL_ATTACHMENT=1
~~~

## Windows
- 暗号化した zip ファイルを作成するために、7-Zip をインストールします。  
[7-Zip](https://7-zip.opensource.jp/)
- 7-Zip を「C:\Program Files\7-Zip」以外の場所にインストールした場合は、`.env` の `EXMENT_7ZIP_DIR` に、7z.exe があるフォルダーを設定してください。

## Linux
- yum などの OS のパッケージ管理コマンドで、zip をインストールします。

~~~
# CentOSの場合
yum install zip
~~~

## 書きかえを反映する
- `.env` を書きかえたあとは、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。

これで設定は完了です。
