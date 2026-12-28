# よくある質問、トラブルシューティング
Exmentのインストールやアップデート、操作で、よくある質問と、困ったときの対応の方法をまとめています。  
まず下の「[症状から探す](?id=症状から探す)」をご覧ください。当てはまるものがないときは、「[ログファイル](?id=ログファイル)」でエラーの内容を確認します。  
内容は随時更新していきます。  

<div><svg class="flow-tall" viewBox="0 0 360 399" role="img" aria-label="困ったときの調べ方。1 画面のメッセージを写す、2 ログファイルを見る、3 早見表でメッセージを探す、4 直らないときは相談する。"><rect width="360" height="399" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="34" r="13" fill="#1d5fd6"/><text x="36" y="39" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">1</text><text x="58" y="39" font-size="16" fill="#0f2150" font-weight="700">画面のメッセージを写す</text><text x="58" y="61" font-size="14" fill="#0f172a">エラーの文・開いていた URL・</text><text x="58" y="82" font-size="14" fill="#0f172a">直前にした操作</text><path d="M180 97V109" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 107h14l-7 9z" fill="#0f2150"/><rect x="14" y="118" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="138" r="13" fill="#1d5fd6"/><text x="36" y="143" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">2</text><text x="58" y="143" font-size="16" fill="#0f2150" font-weight="700">ログファイルを見る</text><text x="58" y="165" font-size="14" fill="#0f172a">storage/logs/laravel.log の</text><text x="58" y="186" font-size="14" fill="#0f172a">いちばん下（新しい記録）</text><path d="M180 201V213" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 211h14l-7 9z" fill="#0f2150"/><rect x="14" y="222" width="332" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="242" r="13" fill="#127f8e"/><text x="36" y="247" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">3</text><text x="58" y="247" font-size="16" fill="#0f2150" font-weight="700">早見表で探す</text><text x="58" y="269" font-size="14" fill="#0f172a">このページの「症状から探す」</text><path d="M180 284V296" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 294h14l-7 9z" fill="#0f2150"/><rect x="14" y="305" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="325" r="13" fill="#1d5fd6"/><text x="36" y="330" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">4</text><text x="58" y="330" font-size="16" fill="#0f2150" font-weight="700">直らないとき</text><text x="58" y="352" font-size="14" fill="#0f172a">1 と 2 の内容を添えて相談する</text><text x="58" y="373" font-size="14" fill="#0f172a">パスワードなどは消しておく</text></svg></div>

## 症状から探す
画面に表示された文や、困っていることに近い行を選んでください。

### 画面にエラーが表示される

| 症状 | まず確認すること |
| --- | --- |
| 「ページの有効期限が切れました」（419） | 画面を開いたまま時間がたつと表示されます。画面を開き直してから、もう一度操作してください |
| 「送る内容が大きすぎるので、まだ保存していません」 | ファイルを小さくするか、分けて保存します。上限を変更する場合は[ファイルアップロード上限サイズ変更](/ja/additional_php_ini?id=ファイルアップロード上限サイズ変更) |
| 「保存が通信の途中で拒否されました」（403・406・413） | サーバーの前にあるファイアウォールやプロキシが止めています。[ファイアウォール・プロキシに保存を止められるとき](/ja/troubleshooting_firewall) |
| 「対象のデータは更新されました」 | ほかの人が先に保存しました。画面を更新してから、もう一度入力してください |
| 500 エラーになる、画面が空になる | [ログファイル](?id=ログファイル)の最後のエラーを確認します。IIS の場合は[IIS で 500 エラーになり、画面が空になる](?id=iis-で-500-エラーになり、画面が空になる) |
| 「Permission denied」と表示される | [ファイル・フォルダーの権限](?id=ファイル・フォルダーのpermission-deniedが発生する) |
| 「サイトは現在、メンテナンス中です」のまま変わらない | 更新やリストアが終わっていることを確認してから、[メンテナンスモードの解除](?id=メンテナンスモードの解除) |

### ログインできない

| 症状 | まず確認すること |
| --- | --- |
| パスワードを忘れた（管理者がほかにいる） | 管理者が[パスワードをリセットする](/ja/user?id=パスワードをリセットする) |
| 管理者が全員ログインできない | サーバーで[パスワードリセットコマンド](/ja/login_setting?id=パスワードリセットコマンド)を実行します |
| 「ログイン試行回数が多すぎます」 | 表示された時間だけ待ってから、もう一度ログインします |
| SSO の設定を変更したら、だれもログインできない | サーバーで[SSOログイン設定無効化](/ja/login_sso?id=ssoログイン設定無効化)を行います |
| ログインできるのに、何も表示されない | [役割グループ・権限設定のよくある問題](/ja/role_group?id=よくある問題) |

### データやメニューが見つからない

| 症状 | まず確認すること |
| --- | --- |
| あるはずのデータが一覧に表示されない | [データ一覧のよくある問題](/ja/data_grid?id=よくある問題)（権限・ビュー・フィルタ） |
| 検索しても見つからない | [検索のよくある問題](/ja/search?id=よくある問題) |
| 追加したメニューが表示されない | [メニューのよくある問題](/ja/menu?id=よくある問題) |
| 追加した列が入力画面に表示されない | [フォームのよくある問題](/ja/form?id=よくある問題) |
| データを間違えて削除した | [削除したデータの復元](/ja/deleted_data?id=復元) |

### メール・通知・自動の処理が動かない

| 症状 | まず確認すること |
| --- | --- |
| メールが 1 通も届かない | [テストメール送信](/ja/mailsend_setting?id=テストメール送信)と[よくある問題](/ja/mailsend_setting?id=よくある問題) |
| 日時の通知や自動バックアップが動かない | [cron の状態](/ja/scheduled_jobs?id=cron-の状態)と[タスクスケジュールの検証](/ja/additional_task_schedule?id=うまく動作しない場合の検証-v4-0-6以降) |

### 保存・取り込み・バックアップに失敗する

| 症状 | まず確認すること |
| --- | --- |
| 項目が多い画面を保存できない | [大量の入力項目の送信に失敗する](?id=大量の入力項目の送信に失敗する) |
| 付けたファイルの一部が保存されない | [一度に 20 個を超えるファイルを付けると、一部が保存されない](?id=一度に-20-個を超えるファイルを付けると、一部が保存されない) |
| CSV や Excel を取り込めない | [データのインポートのよくある問題](/ja/data_import_export?id=よくある問題) |
| バックアップ・リストアに失敗する | [バックアップ・リストアに失敗する](?id=バックアップ・リストアに失敗する) |

### インストール・アップデートに失敗する

| 症状 | まず確認すること |
| --- | --- |
| 「データベースに接続できませんでした」 | 画面に出ている文のとおりに、ホスト名・データベース名・ユーザー名・パスワードを確認します |
| 「SQLSTATE[HY000] [2002]」 | [初回インストール後のエラー](/ja/install_error?id=初回インストール後、管理画面にアクセス時、「sqlstate-hy000-2002-permission-denied」エラーが発生する) |
| 「Killed」と表示されて止まる、メモリが足りない | [composer require や、アップデートバッチが途中で終了する](?id=composer-requireや、アップデートバッチが途中で終了する) |
| 更新しても、前のバージョンのまま | [アップデートのよくある問題](/ja/update?id=よくある問題) |

## ログファイル
エラーなどが発生すると、その内容がログファイルに書き込まれます。  
ログファイルは、Exmentのルートプロジェクトフォルダーを基準にして、次の場所にあります。  
/storage/logs/laravel.log


## インストール・アップデート

### ファイル・フォルダーのPermission Deniedが発生する
かんたんインストールの実行時や、ログファイルへの書き込み時に、権限エラーが発生することがあります。  
また、システム要件の確認で、次のエラーが表示されることがあります。  

![インストール画面_設定](img/troubleshooting/file_permission1.png)  

Webサーバーを実行するユーザー(apache, www-dataなど)の権限が足りない可能性があります。  
Exmentのプロジェクトフォルダーのうち、次のフォルダーに、このユーザーの書き込み権限を追加してください。  

- storage
- bootstrap/cache

Web画面からインストールする「[かんたんインストール](/ja/quickstart_easy)」の場合は、これに加えて、次のフォルダーにも、同じユーザーの書き込み権限が必要です。  
※インストール時のみ必要です。より厳密に権限を設定する場合は、かんたんインストールのあとに、フォルダーの書き込み権限を削除してください。

- .env
- app
- config
- public
- resources

### IIS で 500 エラーになり、画面が空になる
IIS の実行ユーザー（IIS_IUSRS）が `storage` と `bootstrap\cache` に書き込めるようにし、`bootstrap\cache` のフォルダーがあることも確かめてください（無いと、Exment の画面より前に Laravel が止まります）。

### composer requireや、アップデートバッチが途中で終了する
Linuxへのインストール時に、composer requireコマンドや、アップデートバッチを実行すると、次のように表示されることがあります。  

```
# パターン1
Killed

# パターン2
mmap() failed: [12] Cannot allocate memory
PHP Fatal error:  Out of memory (allocated XXXXX) (tried to allocate XXXXX bytes) in phar:///usr/local/bin/composer/src/Composer/Console/Application.php on line 82

# パターン3
Fatal error: Allowed memory size of XXXXXXXX bytes exhausted
```

これは、メモリ不足によるエラーです。  
次のいずれかの対応で解決することがあります。

#### swap作成
次のコマンドでswap(メモリ不足時に、ディスクをメモリの代わりに使用する領域)を作成してから、もう一度インストールやアップデートを行ってください。  
※環境に応じて、コマンドの頭に"sudo"を追加してください。

~~~
dd if=/dev/zero of=/swapfile bs=2M count=2048
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
~~~

#### メモリ上限の変更
以下の内容を実施してください。

- php.iniファイルのmemory_limitを修正します。

```
memory_limit=000M #適宜、現在よりサイズを大きくする
memory_limit=-1 #もしくはこちらの指定。メモリを無制限に使用する可能性があるので、自己責任で設定してください
```

- composerの環境変数を設定(アップデート時の問題の場合、バッチに追加してください)

```
COMPOSER_MEMORY_LIMIT=-1 composer update
```


### 手動インストールやアップデート時、composerエラーが発生する

手動インストールやアップデートの実行時に、次のようなエラーが発生することがあります。

```
Installation failed, reverting ./composer.json to its original content.

  [RuntimeException]
  Could not load package XXX/XXX in http://repo.packagist.org: [UnexpectedValueException] Could not parse version constraint ~4.*: Invalid version string "~4.*"
```

この場合、composerのバージョンを上げると、解決することがあります。composerを最新版に更新してください。  
**※環境によって、更新方法が異なる場合があります。下の(1)から(3)のいずれかで、composerの更新をお試しください。**


#### (1)以下のコマンドを実施

```
composer selfupdate
```

#### (2)以下のコマンドを実施

```
composer self-update
```

#### (3)上記のどちらでも更新ができない場合、以下の手順を実施

- ##### composer削除
すでにインストールされているcomposerを、一度削除します。

```
# Linux・Macの場合
which composer
# Windowsの場合
where composer
#結果例 : /usr/bin/composer
###以下のコマンドを実施
rm /usr/bin/composer
```

- ##### composer再インストール
以下の手順で、composerを再インストールしてください。
    - [公式サイト](https://getcomposer.org/download/)
    - [Windows版 解説サイト](https://weblabo.oscasierra.net/php-composer-windows-install/)
    - [Linux版 解説サイト](https://weblabo.oscasierra.net/php-composer-centos-install/)
    - [Mac版 解説サイト](https://weblabo.oscasierra.net/php-composer-macos-homebrew-install/)

### composer updateコマンドの実行時、"LogicException Invalid key supplied "エラーが発生する  
composer updateコマンドの実行時に、次のようなエラーが発生することがあります。

```
   LogicException	
	
  Invalid key supplied	
	
  at vendor/league/oauth2-server/src/CryptKey.php:67	
     63▕             if (!$this->isValidKey($this->keyContents, $this->passPhrase ?? '')) {	
     64▕                 throw new LogicException('Unable to read key from file ' . $keyPath);	
     65▕             }	
     66▕         } else {	
  ➜  67▕             throw new LogicException('Invalid key supplied');	
     68▕         }	
     69▕	
     70▕         if ($keyPermissionsCheck === true) {	
     71▕             // Verify the permissions of the key	
	
      +17 vendor frames	
	
  18  [internal]:0	
      Illuminate\Foundation\Application::Illuminate\Foundation\{closure}()	
      +5 vendor frames	
	
  24  artisan:35	
      Illuminate\Foundation\Console\Kernel::handle()	
```

#### この場合、以下のコマンドで、API利用を無効化してから、Laravelのキーを作成してください。

```
# API利用を無効化する。
UPDATE `systems` SET `system_value` = '0' WHERE `systems`.`system_name` = 'api_available';

# Laravelのキーを作成する
php artisan passport:keys	

# API利用を有効化する。
UPDATE `systems` SET `system_value` = '1' WHERE `systems`.`system_name` = 'api_available';
```

### アップデートバッチの実行やcomposer requireコマンドの実行時、"require ext-gd "、"require ext-sodium "、"require ext-zip "エラーが発生する
アップデートバッチやcomposer requireコマンドの実行時に、次のように表示されることがあります。
```
  Problem 1
    - phpoffice/phpspreadsheet[1.23.0, ..., 1.29.0] require ext-gd * -> it is missing from your system. Install or enable PHP's gd extension.
```
```
  Problem 1
    - lcobucci/jwt[5.0.0, ..., 5.3.0] require ext-sodium * -> it is missing from your system. Install or enable PHP's sodium extension.
```
```
  Problem 1
    - exceedone/exment[v5.0.0, ..., v5.0.11] require phpoffice/phpspreadsheet ^1.23.0 -> satisfiable by phpoffice/phpspreadsheet[1.23.0, ..., 1.29.0].
    - phpoffice/phpspreadsheet[1.23.0, ..., 1.29.0] require ext-zip * -> it is missing from your system. Install or enable PHP's zip extension.
    - Root composer.json requires exceedone/exment ^5.0 -> satisfiable by exceedone/exment[v5.0.0, ..., v5.0.11].
```
この場合、表示されたPHPの拡張機能(php extension)を有効にしてください。
#### Linuxの場合
~~~
# Ubuntu server
sudo apt-get install php8.2-gd php8.2-zip

# Centos server
sudo yum install gd gd-devel php-gd php-pecl-zip.x86_64
~~~

#### Mac／Windowsの場合

##### (1) php.iniファイルのパスを取得

~~~
# 以下のコマンドを実行します。php.iniファイルのパスは「Loaded Configuration File」の行に表示されます。

php --ini
~~~

##### (2) php.iniファイルを修正

~~~
# 下記をコメントアウトを解除する
extension=gd

# 下記をコメントアウトを解除する
extension=sodium

# 下記をコメントアウトを解除する
extension=zip
~~~



### 初回インストール後、管理画面にアクセス時、「SQLSTATE[HY000][202] Permission denied」エラーが発生する
ApacheからMySQLにアクセスするときに、SELinux(Linuxのセキュリティ機能)の設定が必要になることがあります。  
このエラーが発生した場合は、次のコマンドを実行してください。

~~~
sudo setsebool -P httpd_can_network_connect_db=1
~~~


### アップデート時、「Migrating: 2019_08_19_000000_create_failed_jobs_table」でエラーが発生する
アップデートでデータベースを更新する処理の途中で、次のようなメッセージが表示されることがあります。  
~~~
Migrating: 2019_08_19_000000_create_failed_jobs_table  
SQLSTATE[42S01]: Base table or view already exists: 1050 Table 'failed_jobs' already exists。  
~~~

この場合は、次の順に対応してください。

1. 「インストール先のフォルダー\database\migrations」にある「2019_08_19_000000_create_failed_jobs_table」ファイルを削除します。
2. もう一度、アップデートを実行します。


### レンタルサーバーで、「composer require」などのコマンドを実行時に、「Killed」と表示される
メモリに負荷がかかったときに発生することがあります(常に発生するわけではありません)。  
この表示が出た場合は、コマンドの先頭に「nice -n 20」を付けて、composerを実行してください。コマンドの実行優先度が下がります。

~~~
nice -n 20 composer .....
~~~

※この方法で実行しても、もう一度「Killed」と表示されることがあります。ご了承ください。


### composerのパスを通すには
composerのパスを通す(composerの場所を設定する)手順です。  

#### 設定値を追加する
- [こちらの手順](/ja/config)の「Composerパス」で、composerまでのパスを設定します。

```
# 例：以下のコマンドを実行
which composer
#出力例：/usr/local/bin/composer

# 以下の値を.envに記入
EXMENT_COMPOSER_PATH=/usr/local/bin/composer
```

- これにより、composerまでのパスが通ります。


### メンテナンスモードの解除
データベースのリストア中は、メンテナンスモードになります。  
リストアが終わると、メンテナンスモードは自動的に解除されます。何らかの理由で解除されなかった場合は、次の手順で手動で解除してください。

- プロジェクトのルートフォルダーで、以下のコマンドを実施してください。  

```
php artisan up
```



## バックアップ・リストア

### バックアップ・リストアに失敗する
バックアップ画面やコマンドで、以下のようなメッセージが表示される場合があります。

![バックアップ画面](img/backup/backup_error.png)  

もしくは、インストール画面に以下のように表示される場合があります。
![バックアップ画面](img/backup/backup_error2.png)  

このエラーが表示されるときは、バックアップ・リストアに必要な設定ができていない可能性があります。  
以下の2点をご確認ください。

#### mysql-clientがWebサーバーにインストールされていない、パスが通っていない  
Exmentのバックアップ・リストアでは、以下のコマンドを、Webサーバー上で実行しています。  

- mysqlコマンド
- mysqldumpコマンド  

**コマンドがインストールされていない場合**は、mysqlコマンド・mysqldumpコマンドをインストールしてください。  
インストールの方法は、環境によって異なります。  
例：[Amazon Linux 2](http://tech-wiki.pomme-verte.net/?p=793)  

**パスが通っていない場合**(Webサーバーを動作させるユーザーから、mysqlコマンド・mysqldumpコマンドの場所が見つからない場合)は、次の方法で、フルパスでコマンドを実行できるようにしてください。  
※設定変更の詳細は、[こちら](/ja/config)からご確認ください。  

- envファイルを開く。  
- 以下の記載を追加する。  

```
EXMENT_MYSQL_BIN_DIR=("mysql"実行ファイルがあるフォルダまでのパス)
#例
EXMENT_MYSQL_BIN_DIR=/usr/bin
```
※「EXMENT_MYSQL_BIN_DIR="C:\MySQL\bin"」のようにパスをダブルコーテーションで囲った場合、一部の環境で正しく認識されないことがあります。「EXMENT_MYSQL_BIN_DIR=C:\MySQL\bin」のようにそのまま記載することをお勧めします。

#### php.iniで"safe_mode=Off"を追加する
※safe_modeは、PHP 5.4で廃止された設定です。現在のExment(PHP 8.2以上)では、この手順は必要ありません。古い環境をお使いの場合のみご確認ください。  

mysqlコマンド・mysqldumpコマンドをサーバーから実行するため、safe_modeをOffにする必要があります。  
次の手順を実施してください。

- php.iniファイルを開く。
- 以下の内容を追記する。

```
safe_mode=Off
```

## その他
### 大量の入力項目の送信に失敗する
現在、一部の設定画面で、1つの画面に非常に多くの入力項目があると、正常に動作しないことがあります。

- 原因：実際のPOST値が、PHPの設定値「max_input_vars（一度にPOSTできる上限数）」を超えたときに発生します。
- 対応：[PHP設定値変更](/ja/additional_php_ini)を行い、パラメータ値を変更してください。
  
現在、以下の機能で発生しやすいことを確認しています。

- ワークフロー利用設定で、テーブル数・ワークフロー数が多い場合
- カスタムフォーム設定画面で、登録する列項目の件数が非常に多い場合
- カスタムデータ入力画面で、項目の件数が非常に多い場合

### 一度に 20 個を超えるファイルを付けると、一部が保存されない
- 原因：PHP の設定値「max_file_uploads（1 回に送れるファイルの数）」の初期値は 20 です。1 回の保存で 20 個を超えるファイルを送ると、21 個目からのファイルは PHP が受け取らず、保存されません。
- 対応：[PHP設定値変更](/ja/additional_php_ini)で `max_file_uploads` を大きくしてください（例：100）。または、ファイルを 20 個以下ずつに分けて保存してください。

### Excelをテンプレートとしたドキュメント出力で、画像の出力に失敗する
Exmentのプラグイン(ドキュメント出力、もしくはエクスポート)機能で、画像を含むExcelテンプレートを使ってドキュメント出力を行うと、出力されたファイルに画像が含まれないことがあります。  
これは、使用しているライブラリ「PhpSpreadSheet」のバージョンによって発生することがあります。次の手順を行ってください。  

※以下は、Exment v4.x以前(PHP7.X)をご利用の場合の手順です。Exment v7.0.0では、PhpSpreadSheet 1.29以上が自動的にインストールされるため、以下の手順は不要です。

#### PHPのバージョンが7.3、7.4の場合
現時点(2022/02/25)のPhpSpreadSheetの最新版である1.22.0では、本現象は発生しません。  
PhpSpreadSheetを、以下の手順で1.22.0に変更してください。  

```
composer require phpoffice/phpspreadsheet=~1.22.0
```

#### PHPのバージョンが7.2の場合
PhpSpreadSheet1.22.0は、PHP7.2に対応していません。  
そのため、お手数ですが、PHPのバージョンを7.3以上にアップデートしてください。

