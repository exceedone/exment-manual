# Linuxによる環境構築（短い手順）
Linux サーバーに Exment をインストールする手順です。Linux のコマンドに慣れている方のための、短い手順です。  
初めての方や、1 つずつ確認しながら進めたい方は、[くわしい手順](/ja/install_centos_stream)をご覧ください。  
Web サーバーのインストールから始めて、新しい環境を一から構築します。

全体の流れは次のとおりです。

1. （必要に応じて）MySQL・Redis を用意する
2. Web サーバーに PHP・Apache・Composer をインストールする
3. Exment のファイルを配置し、権限を設定する
4. ブラウザーで Exment の初期インストールを行う

## 環境
このページの手順は、次の環境で検証しています。  
- AlmaLinux 9.9・Rocky Linux 9.9（Red Hat Enterprise Linux 9 互換）
- Apache 2.4.62
- PHP 8.3.x（Remi リポジトリ）
- MySQL 8.4

## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できないことがあります。ご了承ください。

- このページでは、Exment を Linux で動作させるための手順のみを説明しています。  
SSH、データベースの作成、Linux のコマンドなど、一般的な IT の知識については説明していません。ご了承ください。  

- **この手順は、管理者アカウントで実行することを前提としています。管理者アカウント以外のユーザーで実行する場合は、コマンドの先頭に "sudo" を付けてください**。

- インストール中にエラーが発生した場合は、[トラブルシューティング](/ja/troubleshooting)をご覧ください。


## Linuxによるインストール手順

### MySQL(任意)
必要な場合のみ実施してください。MySQL サーバーを別途構築する場合に、MySQL をインストールする手順です。  
※AWS RDS などの外部サービスを使用する場合、MySQL サーバー側の手順は不要です。  
※手順は、[MySQLインストール手順](/ja/install_mysql)のページに移動しました。

### Redis(任意)
※手順は、[セッション・キャッシュのドライバ変更](/ja/additional_session_cache_driver)のページに移動しました。

### Webサーバー
- 最初に、インストール済みのパッケージを更新し、必要なライブラリをインストールします。  

~~~
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~


- Remi リポジトリの構成パッケージと、その利用に必要な EPEL をインストールします。

~~~
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm  
dnf install -y https://rpms.remirepo.net/enterprise/remi-release-9.rpm
~~~

- PHP パッケージで使用するリポジトリを切り替えます。

~~~
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- 現在有効な PHP パッケージと、利用可能な PHP パッケージの一覧を確認します。  
remi-8.3 に [e] が付いていれば問題ありません。

~~~
dnf module list php
~~~

- Apache・PHP と関連ライブラリをインストールします。

~~~
dnf install -y httpd php php-cli php-common php-fpm php-mbstring php-mysqlnd php-xml php-gd php-zip php-sodium php-intl php-bcmath php-opcache php-process
~~~

- PHP のバージョンが 8.3 になっていることを確認します。  

~~~
php -v
~~~

- php-fpm と Apache を起動し、自動起動を設定します。  
RHEL 9 系では、Apache は php-fpm を通して PHP を動かします。

~~~
systemctl enable php-fpm httpd
systemctl start php-fpm httpd
~~~

- ファイアウォールを設定します。  
※必要なセキュリティ要件に応じて、設定内容を変更してください。

~~~
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

- Composer をインストールします。  

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer

# SELinux のラベルを付け直す
restorecon /usr/local/bin/composer
~~~

- 必要に応じて php.ini を修正します。  
特に、[PHP設定値変更](/ja/additional_php_ini)で説明しているメモリ使用量やタイムアウト時間の変更などを行う場合は、このファイルを修正してください。

~~~
vi /etc/php.ini
~~~

- httpd.conf を修正します。

~~~
vi /etc/httpd/conf/httpd.conf

# 以下の記述を、末尾に追加

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- php-fpm と Apache を再起動します。php.ini を変更したときも、php-fpm の再起動が必要です。

~~~
systemctl restart php-fpm httpd
~~~

- (推奨)ログインユーザーを apache グループに追加します。これにより、ログインユーザーが exment フォルダー内のファイルを自由に編集できるようになります。グループの変更は、SSH で再接続した後に反映されます。  
※`(ログインユーザー名)` は、お使いのユーザー名に置き換えてください。

~~~
usermod -aG apache (ログインユーザー名)
~~~

- **(MySQLを同サーバーにインストールしない場合のみ)**  
MySQL を同じサーバーにインストールしない場合でも mysql コマンドを実行できるように、mysql クライアントをインストールする必要があります。  
※MySQL を同じサーバーにインストールする場合は、この手順をスキップしてください。

~~~
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# mysql-community-clientインストール
dnf -y install mysql-community-client
~~~


- Exment をサーバーに配置します。最新の Exment のファイルをダウンロードして展開します。  
※これは、かんたんインストールの場合の手順です。手動インストールの場合は、[手動インストール](/ja/quickstart_manual)のページを参照してファイルを配置してください。

~~~
cd /var/www
wget https://exment.net/downloads/ja/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

- ファイルの権限を設定します。次のコマンドを実行します。

~~~
# 最低限の権限を追加する
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment

# 以下のコマンドを実行し、フォルダーのユーザー・グループ権限を付与する。1もしくは2を実施する  
# ※権限が不足している場合などは、sudoを付与するなど、強い権限で実行をお願いします
# 1. かんたんインストールの場合
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# 2. 手動インストールの場合
php artisan exment:setup-dir --user=apache --group=apache
~~~

- SELinux（Apache が書き込める場所や接続先を制限する、Linux のセキュリティ機能）は有効のままにして、Exment に必要な許可を追加します。  
※`getenforce` の結果が「Disabled」の場合、この手順は不要です。

~~~
dnf install -y policycoreutils-python-utils

# Exment がいつも書き込むフォルダーへの書き込みを許可する
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"

# かんたんインストールの場合のみ：インストールの間だけ書き込む場所を許可する
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"

# 設定をファイルに反映する
restorecon -R /var/www/exment

# データベースへの接続を許可する（同じサーバーにある場合も必要）
setsebool -P httpd_can_network_connect_db on
~~~

- （必要な場合のみ）Webhook や、トップページの「新着情報」など、https で外部に接続する機能を使う場合は、外部への接続も許可します。

~~~
setsebool -P httpd_can_network_connect on
~~~

- 手元の PC のブラウザーで、構築した Web サーバーの IP アドレスにアクセスし、Exment の初期インストールを完了させます。開くのは `http://(サーバーの IP アドレス)/admin` です。`/admin` で開かないときは、付けずに開いてください。

- ※かんたんインストールを使用した場合は、初期インストールの完了後に次のコマンドを実行してください。インストール時にのみ必要な権限を元に戻します。

~~~
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache

# SELinux の許可のうち、インストールの間だけ必要なものを外す
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※SELinux が「Disabled」の場合、`semanage` と `restorecon` の行は不要です。  
※バックアップを画面からリストアするときは、「インストールの間だけ書き込む場所」の許可を、もう一度追加してください。

- 設定ファイル（`.env`）を、ほかの人が読めないようにします。

~~~
chmod 640 /var/www/exment/.env
~~~
