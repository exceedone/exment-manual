# インストール手順(手動インストール)
コマンドを順に実行して、Exment を手動でインストールする手順です。  
※迷ったときは、zip から入れる[かんたんインストール](/ja/quickstart_easy)をおすすめします。composer を使わずに入れられます。  
※このページは、Exment v7.0.0以降のインストール手順です。Exment v6.x以前(Laravel10.X、管理画面ライブラリはlaravel-admin)では、Laravelのバージョンやインストールするパッケージなどが異なります。v6.xとv7.0.0の違いについては、[更新手順 v7.0.0](/ja/update/v7_0_0)をご確認ください。  

## インストールの流れ
1. **サーバーを準備する**（Web サーバーとデータベース）
2. **Laravel のプロジェクトを作成する**
3. **`.env` を編集する**（データベース、言語、タイムゾーンなど）
4. **Exment をインストールする**
5. **コマンドを実行する**
6. **初期設定をする**

<span class="red bold">3 の `.env` の変更は、必ず 4 の前に行ってください。</span>

<figure class="dg" data-dg="manual_order" role="group" aria-label="手動インストールの順番">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>サーバーを準備する</b><small>Web サーバーとデータベース</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Laravel のプロジェクトを作成する</b><small>composer のコマンドで</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>.env を編集する</b><small>データベース・言語・タイムゾーン</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Exment を<wbr>インストール</b><small>composer require</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>コマンドを実行する</b><small>php artisan exment:install など</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">6</i><i class="dg-i i-check"></i><div class="dg-t"><b>初期設定をする</b><small>ブラウザーで</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>3 のあとに、4 を行う</b><span class="dg-chips"><span>よい</span></span><small>.env のデータベースの設定を、使用するものに変えてから、Exment をインストールする</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>4 を、3 より先に行う</b><span class="dg-chips"><span>よくない</span></span><small>データベースの設定が、初期値の sqlite のままなので、エラーが表示される</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">まちがえやすいのは、<wbr>3 と 4 の順番です。<wbr>.env の編集は、<wbr>必ず Exment のインストールの前に行います</figcaption>
</figure>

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
※Exmentは現在、Laravelのバージョン12.Xのみの対応です。それ以外のバージョンではインストールしないでください。  

~~~
composer create-project "laravel/laravel=12.*" (プロジェクト名)
cd (プロジェクト名)
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` は、Composer 2.9 以上で要ります。Composer 2.9 以上は、依存パッケージのセキュリティの確かめ（`PKSA-2q83-1815-s24b`）で、Exment が使う古い PDF のライブラリー（tecnickcom/tcpdf 6）を入れず、あとの `composer require exceedone/exment` がエラーで止まります。これは PDF にインターネット上のファイルを読みこむ機能の問題で、Exment はこの機能を使いません。このコマンドは、この 1 件だけを確かめから外します。Exment が新しい PDF のライブラリーに移ったら要らなくなります。


### .env変更

".env" を開き、以下の内容を追加・変更します。

- <span class="red bold">.envの変更は、次の「Exmentインストール」の前に行ってください。</span>Laravel12 の初期設定では、データベースが「sqlite」になっています。変更の前に Exment をインストールすると、エラーが表示されます。
- <span class="red bold">特に、以下の値をご確認ください。</span>

| 項目 | 説明 |
|---|---|
| DB_CONNECTION | お使いのデータベース（MySQL・MariaDB・SQL Server）によって、値が異なります |
| テーブル名の接頭辞（DB_PREFIX） | 使えません。空のままにしてください（`config/database.php` の `prefix` も同じです） |
| APP_TIMEZONE、APP_LOCALE | 言語とタイムゾーンです。インストール前に設定してください |
| APP_ENV、APP_DEBUG | 実際に使うサイト（本番）では、`APP_ENV=production`・`APP_DEBUG=false` にします。`APP_DEBUG=true` のままだと、エラーのときに、エラーの詳しい内容が画面に表示されます |
| SESSION_DRIVER、CACHE_STORE、QUEUE_CONNECTION | セッション・キャッシュ・キューの設定です。以下の値に変更してください（理由は、表の下をご覧ください） |

- Laravel12 では、セッション・キャッシュ・キューの初期値が「database」になっています。このままでは、インストール前に画面を開いたときにエラーが発生します。また、メール送信などの通知がキューに溜まったまま実行されません。
- v6.x以前(Laravel10)と同じ動作にするため、以下の値に変更してください。キューを使う場合は、[通知処理の遅延実行](/ja/additional_queue)をご参照ください。
- 次の例は、MySQL の場合です。`APP_URL` と `DB_` で始まる値を、お使いの環境に合わせて書きかえてください。`.env` に同じ名前の行があるときは、その行を書きかえます（行のはじめに `#` があるときは、`#` を取ります）。

~~~
# 以下、必須設定項目 --------------------
#基本設定
APP_URL=http://XXXX.com #そのサイトにアクセスするURL。"admin"は不要

# 本番のサイトの設定。エラーの詳しい内容を画面に出しません
APP_ENV=production
APP_DEBUG=false

# データベースの設定値変更
# DB_CONNECTION は、1 行だけ書きます。
# MySQLの場合は mysql、MariaDBの場合は mariadb、SQL Serverの場合は sqlsrv
DB_CONNECTION=mysql

DB_HOST=127.0.0.1 #データベースのホスト名
DB_PORT=3306 #データベースのポート番号（SQL Serverの既定値は1433）
DB_DATABASE=homestead #データベースのExment用データベース名
DB_USERNAME=homestead #データベースのExment用データベースのユーザー名
DB_PASSWORD=secret #データベースのExment用データベースのパスワード

# 日本語と日本時間の設定。コピー・ペーストで設定する
APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

# セッション・キャッシュ・キューの設定。Laravel12の初期値(database)から変更します
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync


# 以下、任意設定項目 --------------------

# https通信の場合は、次の行のはじめの「# 」を取ります
# ADMIN_HTTPS=true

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
composer require exceedone/exment=^7.0 -W

# Exmentのバージョンを指定したい場合、代わりに以下を実行。例：v7.0.0
composer require exceedone/exment=7.0.0 -W
~~~


### コマンド実行
- 次のコマンドを実行します。

~~~
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
php artisan exment:install
~~~

## 設定完了
インストールが完了したら、続けて[初期設定](/ja/first_setting)を行ってください。  


## その他の追加設定
ここまでの作業で、Exment を使い始められます。ただし、一部の機能を使用するには、追加の設定が必要な場合があります。  
次のリンクをご確認ください。  
- [追加設定](/ja/quickstart_more)



[←インストール-概要へ戻る](/ja/quickstart)
