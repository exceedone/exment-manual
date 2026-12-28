# インストール手順(手動インストール)
コマンドを順に実行して、Exment を手動でインストールする手順です。  
※このページは、Exment v7.0.0以降のインストール手順です。Exment v6.x以前(Laravel10.X、管理画面ライブラリはlaravel-admin)では、Laravelのバージョンやインストールするパッケージなどが異なります。v6.xとv7.0.0の違いについては、[更新手順 v7.0.0](/ja/update/v7_0_0)をご確認ください。  

## インストールの流れ
1. **サーバーを準備する**（Web サーバーとデータベース）
2. **Laravel のプロジェクトを作成する**
3. **`.env` を編集する**（データベース、言語、タイムゾーンなど）
4. **Exment をインストールする**
5. **コマンドを実行する**
6. **初期設定をする**

<span class="red bold">3 の `.env` の変更は、必ず 4 の前に行ってください。</span>

## 注意点
- インストールでエラーが出た場合は、[トラブルシューティング](/ja/troubleshooting)をご参照ください。
- ※現在、大変申し訳ございませんが、インストール手順やサーバー構築についての個別のお問い合わせは承っておりません。個別対応をご希望の場合は、有償サポートをご利用ください。　　

## サーバー構築
サーバーをまだ構築していない場合は、Web サーバーとデータベースサーバーを準備してください。  
構築手順は、[こちら](/ja/server)をご確認ください。


## Exmentアプリ設定
サーバーの準備ができたら、Exment アプリケーションの設定を行います。

### Laravelインストール(プロジェクト作成)
- コマンドラインで、次のコマンドを実行します。  
※作成したプロジェクトのフォルダーを、このマニュアルでは「ルートディレクトリ」と呼びます。  
※Exmentは現在、Laravelのバージョン13.Xのみの対応です。それ以外のバージョンではインストールしないでください。  

~~~
composer create-project "laravel/laravel=13.*" (プロジェクト名)
cd (プロジェクト名)
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` は、Composer 2.9 以上で要ります。Composer 2.9 以上は、依存パッケージのセキュリティの確かめ（`PKSA-2q83-1815-s24b`）で、Exment が使う古い PDF のライブラリー（tecnickcom/tcpdf 6）を入れず、あとの `composer require exceedone/exment` がエラーで止まります。これは PDF にインターネット上のファイルを読みこむ機能の問題で、Exment はこの機能を使いません。このコマンドは、この 1 件だけを確かめから外します。Exment が新しい PDF のライブラリーに移ったら要らなくなります。


### .env変更

".env" を開き、以下の内容を追加・変更します。

- <span class="red bold">.envの変更は、次の「Exmentインストール」の前に行ってください。</span>Laravel13 の初期設定では、データベースが「sqlite」になっています。変更の前に Exment をインストールすると、エラーが表示されます。
- <span class="red bold">特に、以下の値をご確認ください。</span>

| 項目 | 説明 |
|---|---|
| DB_CONNECTION | お使いのデータベース（MySQL・MariaDB・SQL Server）によって、値が異なります |
| テーブル名の接頭辞（DB_PREFIX） | 使えません。空のままにしてください（`config/database.php` の `prefix` も同じです） |
| APP_TIMEZONE、APP_LOCALE | 言語とタイムゾーンです。インストール前に設定してください |
| SESSION_DRIVER、CACHE_STORE、QUEUE_CONNECTION | セッション・キャッシュ・キューの設定です。以下の値に変更してください（理由は、表の下をご覧ください） |

- Laravel13 では、セッション・キャッシュ・キューの初期値が「database」になっています。このままでは、インストール前に画面を開いたときにエラーが発生します。また、メール送信などの通知がキューに溜まったまま実行されません。
- <span class="red bold">SESSION_DRIVER は、ブラウザーで画面（インストール画面も）を開く前に変えてください。</span>「database」のままでは、セッションのテーブルがまだないので、どの画面も「500 エラー」になります。先に開いてしまった場合は、`.env` を変えてから `php artisan config:clear` を実行し、開き直してください。かんたんインストールの zip は、はじめからこの値になっているので、変える必要はありません。
- <span class="red bold">データベースの設定（DB_CONNECTION・DB_HOST・DB_PORT・DB_DATABASE・DB_USERNAME・DB_PASSWORD）も、インストール画面を開く前に書いてください。</span>Laravel13 の `.env` は `DB_CONNECTION=sqlite` で、`DB_HOST` などの行は `#` でコメントになっています。`DB_CONNECTION` を `mysql`・`mariadb`・`sqlsrv` のどれかに変え、ほかの行は `#` を消して値を書きます。sqlite のままでは、どの画面も「500 エラー」になります。
- **自己署名の証明書の SQL Server**：`.env` に `DB_TRUST_SERVER_CERTIFICATE=true` を書き、`config/database.php` の `sqlsrv` にある `// 'trust_server_certificate' => env('DB_TRUST_SERVER_CERTIFICATE', 'false'),` の行の `//` を消してください。Laravel13 では、この行ははじめコメントになっていて、コメントのままでは「certificate verify failed」でつながりません。[SQL Server のインストール](/ja/install_sqlserver)もご覧ください。
- v6.x以前(Laravel10)と同じ動作にするため、以下の値に変更してください。キューを使う場合は、[通知処理の遅延実行](/ja/additional_queue)をご参照ください。

~~~
# 以下、必須設定項目 --------------------
#基本設定
APP_URL=http://XXXX.com #そのサイトにアクセスするURL。"admin"は不要

# データベースの設定値変更
# MySQLの場合、以下の設定値（既定値です）
DB_CONNECTION=mysql
# MariaDBの場合、以下の設定値に修正します
DB_CONNECTION=mariadb
# SQL Serverの場合、以下の設定値に修正します
DB_CONNECTION=sqlsrv

DB_HOST=127.0.0.1 #データベースのホスト名
DB_PORT=3306 #データベースのポート番号
DB_DATABASE=homestead #データベースのExment用データベース名
DB_USERNAME=homestead #データベースのExment用データベースのユーザー名
DB_PASSWORD=secret #データベースのExment用データベースのパスワード

# 日本語と日本時間の設定。コピー・ペーストで設定する
APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

# セッション・キャッシュ・キューの設定。Laravel13の初期値(database)から変更します
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync


# 以下、任意設定項目 --------------------

# https通信の場合に追加
ADMIN_HTTPS=true

# パスワードのハッシュ化(bcrypt)の計算コスト(ラウンド数)。任意設定で、既定値は12です。
# OWASPは10以上を推奨しています。既定値を変更したい場合のみ設定してください。
# 別のコストでハッシュ化されたパスワードは、ユーザーが次にログインしたときに自動で再ハッシュされます。
# https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
BCRYPT_ROUNDS=12
~~~


### Exmentインストール
- ルートディレクトリで、次のコマンドを実行します。  
※管理画面ライブラリ「exceedone/exment-admin-core」は、Exment の依存ライブラリとして、自動でインストールされます。別にインストールする必要はありません。

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^8.0 -W

# Exmentのバージョンを指定したい場合、代わりに以下を実行。例：v8.0.0
composer require exceedone/exment=8.0.0 -W
~~~


### コマンド実行
- 次のコマンドを実行します。

~~~
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
php artisan exment:install
~~~

- `php artisan exment:install` の代わりに、ブラウザーでインストールすることもできます。`http://(サイトの URL)/admin/install` を開いてください。インストールが終わるまで、サイトのトップ（`/`）は Laravel の「Welcome」の画面のままです。

## 設定完了
インストールが完了したら、続けて[初期設定](/ja/first_setting)を行ってください。  


## その他の追加設定
ここまでの作業で、Exment を使い始められます。ただし、一部の機能を使用するには、追加の設定が必要な場合があります。  
次のリンクをご確認ください。  
- [追加設定](/ja/quickstart_more)



[←インストール-概要へ戻る](/ja/quickstart)
