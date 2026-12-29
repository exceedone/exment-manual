# コマンド一覧
Exmentで使用できる主なコマンドの一覧です。  
システムの中で使っているコマンドや、開発用のコマンドも含みます。  
詳しい説明へのリンクがある項目は、リンク先もご確認ください。

## インストール・アップデート

### インストール

Exmentを手動でインストールするためのコマンドです。  
詳細は[こちら](/ja/quickstart_manual)をご確認ください。   
※インストールには、このコマンドのほかにも必要な作業があります。インストールするときは、基本的に上のリンク先の手順に従ってください。

```
php artisan exment:install
```

### アップデート
Exmentを手動でアップデートするためのコマンドです。  
詳細は[こちら](/ja/update)をご確認ください。  
版ごとの使い方は、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。  
※アップデートには、このコマンドのほかにも必要な作業があります。アップデートするときは、基本的に上のリンク先の手順に従ってください。

```
php artisan exment:update
```

7.3.12 以降・7.2.16 以降は、確認を聞かずに進みます。それより前の版を、スクリプトや cron から動かすときは、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

### css・jsファイルなど発行
パッケージ内のcss、js、画像ファイルや、設定ファイルなどの一式を、Laravelの既定のパスへ発行します。

```
php artisan exment:publish
```

### サーバー設定時の初期ファイル・フォルダー設定
主にLinux環境で、Exmentの実行に必要なファイル・フォルダーの所有者とパーミッションを設定します。  
詳細は[こちら](/ja/server?id=初期フォルダ自動生成)をご確認ください。  

```
php artisan exment:setup-dir {--user=} {--group=} {--easy=0} {--easy_clear=0}
```

### システム要件の確認
PHPのバージョンや拡張機能、フォルダーの書き込み権限など、Exmentの実行に必要なシステム要件を満たしているかどうかを確認し、結果を表示します。  
詳細は[こちら](/ja/server)の「システム要件確認」をご確認ください。

```
php artisan exment:checkrequire
```

### テンプレートの取り込みで崩れたフォームとビューを確かめる
7.3.5 までに、同じテンプレートを（テーブル名を変えて）もう一度取り込んだサイトでは、前のテーブルのフォームやビューが新しいテーブルに移り、列が 2 回、3 回と並んでいることがあります。そのようなサイトの管理者は、7.3.6 以降に上げたあとで、次のコマンドを実行してください。

```
php artisan exment:check-template-views {--fix} {--table=テーブル名}
```

- `php artisan exment:check-template-views` は確かめるだけで、何も変えません。テーブルごとに、ほかのテーブルの列を指している行、同じ列が重なっている行、フォームや「全データ」ビューがない、列のあるテーブル（システムのテーブルは除きます）を出します。そのテーブルの列をほかのテーブルのフォームやビューが持っていれば、それも元のフォームやビューと思われるものとして出します。問題がなければ「No problems found.」と出ます。
- `--fix` を付けると、安全に直せるものだけを直します。ほかのテーブルの列を指している行と、重なった行（最初の 1 つは残します）を消し、ないフォームと「全データ」ビューを、新しいテーブルと同じやり方で作ります。直したことは画面とログに出ます。先にバックアップを取ってください。`--table=テーブル名` で、テーブルを絞れます。
- 新しいテーブルに移ってしまったフォームやビューは、元のテーブルへは戻しません。どのテーブルのものだったか、はっきりしないためです。これは「needs a person」（人が確かめるもの）として、番号と名前、元と思われるテーブルを出します。`--fix` のあとは出なくなるので、出た内容を残しておき、必要なら元のテーブルでフォームやビューを作り直してください。



## データインポート・エクスポート・データ削除

### データエクスポート
データのエクスポートをコマンドから実行します。  
詳細は[こちら](/ja/data_cmd_import_export?id=データエクスポート)をご確認ください。

```
php artisan exment:export (テーブル名)
```

### データエクスポート(chunkモード)
データのエクスポート(chunkモード、分割出力)をコマンドから実行します。  
詳細は[こちら](/ja/data_cmd_import_export#export_chunk)をご確認ください。

```
php artisan exment:chunkexport (テーブル名)
```


### データインポート
データのインポートをコマンドから実行します。  
詳細は[こちら](/ja/data_cmd_import_export?id=データインポート)をご確認ください。

```
php artisan exment:import {フォルダ名}
```


### データインポート - 画像・ファイル列の添付ファイル取込
Exmentのカスタム列種類「画像」「ファイル」列に、添付ファイルを一括で登録できます。  
詳細は[こちら](/ja/data_cmd_import_export#import_file)をご確認ください。

```
php artisan exment:file-import {フォルダ名}
```


### データインポート - ドキュメント(添付ファイル)一覧
指定したカスタムデータのドキュメント(添付ファイル)に、ファイルを一括で登録できます。  
詳細は[こちら](/ja/data_cmd_import_export#import_document)をご確認ください。

```
php artisan exment:document-import {フォルダ名}
```


### 大量データ一括投入
大量データ一括投入を、コマンドから行います。  
詳細は[こちら](/ja/data_bulk_insert)をご確認ください。

```
php artisan exment:bulkinsert {フォルダ名}
```


### カスタムデータのリフレッシュ
Exmentに登録しているカスタムデータを、リフレッシュ(一括削除)します。  
テーブル定義のみ残し、テストデータを削除する場合などにご利用ください。  
<span class="red">※消したデータは元に戻せません。先に[バックアップ](/ja/backup)を取ってください。</span>  
詳細は[こちら](/ja/refresh_data)をご確認ください。

```
php artisan exment:refreshdata
```


### カスタムデータのリフレッシュ(指定のテーブル)
Exmentに登録しているカスタムデータのうち、指定したテーブルのデータを、リフレッシュ(一括削除)します。  
テーブル定義のみ残し、テストデータを削除する場合などにご利用ください。  
<span class="red">※消したデータは元に戻せません。先に[バックアップ](/ja/backup)を取ってください。</span>  
詳細は[こちら](/ja/refresh_data)をご確認ください。

```
php artisan exment:refreshtable (テーブル名)
```


### 操作ログの削除
[操作ログ](/ja/logs)のデータを削除します。次のオプションを指定できます。

- --keep-days=(日数。指定した日数前の日の 0:00 より前の操作ログを削除します（1 なら、きのうの 0:00 より前）。1以上の整数を指定します。未指定の場合、すべての操作ログを削除します)
- --force(指定した場合、削除前の確認メッセージを表示せずに実行します)

<span class="red">※「--keep-days」を指定しない場合、すべての操作ログが削除されますので、ご注意ください。</span>  
※確認メッセージを表示できない環境(cronなど)では、「--force」を指定しない場合、削除は行われません。

```
php artisan exment:log-clear {--keep-days=} {--force}

# 180日より前の操作ログを、確認メッセージを表示せずに削除する場合
php artisan exment:log-clear --keep-days=180 --force
```


### 数値の列のインデックス
(v7.3.15以降)  
検索インデックスのある数値の列（整数・小数・通貨。複数の値を持たない列）に、数値の列とそのインデックスを足します。数値の列での並べかえと、範囲の絞りこみが、インデックスを使って速くなります。MySQL 8.0 以上・MariaDB 10.11 以上で使えます（それより前の版と SQL Server では動かず、並べかえは今までどおりです）。

- {table}(テーブル名かテーブルの ID。すべてのテーブルのときは、かわりに --all を指定します)
- --column=(列名。複数指定できます。省略すると、そのテーブルの、検索インデックスのある数値の列すべてです)
- --dry-run(何も変えずに、列ごとの行の数と、かかる時間の見こみを表示します)
- --drop(足した数値の列とインデックスを外します)
- --allow-lock(書きこみを止めずにインデックスを作れないとサーバーが断ったとき、テーブルをロックして作ります。使う人のいない時間に指定します)

<span class="red">※はじめに「--all --dry-run」で、対象の列とかかる時間を確かめてください。</span>  
※インデックスは保存を止めずに作ります。使われていて混んでいるテーブルは飛ばすので、あとでもう一度実行してください。  
※v7.3.15 以降に検索インデックスを新しく付けた数値の列には、すぐに数値の列ができます。それより前から検索インデックスのある列は、このコマンドを実行したときだけです。  
※数値の列があると、REST API もその列を数として並べ、`gt`・`gte`・`lt`・`lte` を数としてくらべます。前の動きにもどすときは、`.env` に `EXMENT_SORT_NUMBER_CAST=true` を書くか、`--drop` を実行します。

```
php artisan exment:index-numeric {table?} {--column=*} {--all} {--dry-run} {--drop} {--allow-lock}

# すべてのテーブルで、何が変わるかを確かめる場合
php artisan exment:index-numeric --all --dry-run

# すべてのテーブルで実行する場合
php artisan exment:index-numeric --all

# 1 つのテーブルだけで実行する場合
php artisan exment:index-numeric <テーブル名>
```







## バックアップ・リストア

### バックアップ
Exmentのバックアップを実行します。画面から実行するバックアップ機能と同等です。  
詳細は[こちら](/ja/backup#backup_command)をご確認ください。  

```
php artisan exment:backup
```

### リストア
Exmentのリストアを実行します。画面から実行するリストア機能と同等です。  
<span class="red">※今のデータは、バックアップの内容に置きかわります。</span>`--backup-first` を付けると、先に今のデータのバックアップを取ります。  
詳細は[こちら](/ja/backup#restore_command)をご確認ください。  

```
php artisan exment:restore (zipファイル名)
```


## バッチ・スケジュール
### プラグインバッチ実行
Exmentに登録しているバッチを実行します。  
実行するプラグインは、プラグインのID(下の例の「1」)、「--name=(プラグイン名)」、「--uuid=(プラグインのuuid)」のいずれかで指定します。  
詳細は[こちら](/ja/plugin_quickstart_batch)をご確認ください。

```
php artisan exment:batch 1
```


### スケジュール実行
Exmentに登録しているスケジューラに従い、ジョブを実行します。  
詳細は[こちら](/ja/additional_task_schedule)をご確認ください。

```
php artisan exment:schedule
```


### 通知(時間の経過)を実行
実施トリガーが「時間の経過」の通知を、「通知時間」の設定に関係なく、即時に実行します。  
対象の通知は、通知のID、「--name=(通知名(英数字))」、「--suuid=(通知のsuuid)」のいずれかで指定します。  
※有効フラグがNOの通知も実行されます。  
詳細は[こちら](/ja/notify)をご確認ください。

```
php artisan exment:notify {id?} {--name=} {--suuid=}

# 例：IDが3の通知を実行する場合
php artisan exment:notify 3
```


### 通知(時間の経過)を、通知時間に従って実行
実施トリガーが「時間の経過」で、有効フラグがYESの通知のうち、「通知時間」が現在の時刻(時)と一致する通知を実行します。  
※通常は、「スケジュール実行」(exment:schedule)の中で同じ処理が実行されるため、このコマンドを個別に実行する必要はありません。

```
php artisan exment:notifyschedule
```


### 安否確認(地震情報の確認)
地震情報を取得し、[安否確認](/ja/safety_check)の自動送信の条件に一致する地震があった場合は、安否確認を送信します。  
[タスクスケジュール](/ja/additional_task_schedule)により、5 分ごとに実行されます（初期値。`EXMENT_SAFETY_CHECK_WATCH_INTERVAL` で変えられます）。  
※システム設定の「地震発生時に自動送信する」がNOの場合は、何も実行しません。

```
php artisan exment:safetywatch
```



## 全文検索エンジン(Meilisearch)
全文検索エンジン「Meilisearch」を使用する場合のコマンドです。  
各コマンドの詳細は[こちら](/ja/additional_meilisearch)をご確認ください。

|コマンド|内容|
|---|---|
|php artisan exment:meili-index {--fresh} {--force}|データベースの内容から、インデックスを作成します。「--fresh」を指定した場合、インデックスをすべて作成しなおします。詳細は[こちら](/ja/additional_meilisearch?id=インデックスの再作成)をご確認ください。|
|php artisan exment:meili-reconcile {--dry-run} {--table=}|データベースとインデックスの差異を修復します。詳細は[こちら](/ja/additional_meilisearch?id=差異の修復)をご確認ください。|
|php artisan exment:meili-settings {--show}|インデックスの設定(言語・シノニム・ストップワードなど)を反映します。「--show」を指定した場合、現在の設定内容を表示します。詳細は[こちら](/ja/additional_meilisearch?id=設定のみの反映)をご確認ください。|
|php artisan exment:meili-health {--failed}|Meilisearchとの接続状態と、登録されているドキュメント件数を表示します。「--failed」を指定した場合、同期待ちのジョブと、同期に失敗したジョブの件数もあわせて表示します。|
|php artisan exment:meili-search (キーワード) {--limit=10} {--table=} {--highlight} {--facets}|Meilisearchで検索を行い、検索結果と処理時間を表示します。動作確認用のコマンドです。詳細は[こちら](/ja/additional_meilisearch?id=動作確認)をご確認ください。|



## その他、開発用

### Exmentバージョン
現在インストールされている、Exmentのバージョンを表示します。

```
php artisan exment:version
```


### パスワードリセット
Exmentのログインパスワードのリセットを、コマンドから実行します。  
詳細は[こちら](/ja/login_setting?id=パスワードリセットコマンド)をご確認ください。

```
php artisan exment:resetpassword --email=(対象ユーザーのメールアドレス) --password=(変更後パスワード)
```

### APIクライアントの一覧表示
[API設定](/ja/api)で登録しているクライアントの一覧を表示します。クライアントごとに、名前、種類、ユーザーID、Client ID、Client Secret、リダイレクトURLを表示します。  
<span class="red">※Client Secretが表示されます。実行結果の取り扱いにご注意ください。</span>

```
php artisan passport:clientlist
```

### ワークフローのデータのリセット 
進行中のワークフローのデータをリセットします。何らかの理由で、ワークフローを進められなくなった場合に実行してください。  
<span class="red">※これまでのアクションの履歴も消え、元に戻せません。確認は出ずに、すぐ実行されます。</span>  
詳細は[こちら](/ja/workflow_execution?id=ワークフローのデータのリセット)をご確認ください。

```
php artisan exment:workflow-clear (テーブル名) (ID)
```


### LINE連携コードの発行
指定したユーザーの、LINEアカウント連携用の連携コードと、連携用のURL(ディープリンク)を発行します。  
連携用のURLを、LINE公式アカウントを友だち追加したスマートフォンで開き、表示されたメッセージを送信すると、連携が完了します。  
※通常は、[LINE連携](/ja/line?id=lineアカウント連携)の画面から、各ユーザーが連携してください。  
※「ユーザーのID」には、ユーザーのデータのID(数値)を指定します。ユーザーコードではありません。  
<span class="red">※すでにLINEアカウントを連携しているユーザーに実行すると、現在の連携は解除されます。</span>

```
php artisan exment:line-linkcode (ユーザーのID)
```



### テストデータ作成
Exmentのテストデータ一式を作成します。  
<span class="red">※データベースの表をすべて消して、インストールからやり直します。登録したデータだけでなく、テーブルの設定・ユーザー・システム設定も消えます。実際に使っているサイトでは実行しないでください。</span>

```
php artisan exment:inittest
```


### メール送信テスト
Exmentのメール設定に従って、メール送信テストを行います。  
詳細は[こちら](/ja/mailsend_setting?id=コマンドから実行)をご確認ください。

```
php artisan exment:notifytest --to=(メール送信先)
```

### 言語ファイル対応漏れ確認
Laravelの言語ファイルで、パッケージへの反映が漏れている言語・単語を確認します。

```
php artisan exment:checklang
```


### データパッチ
データベースに登録されているデータの補正が必要になった場合に実行するコマンドです。  
※通常は、アップデートの実行時に自動的に実行されます。  
※実施アクションは、ソース"src/Console/PatchDataCommand.php"を直接ご確認ください。

```
php artisan exment:patchdata {実施アクション}
```



### データベースの接続確認
データベースに接続されているかどうかを確認します。  
接続されている場合は「Connected」と表示して終了コード 0 を、接続されていない場合は「Not Connected」と表示して 0 以外の終了コード（1）を返します。  
（v7.3.13 から。v7.3.12 までは逆で、接続されている場合は1、接続されていない場合は0を返していました。）

```
php artisan exment:check-connection
```
