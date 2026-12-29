# (上級者向け、ベータ版)Azure Web Appsによる環境構築
Azure App Service（Web Apps）の Linux と、Azure Database for MySQL に Exment をインストールする手順です。

> **この手順は、実際の Azure で最後まで試しました。**
> - 試した日と大きさ：2026 年 12 月 30 日、Exment 7.3.23、App Service（Linux、PHP 8.3）の Basic B1、Azure Database for MySQL フレキシブル サーバー 8.4 の B1ms
> - 動いたこと：インストール、画面の表示、タスクスケジュール、バックアップとリストア、アップデート
> - 試していないこと：B1 より大きい料金プラン、Web アプリを複数台にする形、Azure Blob Storage、Redis、仮想ネットワーク（VNet）
>
> Basic B1 では、コマンドの起動に時間がかかります（手順 7）。本番環境では、仮想マシン（Linux）に[Linuxによる環境構築](/ja/install_linux)の手順で入れる方法か、[Docker](/ja/install_docker)を使う方法もご検討ください。

全体の流れは次のとおりです。

1. MySQL を作る
2. Web アプリを作る
3. ドキュメントルートを public にする
4. PHP の設定をする
5. Exment を置く
6. インストールする
7. タスクスケジュール（WebJobs）を設定する
8. ファイル・セッションの置き場所を決める（スケールアウトするとき）

<figure class="dg" data-dg="azure_shape" role="group" aria-label="Azure に入れたときの、でき上がりの形">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>使う人の PC・スマホ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Azure</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>App Service（Web アプリ）</div>
<div class="dg-node c-blue h main"><i class="dg-i i-window"></i><div class="dg-t"><b>Exment</b><small>nginx と PHP で動く</small></div></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-file"></i><div class="dg-t"><b>/home フォルダー</b><small>Exment と添付ファイル</small><small>再起動しても残る</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-clock"></i><div class="dg-t"><b>タスクスケジュール</b><small>WebJobs で、1 分ごとに呼び出す設定にする</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-i i-data"></i><div class="dg-t"><b>データベース</b><small>Azure Database for MySQL</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Web アプリの中で Exment が動き、<wbr>データは Azure の MySQL に入ります。<wbr><span style="white-space:nowrap">/home の外に</span>加えた変更は、<wbr>再起動で消えます</figcaption>
</figure>

## 構成
このページでは、次の構成で作ります。

- Azure App Service（Linux）
    - ランタイム : PHP 8.3（Exment 7.3 の[動作環境](/ja/server?id=動作環境)は PHP 8.2 以上、8.3 がおすすめです）
    - Web サーバー : nginx（App Service の PHP の環境に入っています）
    - 料金プラン : Basic 以上（「常時接続（Always On）」を使うため）
- Azure Database for MySQL - フレキシブル サーバー
    - MySQL 8.4（8.0 も使えますが、Azure の標準サポートは 2027-01-31 までです）
- 必要なときだけ
    - Azure Blob Storage（添付ファイルなどの置き場所）
    - Azure Managed Redis（セッション・キャッシュの置き場所。Web アプリを複数台にするとき）

App Service では、`/home` の下だけが残るフォルダーです（再起動しても消えず、複数台で共有されます）。Exment は `/home/site/wwwroot` に置きます。それ以外の場所に加えた変更は、再起動で消えます。

## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できないことがあります。ご了承ください。
- このページでは、Exment を Azure App Service で動かすための手順だけを書いています。Azure の操作・SSH・データベースなど、一般的な IT の知識については書いていません。ご了承ください。
- コマンドの `<resource-group-name>`・`<app-name>` は、お使いのリソースグループ名・Web アプリ名に置きかえてください。`az` のコマンドは、[Azure Cloud Shell](https://shell.azure.com) などで実行します。
- インストール中にエラーが出たときは、[トラブルシューティング](/ja/troubleshooting)と、このページの「[困ったとき](/ja/install_azure_web_apps?id=困ったとき)」をご覧ください。
- この手順は、Microsoft の[チュートリアル: MySQL と Redis を使った PHP アプリ](https://learn.microsoft.com/ja-jp/azure/app-service/tutorial-php-mysql-app)と[PHP アプリの構成](https://learn.microsoft.com/ja-jp/azure/app-service/configure-language-php?pivots=platform-linux)をもとに作っています。

## 手順

### 1. MySQL を作る
Azure ポータルで「Azure Database for MySQL フレキシブル サーバー」を作ります。

- バージョン : 8.4
- コンピューティングとストレージ : 任意（小さく始めるときは、バースト可能の B1ms など）
- 管理者のユーザー名・パスワード : 各自で設定
- ネットワーク : 次のどちらか
    - **パブリック アクセス**：「Azure 内の任意の Azure サービスにこのサーバーへのパブリック アクセスを許可する」をオンにします。※この設定は、ほかのお客様のサブスクリプションを含む、Azure からのすべての接続を許可します。推測されにくいパスワードを必ず設定してください。接続元をさらに絞るときは、この設定をオフにし、Web アプリを作ったあとで、Web アプリの送信 IP アドレスだけをファイアウォールの規則に追加します。
    - **プライベート アクセス（VNet 統合）**：MySQL を仮想ネットワークの中に置きます。Web アプリにも、同じ仮想ネットワークへの「VNet 統合」が必要です。

※Web アプリを作る画面の「データベース」タブで「MySQL - フレキシブル サーバー」を選ぶと、Web アプリ・仮想ネットワーク・MySQL（プライベート）をまとめて作ることもできます（Microsoft のチュートリアルの方法です）。

Azure Database for MySQL は、初期値で暗号化した接続（TLS 1.2）だけを受け付けます（`require_secure_transport = ON`）。このままの設定で使います。

#### Exment 用のデータベースとユーザー
MySQL に接続して、Exment 用の**空の**データベースと、そのデータベースを使えるユーザーを作ります。手元のパソコンから接続するときは、ファイアウォールの規則に手元の IP アドレスを足してから、次のように接続します（証明書のファイルは [DigiCert Global Root G2](https://cacerts.digicert.com/DigiCertGlobalRootG2.crt.pem) です）。

~~~
mysql -h (サーバー名).mysql.database.azure.com -u (管理者のユーザー名) -p --ssl-mode=REQUIRED --ssl-ca=DigiCertGlobalRootG2.crt.pem
~~~

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'%' IDENTIFIED BY '(パスワード)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'%';
~~~

※Web アプリと同じ仮想ネットワークの中にしか MySQL がないときは、手順 6 の SSH から接続してもかまいません。

### 2. Web アプリを作る
Azure ポータルで「App Service」→「作成」→「Web アプリ」を選び、次の設定で作ります。

- 公開 : コード
- ランタイム スタック : PHP 8.3
- オペレーティング システム : Linux
- 地域 : 任意（MySQL と同じ地域にします）
- 料金プラン : Basic 以上  
※Basic B1 で試したところ、画面は多くの場合 2〜3 秒、ときどき 4〜8 秒で開き、`php artisan` のコマンドは起動だけで約 30 秒かかりました。時間は、そのときの混み具合で変わります。B1 より大きい料金プランでの速さは確認していません。  
※新しいサブスクリプションでは、選べる料金プランが限られることがあります（「[困ったとき](/ja/install_azure_web_apps?id=困ったとき)」）。

作ったあと、Web アプリの「設定」→「構成」→「全般設定」で、次のように設定します。

- 常時接続（Always on） : オン  
※オフ（初期値）のままだと、20 分アクセスがないとアプリが止まり、手順 7 のタスクスケジュールが動きません。常時接続は Basic 以上の料金プランで使えます。
- HTTPS のみ : オン

Azure CLI で設定するときは、次のコマンドです。

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --always-on true
~~~

### 3. ドキュメントルートを public にする
Exment（Laravel）は、`public` フォルダーを Web の入り口にします。App Service の PHP の環境は nginx で動いていて、初期の設定では `/home/site/wwwroot` が入り口になっています。  
nginx の設定ファイル（`/etc/nginx/sites-available/default`）を直接書きかえても、再起動で元に戻ります。そこで、設定ファイルを Exment のフォルダーに置いておき、起動するたびにコピーするようにします。

**(1) Exment のルートフォルダーに、`default` という名前のファイルを作ります。**  
次の内容は、Microsoft のサンプル（[laravel-tasks の default](https://github.com/Azure-Samples/laravel-tasks/blob/main/default)）に、アップロードできるファイルの大きさ（`client_max_body_size`）を足したものです。nginx は、初期値では 1MB より大きいファイルを受け付けません。Exment の推奨値（10MB）までのファイルをアップロードするには、ファイルより少し大きくします（送るデータには、ほかの入力の値も入るため）。試したところ、`10M` ではちょうど 10MB（10,485,760 バイト）のファイルが「413」で断られ、`20M` では受け付けられました。手順 4 の `post_max_size` も同じ値にしてください。

~~~
server {
    listen 8080;
    listen [::]:8080;
    root /home/site/wwwroot/public;
    index  index.php index.html index.htm;
    server_name  example.com www.example.com;
    port_in_redirect off;
    client_max_body_size 20M;

    location / {
        index  index.php index.html index.htm hostingstart.html;
        try_files $uri $uri/ /index.php?$args;
    }

    location = /50x.html {
        root   /html/;
    }

    # Disable .git directory
    location ~ /\.git {
        deny all;
        access_log off;
        log_not_found off;
    }

    location ~ [^/]\.php(/|$) {
        fastcgi_split_path_info ^(.+?\.php)(|/.*)$;
        fastcgi_pass 127.0.0.1:9000;
        include fastcgi_params;
        fastcgi_param HTTP_PROXY "";
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_param QUERY_STRING $query_string;
        fastcgi_intercept_errors on;
        fastcgi_connect_timeout         300;
        fastcgi_send_timeout           3600;
        fastcgi_read_timeout           3600;
        fastcgi_buffer_size 128k;
        fastcgi_buffers 4 256k;
        fastcgi_busy_buffers_size 256k;
        fastcgi_temp_file_write_size 256k;
    }
}
~~~

※このファイルは、改行コードを LF にして保存してください（Windows の CRLF のままだと、うまく動かないことがあります）。

**(2) スタートアップ コマンドを設定します。**  
Web アプリの「設定」→「構成」→「スタック設定」の「スタートアップ コマンド」に、次のコマンドを入れて保存します。

~~~
cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload
~~~

Azure CLI で設定するときは、次のコマンドです。

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --startup-file "cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload"
~~~

`default` のファイルは、手順 5 で Exment と一緒に置きます。

### 4. PHP の設定をする

#### 拡張機能
App Service の PHP 8.3 の環境には、Exment に必要な拡張機能（gd（FreeType 付き）・mbstring・intl・zip・bcmath・pdo_mysql・sodium・opcache など）が、はじめから入っています。  
入っている拡張機能は、手順 6 の SSH で `php -m` を実行して確かめられます。

#### php.ini の設定値
Exment の[推奨設定](/ja/server?id=推奨設定)に合わせて、php.ini の値を変えます。`/home/site/ini` に .ini のファイルを置き、そのフォルダーを読むように設定します。

**(1) アプリ設定 `PHP_INI_SCAN_DIR` を追加します。**  
次のコマンドを実行します（ポータルの「設定」→「環境変数」→「アプリ設定」で追加してもかまいません）。

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings PHP_INI_SCAN_DIR="/usr/local/etc/php/conf.d:/home/site/ini"
~~~

※`/usr/local/etc/php/conf.d` は、もともとの設定のフォルダーです。消さずに、`:` で区切って `/home/site/ini` を足します。もともとのフォルダーを消すと、nginx が 404 を返すようになります。

**(2) SSH で .ini のファイルを作ります。**  
Web アプリの「開発ツール」→「SSH」→「移動」で SSH を開き、次のコマンドを実行します。`echo` でファイルに書きこみます。

~~~
cd /home/site
mkdir ini
echo "memory_limit = 512M" >> ini/exment.ini
echo "max_input_vars = 10000" >> ini/exment.ini
echo "upload_max_filesize = 10M" >> ini/exment.ini
echo "post_max_size = 20M" >> ini/exment.ini
echo "max_file_uploads = 100" >> ini/exment.ini
echo "max_execution_time = 180" >> ini/exment.ini
~~~

**(3) Web アプリを再起動します**（「概要」の「再起動」）。

### 5. Exment を置く
App Service に Exment のファイルを置きます。ここでは、手元のパソコンで Exment のフォルダーを作り、zip にしてデプロイする方法を説明します。

#### (1) 手元で Exment のフォルダーを作る
手元のパソコンに PHP 8.3 と composer を入れ、[手動インストール](/ja/quickstart_manual)の手順で、Exment のフォルダーを作ります。  
※App Service と同じ PHP のバージョン（8.3）で作ってください。

~~~
composer create-project "laravel/laravel=12.*" exment
cd exment
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` は、Composer 2.9 以上で必要です。Composer 2.9 以上は、依存パッケージのセキュリティチェック（`PKSA-2q83-1815-s24b`）で、Exment が使う古い PDF のライブラリー（tecnickcom/tcpdf 6）を入れず、あとの `composer require exceedone/exment` がエラーで止まります。これは PDF にインターネット上のファイルを読みこむ機能の問題で、Exment はこの機能を使いません。このコマンドは、この 1 件だけをチェックの対象から外します。Exment が新しい PDF のライブラリーに移行したあとは、不要になります。

続けて、`.env` を開いて次の値を変えます。それ以外の値（言語・タイムゾーンなど）は、[手動インストール](/ja/quickstart_manual)の「.env変更」と同じです。**`.env` の変更は、次の `composer require` の前に行ってください。**

~~~
APP_URL=https://(Web アプリ名).azurewebsites.net

DB_CONNECTION=mysql
DB_HOST=(サーバー名).mysql.database.azure.com
DB_PORT=3306
DB_DATABASE=exment_database
DB_USERNAME=exment_user
DB_PASSWORD=(パスワード)
# Azure Database for MySQL に、暗号化した接続でつなぐための証明書（App Service に入っています）
MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt

APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# App Service では、HTTPS をロードバランサーで受けて、Web アプリには HTTP で届きます
ADMIN_HTTPS=true
ADMIN_USE_APP_URL=true
ADMIN_TRUST_PROXY_IPS=*
~~~

- `ADMIN_HTTPS` などの意味は、[リバースプロキシを採用している場合の設定](/ja/additional_reverse_proxy)をご覧ください。
- `MYSQL_ATTR_SSL_CA` は、Laravel 12 の `config/database.php` が読む設定です。手元のパソコンにはこのファイルがないことがあるため、手元では Exment のデータベースの処理を動かさないでください。

続けて、Exment を入れます。

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
~~~

※試したところ、PC から Azure の MySQL につながらないとき、PC での `php artisan` のコマンド（`composer require` の最後の `package:discover` など）が、数分止まることがありました。そのときは、コマンドの前に `DB_HOST=127.0.0.1` を付けて動かしてください（例：`DB_HOST=127.0.0.1 php artisan passport:keys`）。そのコマンドのあいだだけ値が変わり、`.env` は変わりません。

最後に、手順 3 の `default` のファイルを、このフォルダー（`artisan` と同じ場所）に置きます。

#### (2) .env の値をアプリ設定にする（任意）
パスワードなどの秘密を zip に入れたくないときは、`.env` の値を、Web アプリの「アプリ設定」に入れることもできます。アプリ設定は環境変数として PHP に渡され、保存するときは暗号化されます。Laravel は、同じ名前の環境変数があるときは、`.env` よりも環境変数を使います。

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings DB_PASSWORD="(パスワード)"
~~~

- アプリ設定を変えると、Web アプリが再起動します。
- **APP_KEY** は、データの暗号化に使う鍵です。`composer create-project` のときに `.env` に入ります。アプリ設定に入れるときは、`.env` の値をそのまま写してください。空のときは、手元で `php artisan key:generate --show` を実行して作った値を入れます。**インストールのあとで APP_KEY を変えると、暗号化したデータが読めなくなります。**
- 手順 7 のタスクスケジュールが、アプリ設定の値を読めるかは、確認していません。はじめは `.env` に書いておくことをおすすめします。

#### (3) zip にしてデプロイする
Exment のフォルダーの**中身**を zip にします（フォルダーそのものは入れません。zip を開いたとき、いちばん上に `artisan` や `public` が見えるようにします）。Windows では、WSL や Git Bash などで次のコマンドを実行します。

~~~
cd exment
zip -r ../exment.zip .
~~~

次のコマンドで、App Service にデプロイします。中身は `/home/site/wwwroot` に展開され、Web アプリが再起動します。

~~~
az webapp deploy --resource-group <resource-group-name> --name <app-name> --src-path ../exment.zip
~~~

- zip のデプロイは、初期値ではビルド（`composer install`）をしません。上の手順では `vendor` も zip に入っているので、このままでかまいません（アプリ設定 `SCM_DO_BUILD_DURING_DEPLOYMENT=true` にすると、デプロイのときに `composer install` が動きます）。
- zip の大きさの上限は 2,048 MB です。
- **設定の変更や再起動の直後は、2〜3 分待ってからデプロイしてください。** 再起動の途中でデプロイすると、502 のエラーで失敗することがあります。
- **「504」や「GatewayTimeout」と出ても、すぐにやり直さないでください。** Basic B1 では、約 4 分でコマンドが時間切れになりましたが、デプロイは続いていて、約 6 分で成功しました。次のコマンドか、ポータルの「デプロイ センター」の「ログ」で、終わったことを確認します。

~~~
az webapp log deployment list --resource-group <resource-group-name> --name <app-name>
~~~

- GitHub Actions など、ほかのデプロイの方法でもかまいません。

※[かんたんインストール](/ja/quickstart_easy)用の zip（`https://exment.net/downloads/ja/exment.zip`）を使うこともできます。展開すると `exment` フォルダーができるので、次の順に進めます。

1. `exment` フォルダーの中に、手順 3 の `default` を置きます。
2. `exment` フォルダーの中の `.env` をエディターで開き、上の「(1) 手元で Exment のフォルダーを作る」と同じ値（`APP_URL`・`DB_…`・`MYSQL_ATTR_SSL_CA`・`ADMIN_…`）に変えます。同じ名前の行があるときは、その行を書きかえます。ない行は、最後に改行を入れてから、新しい行に追加します。
3. `exment` フォルダーの**中身**を zip にして、デプロイします。

`.env` を変えずにデプロイすると、画面の URL が `http` になり、画面のデザインがくずれることがあります。

### 6. インストールする
Web アプリの「開発ツール」→「SSH」→「移動」で SSH を開き、次のコマンドを実行します。

~~~
cd /home/site/wwwroot
php artisan exment:install
~~~

インストールが終わったら、ブラウザーで `https://(Web アプリ名).azurewebsites.net/admin` を開き、[初期設定](/ja/first_setting)を行います。`/admin` で開かないときは、付けずに開いてください。

![インストールのあとに開く「Exment初期設定」の画面](img/install/azure_initialize.webp)

初期設定が終わってログインすると、ダッシュボードが開きます。

![ログインしたあとのダッシュボード](img/install/azure_home.webp)

- かんたんインストール用の zip を使ったときは、上の SSH のコマンドのほかに、ブラウザーで Web アプリの URL（末尾に `/admin` を付けます）を開き、画面の案内（[かんたんインストール](/ja/quickstart_easy)）にそってインストールする方法もあります。
- 初期設定の「保存」は、Basic B1 では 40 秒ほどかかりました。終わるまで、画面を閉じずにお待ちください。
- SSH の中で変えたファイルのうち、残るのは `/home` の下だけです。
- 権限のエラー（Permission denied）が出たときは、SSH で `php artisan exment:setup-dir` を実行してください（[ファイルパーミッション設定](/ja/server?id=ファイルパーミッション設定)）。
- App Service の `/home` では、ファイルの権限（パーミッション）を変えられません。そのため、「[セキュリティチェック](/ja/security_check)」の「重要なファイルの権限」と「ログと個人情報」は、「修正してください」のままになります。SSH や「高度なツール（Kudu）」を開ける人は、必要な人だけにしてください。

「重要なファイルの権限」は、次のように表示されます（12 月 30 日に試したときの画面）。

![セキュリティチェックの「重要なファイルの権限」](img/install/azure_security.webp)

### 7. タスクスケジュール（WebJobs）を設定する
Exment の通知・自動バックアップなどには、`php artisan schedule:run` を毎分動かす設定が必要です（[タスクスケジュール](/ja/additional_task_schedule)）。  
App Service（Linux）には cron がないため、App Service の **WebJobs**（決まった時間に動くスクリプト）を使います。

**(1) アプリ設定を追加します。** Linux で WebJobs を使うときは、`WEBSITE_SKIP_RUNNING_KUDUAGENT` を `false` にします。

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings WEBSITE_SKIP_RUNNING_KUDUAGENT=false
~~~

**(2) 手元で、次の 2 つのファイルを作ります。** どちらも改行コードは LF にします。

`run.sh`

~~~
#!/bin/bash
cd /home/site/wwwroot
php artisan schedule:run
~~~

`settings.job`（毎分 0 秒に動かす設定です。WebJobs の CRON は、先頭に「秒」があります）

~~~
{
    "schedule": "0 * * * * *"
}
~~~

**(3) 2 つのファイルを zip にします。** zip のいちばん上に `run.sh` と `settings.job` があるようにします。`run.sh` には実行の権限を付けます。

~~~
chmod +x run.sh
zip exment-schedule.zip run.sh settings.job
~~~

**(4) WebJob を追加します。** Web アプリの「設定」→「WebJobs」→「追加」で、次のように入れます。

- 名前 : 任意（例 : exment-schedule）
- ファイルのアップロード : 作った zip
- 種類 : トリガー（Triggered）
- トリガー : スケジュール済み（Scheduled）
- CRON 式 : `0 * * * * *`

**(5) 動いているか確かめます。** WebJob の「ログ」で、毎分動いているかを確かめます。Exment の側では、`.env` に `EXMENT_DEBUG_MODE_SCHEDULE=true` を追加し、`LOG_LEVEL` を `debug` にして、`php artisan config:clear` を実行すると、`storage/logs/laravel.log` に毎分ログが出ます（[タスクスケジュール](/ja/additional_task_schedule)の「ログ出力」）。確認が終わったら、追加した行を消し、`LOG_LEVEL` を元の値に戻して、もう一度 `php artisan config:clear` を実行してください（設定のキャッシュを使っているときは `php artisan config:cache`）。SSH で `echo` を使って足すときは、先に `.env` の最後の行が改行で終わっているかを確かめてください（インストールのあとは改行がないことがあり、そのままだと最後の行につながってしまいます）。

この方法の注意点です。

- **常時接続（Always On）が必要です**（手順 2）。オフだと、20 分アクセスがないとアプリが止まり、WebJob も動きません。常時接続は Basic 以上の料金プランで使えます。
- スケジュールで動く WebJob は、Web アプリを複数台にしても、そのうち 1 台だけで動きます（同じ処理が 2 回動くことはありません）。
- デプロイを GitHub などのソース管理につないでいるときは、ポータルから WebJob を追加できません。その場合は、`run.sh` と `settings.job` を Exment のフォルダーの `App_Data/jobs/triggered/exment-schedule/` に置いて、一緒にデプロイします。
- 試した結果（Basic B1）：1 回の処理は多くが 30 秒〜1 分で終わり、ほとんどの時間で 1 分ごとに動きました。デプロイ・リストアなどの重い処理の間は、1 回が 4 分ほどかかったり、途中で中止されたりしました。混み具合によっては、3〜4 分おきになることもあります。お使いのプランでの間隔を、上の (5) で確認してください。**必ず毎分動かしたいときは、小さな Linux の仮想マシンか Docker で、cron から `php artisan schedule:run` を動かしてください。** その場合、添付ファイルなどを App Service の `/home` に置いていると、ほかのサーバーからは読めないため、手順 8 の Azure Blob Storage に置く必要があります。

### 8. ファイル・セッション（スケールアウトするとき）

#### ファイル
添付ファイル・バックアップ・テンプレート・プラグインは、初期値では Exment のフォルダーの `storage` の下（`/home/site/wwwroot/storage`）に保存します。`/home` は再起動しても消えず、Web アプリを複数台にしても共有されるので、このままでも使えます。  
Azure Blob Storage に置きたいときは、[ファイル保存先の変更](/ja/additional_file_saveplace)の「Azure Blob」の手順で設定してください。

#### セッション・キャッシュ
Web アプリが 1 台のときは、`SESSION_DRIVER=file`・`CACHE_STORE=file` のままでかまいません。  
Web アプリを複数台にする（スケールアウトする）ときは、セッションとキャッシュを Redis に置くことをおすすめします。Azure では Azure Managed Redis を使います。設定は[セッション・キャッシュのドライバ変更](/ja/additional_session_cache_driver)の「Webサーバー側」をご覧ください。

- App Service の PHP の環境には、Redis の拡張機能（phpredis）が入っています。
- Azure Managed Redis は、暗号化した接続（TLS）でつなぎます。Microsoft のチュートリアルでは、ポートを 10000 にして、`config/database.php` の Redis の接続に `'scheme' => 'tls',` を足しています。Exment では、セッションが使う `default` と、キャッシュが使う `cache` の両方に足します。

~~~php
        'default' => [
            'scheme' => 'tls',
            'url' => env('REDIS_URL'),
            'host' => env('REDIS_HOST', '127.0.0.1'),
            // （以下はそのまま）
~~~

### バックアップ
App Service の PHP の環境には、`mysql`・`mysqldump` のコマンドが入っています（2026 年 12 月時点で MariaDB 10.11 のクライアント）。試したところ、MySQL 8.4 に対して `php artisan exment:backup` のバックアップと、`php artisan exment:restore` のリストアは、どちらもエラーなしで終わりました（データがほとんどない状態で、バックアップ 約 2 分、リストア 約 4 分）。[バックアップ](/ja/backup)もご覧ください。  
あわせてデータベースは、Azure Database for MySQL の自動バックアップを使ってください（初期値で毎日取られ、7 日間残ります。1〜35 日に変えられます。任意の時点に戻せます）。添付ファイルなどは、`/home/site/wwwroot/storage` を別に保存するか、Azure Blob Storage に置いてください。

### アップデート

<figure class="dg" data-dg="azure_update" role="group" aria-label="Azure に入れた Exment を、アップデートする流れ">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">1</i><i class="dg-i i-zip"></i><div class="dg-t"><b>バックアップを取る</b><small>サーバーの .env と storage も保存する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>新しい Exment の zip を用意する</b><small>zip に .env と storage を入れない</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>zip を Azure に置く</b><small>「504」が出ても、すぐにやり直さず、終わったかを確認する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>SSH でコマンドを実行する</b><small>php artisan exment:update --force</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>確認する</b><small>新しいバージョンになったか</small><small>画面が開くか</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">zip に .env と storage を<wbr>入れなければ、<wbr>サーバーにある 2 つは<wbr>そのまま残ります。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">先にバックアップを取り、<wbr><span style="white-space:nowrap">zip を置いてから、</span><wbr>最後にコマンドを実行します</figcaption>
</figure>

Exment をアップデートするときは、次の順に進めます。くわしくは[アップデート](/ja/update)もご覧ください。

1. サーバーで、[バックアップ](/ja/backup)を取ります。サーバーの `.env` と `storage` フォルダーも、手元に保存します。
2. 手元のフォルダーで `composer update` を実行します。
3. 手元のフォルダーの中身を zip にします。**このとき、`.env` と `storage` フォルダーは zip に入れません。** 入れなければ、サーバーの `.env` と添付ファイルは、そのまま残ります。

~~~
zip -r ../exment-update.zip . -x ".env" "storage/*"
~~~

4. 手順 5 の (3) と同じコマンドで、この zip をデプロイします。
5. SSH で、次のコマンドを実行します。

~~~
cd /home/site/wwwroot
php artisan exment:update --force
~~~

※前のバージョンにだけあったファイルは、サーバーに残ります。

## 困ったとき
ログは、Web アプリの「監視」→「App Service ログ」で「アプリケーション ログ」をファイル システムにすると、「ログ ストリーム」で見られます。Exment のログは `/home/site/wwwroot/storage/logs/laravel.log` にも出ます。

| 症状 | 確認すること |
| --- | --- |
| Exment の画面でなく、App Service の初期のページや 404 が出る | 手順 3 のスタートアップ コマンドが保存されているか、`/home/site/wwwroot/default` があるか、`default` の改行コードが LF か。ログ ストリームで起動のログを確かめます |
| 「413 Request Entity Too Large」が出る | `default` の `client_max_body_size` と、手順 4 の `upload_max_filesize`・`post_max_size` |
| `PHP_INI_SCAN_DIR` を足したら、すべて 404 になった | 値が `/usr/local/etc/php/conf.d:/home/site/ini` のように、もともとのフォルダーを `:` で区切って残しているか |
| php.ini の値が変わらない | `/home/site/ini` に .ini があるか、Web アプリを再起動したか。SSH にはアプリ設定が渡らないため、SSH の `php -i` は `/home/site/ini` を読みません。`PHP_INI_SCAN_DIR=/usr/local/etc/php/conf.d:/home/site/ini php -i` で確かめます |
| 「Connections using insecure transport are prohibited」が出る | `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt` が `.env` かアプリ設定にあるか |
| 料金プランを選ぶと「additional quota」（クォータの不足）のエラーが出る | そのサブスクリプションで使える数（クォータ）が 0 になっています。ポータルの「クォータ」で App Service の増加を申請するか、別の料金プラン・地域を選びます |
| デプロイのコマンドが「502」「504」で終わる | 手順 5 の (3)。すぐにやり直さず、デプロイのログで結果を確認します |
| データベースにつながらない（時間切れ） | MySQL のネットワークの設定（Azure サービスからのアクセスの許可、または VNet 統合）。ファイアウォールの変更は、反映まで 5 分ほどかかることがあります |
| 画面の URL が http になる・画面のデザインがくずれる・ログインのあとで戻ってしまう | `APP_URL` が https か、`ADMIN_HTTPS`・`ADMIN_USE_APP_URL`・`ADMIN_TRUST_PROXY_IPS`（[リバースプロキシ](/ja/additional_reverse_proxy)） |
| 「No application encryption key has been specified.」などのエラー | `APP_KEY` が `.env` かアプリ設定にあるか |
| 通知・自動バックアップが動かない | 常時接続がオンか、`WEBSITE_SKIP_RUNNING_KUDUAGENT=false` か、WebJob のログ、`EXMENT_DEBUG_MODE_SCHEDULE=true` と `LOG_LEVEL=debug` のログ（手順 7） |
| バックアップが失敗する | `storage/app/backup-runs` のログ。データベースは、Azure Database for MySQL の自動バックアップも使えます（上の「バックアップ」） |
| SSH で変えたファイルが、再起動で元に戻った | `/home` の外のファイルは残りません。設定は `/home` の下に置き、起動のたびに使うものはスタートアップ コマンドでコピーします |
| ログに `GET /robots933456.txt` の 404 が出る | App Service が動いているかを確かめるためのもので、問題ありません |
