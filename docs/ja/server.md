# サーバー設定
Exment を入れる前に用意する、Web サーバーとデータベースの設定をまとめたページです。  
サーバーを用意するインフラ担当者のためのページです。お使いの環境に合う手順で、設定してください。

このページで行うことは、次の 4 つです。

1. Web サーバーを用意する（下の「[Webサーバー](/ja/server?id=webサーバー)」）
2. composer を入れる（下の「[composer導入](/ja/server?id=composer導入)」）
3. データベースを用意する（下の「[データベース](/ja/server?id=データベース)」）
4. Exment のアプリをインストールする（下の「[アプリのインストール](/ja/server?id=アプリのインストール)」）

必要な PHP・データベースの版は、下の「[動作環境](/ja/server?id=動作環境)」にあります。

- <span class="red bold">※インストール手順やサーバー構築についての個別のお問い合わせは、お受けしていません。個別の対応が必要なときは、有償のサポートをご利用ください。</span>
- 下の一覧にない環境のマニュアルは、ご用意していません。ご了承ください。

## Webサーバー
次のどれかの手順で、Web サーバーを用意してください。

| こんなとき | 手順 |
| --- | --- |
| まずは手持ちのパソコンに入れてみたい（Windows） | [XAMPP構築(開発・検証環境) Windows](/ja/install_xampp) |
| まずは手持ちのパソコンに入れてみたい（Mac） | [XAMPP構築(開発・検証環境) Mac](/ja/install_xampp_mac) |
| 公開して、ほかのメンバーやスマートフォンからも手軽に使いたい | [レンタルサーバー構築](/ja/install_rental)（SSH なしで入れるときは[かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)） |
| Linux（CentOS Stream など）に入れたい | [Linuxに構築](/ja/install_centos_stream)（CentOS 8 で構築していた方は[こちら](/ja/install_linux)） |
| Windows の IIS に入れたい | [IISに構築](/ja/install_iis) |
| AWS に 1 台で入れたい | [AWSに構築-シングル構成](/ja/install_aws_single) |
| AWS に、止まりにくい形（冗長化）で入れたい | [AWSに構築-冗長化](/ja/install_aws)・[(上級者向け)冗長化](/ja/redundant) |
| Docker で動かしたい | [Dockerで構築](/ja/install_docker) |

※PHP・Apache・MySQL のそろった環境を、開発用にはじめから作るときは、XAMPP をおすすめします。

### ファイルパーミッション設定
Exment のプロジェクトフォルダのうち、次のフォルダ・ファイルには、Web サーバーを動かすユーザー（apache・www-data など）の書き込み権限が必要です。

| 種類 | ファイル・フォルダ名 | 必要となる機能 |
| ---- | ---- | ---- |
| フォルダ | storage | 全機能 |
| フォルダ | bootstrap/cache | 全機能 |
| ファイル | .env | かんたんインストール、リストア |
| フォルダ | config | かんたんインストール、リストア |
| フォルダ | app | かんたんインストール |
| フォルダ | public | かんたんインストール |
| フォルダ | resources | かんたんインストール |

- かんたんインストールのための権限は、インストールのときだけ必要です。権限をより厳しくしたいときは、かんたんインストールのあとに、フォルダの書き込み権限を外してください。
- `.env` と設定のキャッシュ（`bootstrap/cache/config.php`）には、データベースのパスワードなどの秘密が入ります。サーバーのほかの利用者から読めないように、640 などにしてください（[セキュリティチェック](/ja/security_check)で確かめられます）。

#### 初期フォルダ自動生成
はじめに必要なフォルダの構成と権限は、次のコマンドで自動で作ることもできます。

- `--user=`：ユーザー名。書かないときは、実行したあとに入力を求められます
- `--group=`：グループ名。書かないときは、実行したあとに入力を求められます
- `--easy=`：かんたんインストールで Exment を入れるときは 1。既定は 0
- `--easy_clear=`：かんたんインストールのあとに、フォルダの権限を本来のものに戻したいときは 1。既定は 0

```
php artisan exment:setup-dir {--user=} {--group=} {--easy=0} {--easy_clear=0}

# 手動インストールの場合
php artisan exment:setup-dir
# かんたんインストールの場合
php artisan exment:setup-dir --easy=1
# かんたんインストール完了後、フォルダ権限を本来のものに戻す場合
php artisan exment:setup-dir --easy_clear=1
```

## composer導入
Exment を使うには、Web サーバーに composer を入れる必要があります。composer は、Exment に必要なパッケージのインストールと、Exment のアップデートに使います。  
入れ方は、次のページをご覧ください。

- [公式サイト](https://getcomposer.org/download/)
- [Windows版 解説サイト](https://weblabo.oscasierra.net/php-composer-windows-install/)
- [Linux版 解説サイト](https://weblabo.oscasierra.net/php-composer-centos-install/)
- [Mac版 解説サイト](https://weblabo.oscasierra.net/php-composer-macos-homebrew-install/)

※レンタルサーバーで[かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)を使うときは、composer は要りません。

## データベース
Exment のデータベースには、次のどれかが必要です。

- MySQL 8.0以上
- MariaDB 10.11以上
- SQL Server 13.0.0以上（画面からの自動のバックアップ・リストアには対応していません。[SQL Server のバックアップ・リストア](/ja/backup_sqlserver)の手順で行います）

MySQL・MariaDB では、サーバーで `local_infile` を ON にしてください（my.cnf の `[mysqld]` に `local_infile=1`、または `SET GLOBAL local_infile=1;`）。リストアは、カスタムテーブルのデータを `LOAD DATA LOCAL INFILE` で入れます。MySQL 8 では初期値が OFF で、そのままだとリストアはデータベースを変える前に止まります。クライアント側（PDO のオプション `PDO::MYSQL_ATTR_LOCAL_INFILE`）は Exment が自分で ON にします。[MySQL](/ja/install_mysql)・[バックアップ](/ja/backup)もご覧ください。

### データベース環境構築
データベースサーバーをまだ用意していないときは、先に用意してください（すでにあるときは、いりません）。手順は、次のページをご覧ください。

- [MySQL](/ja/install_mysql)
- [SQL Server](/ja/install_sqlserver)

### データベース作成
お使いのデータベースで、Exment 用の**空の**データベースと、そのデータベースを使えるユーザーを作ってください。  
ここで決めた「ホスト名・ポート・データベース名・ユーザー名・パスワード」を、インストールの画面の「データベース設定」に入れます。

例（MySQL・MariaDB）：

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(パスワード)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'localhost';
~~~

## アプリのインストール
環境の用意ができたら、次のどちらかの手順で、Exment のアプリをインストールしてください。

| 方法 | 内容 | 手順 |
| --- | --- | --- |
| **かんたんインストール** | Web の画面に出る案内にそって、インストールします | [かんたんインストール](/ja/quickstart_easy) |
| **手動インストール** | コマンドを使って、手作業でインストールします | [手動インストール](/ja/quickstart_manual) |

## 動作環境
### サーバー
- PHP 8.2 以上（`^8.2.0`）。Exment 7.0.0 から、Laravel 12 の要件に合わせて PHP 8.2 以上が必要です。
    - <span class="red bold">PHP 8.2 のセキュリティサポートは 2026 年 12 月 31 日に終了します。</span>PHP 8.3 以上（8.4 を推奨）への更新をお願いします。Exment 7.3.x は、PHP 8.3・8.4 で動作を確認しています。PHP 8.5 には、Exment 7.4 から対応する予定です（7.3.x は PHP 8.5 ではインストールできません）。
    - PHP を更新したあとは、Exment のフォルダーで `composer install` を実行し、画面が表示されることを確認してください。
    - **Exment 7.4 からは PHP 8.3 以上が必要です**（Laravel 13 の要件）。PHP 8.2 のままでは 7.4 に上げられないので、先に PHP を 8.3 以上にしてください。
- Laravel 12.X（Exment 7.0.0 から、Laravel の版が 12.X になりました）
- ※Exment v6.x の場合は、PHP 8.2、Laravel 10.X です。
- データベース：以下のいずれか
    - MySQL 8.0以上
    - MariaDB 10.11以上
    - SQL Server 13.0.0以上
- PHP の gd 拡張（FreeType 付き。`imagettftext` が使えること）：二次元バーコードのラベルの PDF に使います。ないと、ラベルの PDF を作るときにエラーになります。確かめ方と入れ方は[二次元バーコード設定](/ja/2d_barcode)をご覧ください。
- PHP の dom・xmlreader・xmlwriter・simplexml・iconv・curl・mbstring 拡張：[ファイル共有を WebDAV で開く](/ja/file_server_webdav)（v7.3.2 以降）で使います。どれも、Excel の読み書きや PDF のために、前から Exment に必要な拡張です（新しく入れるものはありません）。

### 動作確認ブラウザ
- Google Chrome
- Microsoft Edge

### 推奨設定
| 項目 | 推奨値 | php.ini の名前 |
| --- | --- | --- |
| PHPメモリ最大許容値 | 512MB 以上 | `memory_limit` |
| 1 度に POST できる上限数 | 10000 以上 | `max_input_vars` |
| ファイルアップロード最大値 | 10MB（5MB 以上） | `upload_max_filesize`・`post_max_size` |
| 1 回の保存で送れるファイルの数 | 100（PHP の初期値は 20） | `max_file_uploads` |
| タイムアウト時間 | 180秒 | `max_execution_time` |

変え方は、[PHP設定値変更](/ja/additional_php_ini)をご覧ください。

## システム要件確認
サーバーが Exment の要件を満たしているか、設定値が足りているかを、画面またはコマンドで確かめられます。

![インストール画面_設定](img/quickstart/setting_windows4.png)

### 確認方法
次のどれかで確かめられます。

- [かんたんインストール](/ja/quickstart_easy)のインストール画面の「システム要件の確認」
- インストールのあとは、「設定：システム」→「[チューニング](/ja/tuning)」の画面（システム管理者だけ）
- コマンド（下の「[コマンドから実行](/ja/server?id=コマンドから実行)」）

### 確認項目詳細

#### PHP のバージョン
インストールしたパッケージが必要とする PHP のバージョンです。Web と、コマンド（cron・`php artisan`）で、同じバージョンの PHP を使ってください。レンタルサーバーでは、コマンドの `php` が古いバージョンのことがあります。

#### メモリ使用量上限
PHP を動かすために使えるメモリの上限です（推奨：512MB 以上）。  
変え方は、[PHP設定値変更](/ja/additional_php_ini)をご覧ください。

#### １度にPOSTできる上限数
PHP が 1 度に受け取れる、POST パラメータの数の上限です（推奨：10000 以上）。一部の画面では、保存のときにたくさんの項目を送るので、この上限を変えることをおすすめします。  
変え方は、[PHP設定値変更](/ja/additional_php_ini)をご覧ください。

#### ファイルアップロードサイズ上限
アップロードできるファイルの大きさの上限です（推奨：5MB 以上）。必要な大きさは、管理したいファイルによって変わります。  
変え方は、[PHP設定値変更](/ja/additional_php_ini)をご覧ください。

#### タイムアウト時間
処理を待って、時間切れにするまでの秒数です。短いと、バックアップ・インポートなどの時間のかかる処理が、この時間をこえることがあります。  
変え方は、[PHP設定値変更](/ja/additional_php_ini)をご覧ください。

#### ファイルパーミッション
Exment を動かすために必要な、ファイルの権限があるかを確かめます。  
くわしくは、上の[ファイルパーミッション設定](/ja/server?id=ファイルパーミッション設定)をご覧ください。

#### Composerインストール
Exment のアップデートに使う Composer が、Web サーバーに入っているかを確かめます。  
※composer が入っているのに、警告が出ることがあります。Web サーバーを動かすユーザーから composer のパスが通っていない、権限が足りない、などが理由です。  
composer が正しく入っていて、実際にアップデートをするユーザーが実行できるときは、この警告は無視してください。  
※composer のパスを通すには、[トラブルシューティング](/ja/troubleshooting?id=composerのパスを通すには)の「composerのパスを通すには」をお試しください。

#### バックアップ・リストア
バックアップ・リストアを行うためのサーバーの設定ができているかを確かめます。  
※エラーになるときは、[トラブルシューティング](/ja/troubleshooting)の「バックアップ・リストアに失敗する」をご覧ください。  
※SQL Server をお使いのときは、いつも警告になります。手作業でのバックアップ・リストアが必要です。手順は[SQL Server のバックアップ・リストア](/ja/backup_sqlserver)をご覧ください。

### 結果表示
#### 正常
緑色のチェックが出ます。

![インストール画面_設定](img/quickstart/setting_require1.png)

行を押すと、くわしい内容が出ます。

![インストール画面_設定](img/quickstart/setting_require2.png)

#### 警告
黄色の警告マークが出ます。設定をおすすめする項目か、使うときに気をつける点がある項目です。警告があっても、インストールは進められます。

![インストール画面_設定](img/quickstart/setting_require3.png)

#### エラー
赤色のバツマークが出ます。設定を変える必要があります。エラーがあると、インストールの次の画面に進めません。

![インストール画面_設定](img/quickstart/setting_require4.png)

### コマンドから実行
次のコマンドでも、システム要件を確かめられます。速さのための設定（[チューニング](/ja/tuning)）の結果も、「== チューニング（任意） ==」として続けて出ます。

```
php artisan exment:checkrequire
```

## よくある問題
| こまったこと | 見るところ |
| --- | --- |
| 画面に `.env` の中身や、ファイルの一覧が出てしまう | Web サーバーの公開フォルダー（ドキュメントルート）を、Exment の `public` にしてください |
| 書き込めないというエラーが出る | 上の[ファイルパーミッション設定](/ja/server?id=ファイルパーミッション設定)。`exment:setup-dir` で直せます |
| コマンドの PHP と画面の PHP の版がちがう | [PHP のバージョン](/ja/server?id=php-のバージョン)。レンタルサーバーでは、PHP の場所を全部書いて動かします |
| データベースにつながらない | ホスト名・ポート・ユーザーの権限。MariaDB を使うときは、データベースの種類に「MariaDB」を選びます |

## 次のページ
- [かんたんインストール](/ja/quickstart_easy)
- [手動インストール](/ja/quickstart_manual)
- [←インストール-概要へ戻る](/ja/quickstart)
