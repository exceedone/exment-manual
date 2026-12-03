# AWSによる環境構築-シングル構成
AWS の Amazon Linux2 に Exment をインストールする手順です。  
Web サーバーのインストールから始めて、新しい環境を一から構築します。  
この手順は、**Web サーバー 1 台のシンプルな構成**です。  
※冗長化した（Web サーバーを複数台にした）AWS の構成については、[AWSによる環境構築-冗長構成](/ja/install_aws)をご覧ください。

## 環境
このページの手順は、次の環境で検証しています。
- Amazon Linux 2
- Apache 2.4.53
- PHP 8.2.x
- MySQL 8.4.x


## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できないことがあります。ご了承ください。

- このページでは、Exment を Linux で動作させるための手順のみを説明しています。  
SSH、データベースの作成、Linux のコマンドなど、一般的な IT の知識については説明していません。ご了承ください。

- インストール中にエラーが発生した場合は、[トラブルシューティング](/ja/troubleshooting)をご覧ください。


## Linuxによるインストール手順

### MySQL(任意)
必要な場合のみ実施してください。MySQL サーバーを別途構築する場合に、MySQL をインストールする手順です。  
※AWS RDS などの外部サービスを使用する場合、MySQL サーバー側の手順は不要です。  
※手順は、[MySQLインストール手順](/ja/install_mysql)のページに移動しました。

### Redis(任意)
※手順は、[セッション・キャッシュのドライバ変更](/ja/additional_session_cache_driver)のページに移動しました。


### Webサーバー

- 最初に、パッケージを更新します。

~~~
sudo yum -y update
~~~

- インストール可能な PHP のバージョンを確認します。  
※PHP8.2 以外のバージョンが有効(enabled)になっている場合は、無効にしてください。

~~~
sudo amazon-linux-extras | grep php
~~~

- 「php8.2」があることを確認し、インストールします。

~~~
sudo amazon-linux-extras install -y php8.2
~~~

- その他の必要なライブラリをインストールします。

~~~
sudo yum install -y httpd git
sudo yum -y install php-pecl-zip.x86_64 php-xml.x86_64 php-mbstring.x86_64 php-gd.x86_64 php-sodium.x86_64 php-dom.x86_64
~~~

- 次のコマンドを実行し、Apache を起動して自動起動を設定します。

~~~
sudo systemctl start httpd
sudo systemctl enable httpd
~~~

- スワップ領域（メモリが不足したときに使用するディスク領域）を作成します。

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- Composer をインストールします。

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- 必要に応じて php.ini を修正します。  
特に、[PHP設定値変更](/ja/additional_php_ini)で説明しているメモリ使用量やタイムアウト時間の変更などを行う場合は、このファイルを修正してください。

~~~
sudo vi /etc/php.ini
~~~

- httpd.conf を修正します。

~~~
sudo vi /etc/httpd/conf/httpd.conf

# 以下の記述を、末尾に追加

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    Allow from all
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Apache を再起動します。

~~~
sudo systemctl restart httpd
~~~

- ファイルのアクセス権を設定します。以下のコマンドを実行します。

~~~
# ec2-userユーザーを、apacheグループに追加する
sudo usermod -a -G apache ec2-user
~~~

- **(MySQLを同サーバーにインストールしない場合のみ)**  
MySQL を同じサーバーにインストールしない場合でも mysql コマンドを実行できるように、mysql クライアントをインストールする必要があります。  
※MySQL を同じサーバーにインストールする場合は、この手順をスキップしてください。

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el7-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# こちらを実施時して、mysql-community-clientが存在するかを確認します
sudo yum search mysql-community-client
# 上記コマンドで「Error: Unable to find a match: mysql-community-client」のような存在しない旨のメッセージが出た場合は、先に下記のコマンドを実施してください
sudo yum -y module disable mysql

# mysql-community-clientインストール
sudo yum -y install mysql-community-client
~~~

- Exment をサーバーに配置します。最新の Exment のファイルをダウンロードして展開します。  
※これは、かんたんインストールの場合の手順です。手動インストールの場合は、[手動インストール](/ja/quickstart_manual)のページを参照してファイルを配置してください。

~~~
cd /var/www
sudo wget https://exment.net/downloads/ja/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- ファイルのアクセス権を設定します。以下のコマンドを実行します。

~~~
# 最低限の権限を追加する
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment
sudo setfacl -m u:apache:rwx -R /var/www/exment

# 以下のコマンドを実行し、フォルダーの権限を付与する。1もしくは2を実施する
# 1. かんたんインストールの場合
sudo php artisan exment:setup-dir --easy=1
# 2. 手動インストールの場合
sudo php artisan exment:setup-dir
~~~


#### Webサーバー 設定変更時
- Exment のアップデート後、PHP ファイルを更新した場合、設定値を変更した場合は、次のコマンドを実行してください。

~~~
sudo systemctl restart php-fpm
~~~



## PHPバージョンアップ時の対応
PHP のバージョンを変えるときは、次の手順でバージョンアップしてください。  
※バージョンアップ作業中は、Exment にアクセスできません。  
※以下は、PHP 8.0 から PHP 8.2 へバージョンアップする手順の例です。  
※Amazon Linux 2 の Extras Library(amazon-linux-extras)を使用して PHP をインストールしていることが前提です。  
※環境、導入時期、バージョン、インストール方法によって、バージョンアップの方法が異なる場合があります。  

- amazon-linux-extras パッケージがインストールされていることを確認します。

~~~
which amazon-linux-extras
# インストールされていない場合は下記のコマンドでインストールしてください。
# sudo yum install -y amazon-linux-extras
~~~

- PHP のバージョンと Extras Library のトピックを確認します。  
※次の 3 点を確認してください：PHP のバージョンが 8.0.X であること、PHP8.0 のトピックが enabled であること、PHP8.2 のトピックが存在すること。

~~~
php -v
amazon-linux-extras | grep php
~~~

- PHP8.0 のトピックを無効にします。  

~~~
sudo amazon-linux-extras disable php8.0
~~~

- インストール済みの PHP パッケージを削除します。  

~~~
sudo yum -y remove php\*
~~~

- PHP8.2 のトピックを有効にして、インストールします。

~~~
sudo amazon-linux-extras enable php8.2
sudo amazon-linux-extras install -y php8.2
~~~

- PHP の拡張機能をインストールします。  

~~~
sudo yum -y install php-xml.x86_64 php-mbstring.x86_64 php-gd.x86_64 php-sodium.x86_64 php-dom.x86_64
~~~

- PHP のバージョンが 8.2.X になっていること、PHP8.0 のトピックが disabled、PHP8.2 のトピックが enabled になっていることを確認します。

~~~
php -v
amazon-linux-extras | grep php
~~~

- 以下のコマンドを実行してください。

~~~
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
