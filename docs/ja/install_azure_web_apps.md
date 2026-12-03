# (上級者向け、ベータ版)Azure Web Appsによる環境構築
<span class="red bold">※このページは、Exment v7.0.0より前のバージョン(Laravel6、PHP7.4)を前提とした古い手順です。Exment v7.0.0(PHP8.2以上、Laravel12)では、このままの手順ではインストールできません。インストール手順は[手動インストール](/ja/quickstart_manual)をご確認ください。</span>  
このページでは、Azure Web Apps で Exment を構築する手順を説明します。  
Azure Web Apps と MySQL を作成し、Exment を実行するまでの手順です。

## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できない場合があります。ご了承ください。

- このページでは、Exment を Azure Web Apps で動作させるための手順のみを説明しています。  
Azure Web Apps に関する一般的な IT の知識については説明していません。ご了承ください。  

## 手順

### MySQL作成
- Azureポータルで、MySQLを作成します。



### Azure Web Apps
- Azureポータルで、Azure Web Appsを作成します。  
その後、Azureのリソースにアクセスします。
(要画像)


- 左メニューで「拡張機能」→「Composer」を選択し、Composer をインストールします。

- 左メニューで「高度なツール」を選択し、「移動」を選択します。

- KuduのGUIで、以下のパスに移動します。
D:\home\site

- 以下のコマンドを実行します。

```
composer create-project laravel/laravel  --prefer-dist . "6.*" 
composer require exceedone/exment
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
```



### VPC
VPCを、以下の設定で作成します。

- 名前 : 任意 (例 : exment-vpc)
- IPv4 CIDR ブロック : XXX.XXX.0.0/16 (例 : 172.32.0.0/16)
- IPv6 CIDR ブロック : なし
- テナンシー : デフォルト
- DNS解決、DNSホスト名が無効になっている場合、それぞれ「有効」に変更

### サブネット
サブネットを、以下の設定で作成します。

#### パブリックサブネットA
- 名前 : 任意 (例 : exment-subnet-public1)
- VPC : 上記で作成したVPC
- アベイラビリティーゾーン : ap-northeast-1a
- IPv4 CIDR ブロック : XXX.XXX.1.0/24 (例 : 172.32.1.0/24)

#### パブリックサブネットB
- 名前 : 任意 (例 : exment-subnet-public2)
- VPC : 上記で作成したVPC
- アベイラビリティーゾーン : ap-northeast-1c
- IPv4 CIDR ブロック : XXX.XXX.2.0/24 (例 : 172.32.2.0/24)


### インターネットゲートウェイ
- 名前 : 任意 (例 : exment-igw)
- 作成後、先ほど作成したVPCにアタッチ

### ルートテーブル
- 先ほど作成したVPCに、ルートテーブルが自動作成されています。  
Nameを編集することができます。(例 : exment-rt)

- そのルートテーブルを選択し、ページ下部の「ルート」タブで以下を追加します。
    - 送信先 : 0.0.0.0/0
    - ターゲット : Internet Gateway(上記で作成したインターネットゲートウェイ)

- ページ下部の「サブネットの関連付け」タブで、パブリックサブネットAとパブリックサブネットBを追加します。


### セキュリティグループ
セキュリティグループを、以下の設定で作成します。

#### セキュリティグループ-SSH
- 名前 : 任意 (例 : exment-sg-ssh)
- 説明 : 任意 (例 : exment-sg-ssh)
- VPC : 上記で作成したVPC

■作成後、インバウンドのルール追加
- タイプ : SSH
- ポート : 22
- ソース : SSH接続を行うIPアドレス
- VPC : 上記で作成したVPC

#### セキュリティグループ-SSHプライベート
- 名前 : 任意 (例 : exment-sg-ssh-private)
- 説明 : 任意 (例 : exment-sg-ssh-private)
- VPC : 上記で作成したVPC

■作成後、インバウンドのルール追加
- タイプ : SSH
- ポート : 22
- ソース :  (「セキュリティグループ-SSH」のグループID)
- VPC : 上記で作成したVPC

#### セキュリティグループ-Web
- 名前 : 任意 (例 : exment-sg-web)
- 説明 : 任意 (例 : exment-sg-web)

■作成後、インバウンドのルール追加
- タイプ : HTTP
- ポート : 80
- ソース : 0.0.0.0/0, ::/0

#### セキュリティグループ-MySQL
- 名前 : 任意 (例 : exment-sg-mysql)
- 説明 : 任意 (例 : exment-sg-mysql)

■作成後、インバウンドのルール追加
- タイプ : MYSQL/Aurora
- ポート : 3306
- ソース : (「セキュリティグループ-Web」のグループID)

#### セキュリティグループ-Redis
- 名前 : 任意 (例 : exment-sg-redis)
- 説明 : 任意 (例 : exment-sg-redis)

■作成後、インバウンドのルール追加
- タイプ : カスタムTCPルール
- ポート : 6379
- ソース : (「セキュリティグループ-Web」のグループID)


### AWS S3
- AWS S3 のバケットと IAM を作成します。  
※参考：[超簡単！LaravelでS3を利用する手順](https://qiita.com/tiwu_official/items/ecb115a92ebfebf6a92f)  
上記 URL の「S3用のIAMを作成」「Bucketの作成」を実施してください  
※バケットは、「添付ファイル用」「バックアップファイル用」「プラグイン用」「テンプレート用」の 4 種類を作成してください


### MySQL
> このマニュアルでは、Amazon RDS を使用して MySQL を作成する設定を記載しています。インスタンスを個別に作成して MySQL をインストールし、各 Web サーバーからアクセスする方法でも構築できます。

- エンジン : MySQL
- バージョン : 5.7.26
- インスタンス識別子 : 任意 (例 : exment-db)
- DB インスタンスクラス : 任意 (例 : db.t2.micro)
- ユーザー名、パスワード : 任意に設定
- Virtual Private Cloud : 先ほど作成したVPC
- 追加の接続設定
    - VPC セキュリティグループ : セキュリティグループ-MySQL
    - アベイラビリティーゾーン : 指定なし


### Redis
> このマニュアルでは、ElastiCache を使用して Redis を作成する設定を記載しています。インスタンスを個別に作成して Redis をインストールし、各 Web サーバーからアクセスする方法でも構築できます。

- クラスターエンジン : Redis
- 名前 : 任意 (例 : exment-redis)
- エンジンバージョンの互換性 : 5.0.5
- ポート : 6379
- ノードタイプ : 任意 (例 : cache.t2.micro)
- サブネットグループ : 新規作成
    - 名前 : 任意 (例 : exment-redis-subnet)
    - VPC : 先ほど作成したVPC
    - サブネット : すべての情報を入力
- セキュリティグループ : セキュリティグループ-Redis


### EC2
EC2 インスタンスを 2 種類作成します（踏み台サーバーと Web サーバー 1 台。2 台目の Web サーバーは後で複製します）。

#### 踏み台サーバー
- AMI : Amazon Linux 2 AMI x86
- インスタンスサイズ : 任意 (例 : t2.nano)
- インスタンス数 : 1
- ネットワーク : 先ほど作成したVPC
- サブネット : 任意
- 自動割り当てパブリック IP : 有効
- タグ : キー-Name、値-任意 (例 : exment-step)
- セキュリティグループ : セキュリティグループ-SSH

#### Webサーバー
- AMI : Amazon Linux 2 AMI x86
- インスタンスサイズ : 任意 (例 : t2.micro)
- インスタンス数 : 1
- ネットワーク : 先ほど作成したVPC
- サブネット : パブリックサブネットA
- 自動割り当てパブリック IP : 有効
- タグ : キー-Name、値-任意 (例 : exment-web1)
- セキュリティグループ : セキュリティグループ-SSHプライベート、セキュリティグループ-Web


### Webサーバー-A

#### Webサーバー-Aへ接続
- SSHで、**踏み台サーバー**に接続します。

- EC2 インスタンスへの接続に必要なキー（ここでは「exment_key.pem」とします）を、踏み台サーバーに転送します。

- 以下のコマンドを実行し、SSHキーの権限を変更します。

~~~
chmod 700 exment_key.pem
~~~

- 以下のコマンドを実行し、Web サーバー A に SSH で接続します。

~~~
ssh -i ~/exment_key.pem ec2-user@(WebサーバーAのプライベートIPアドレス)
~~~

#### Webサーバー設定

- 以下のコマンドを実行し、パッケージの更新や必要なソフトウェアのインストールを行います。

~~~
sudo yum -y update
sudo amazon-linux-extras install -y php7.4
sudo yum install -y httpd mysql
sudo yum -y install php-pecl-zip.x86_64 php-xml.x86_64 php-mbstring.x86_64 php-gd.x86_64
~~~

- 以下のコマンドを実行し、Apache を起動して自動起動を設定します。

~~~
sudo systemctl start httpd
sudo systemctl enable httpd
~~~

- スワップ領域を作成します。

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- php7.4 へのパスを通します。これで、php コマンドで php7.4 を実行できるようになります。

~~~
sudo ln -s /usr/bin/php74 /usr/bin/php
~~~

- Composer をインストールします。
~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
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

- Exment をサーバーに配置します。最新の Exment ファイルをダウンロードして展開します。  
~~~
cd /var/www
sudo wget https://exment.net/downloads/ja/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- ファイルのアクセス権を設定します。以下のコマンドを実行します。

~~~
sudo usermod -a -G apache ec2-user
sudo chmod 2775 /var/www/exment && find /var/www/exment -type d -exec sudo chmod 2775 {} \;
find /var/www -type f -exec sudo chmod 0664 {} \;
sudo chown -R ec2-user:apache /var/www/exment
~~~

- MySQL に接続し、データベースを作成します。

~~~
mysql -u (MySQLのユーザー名) -p(パスワード名) -h (ホスト名)
// MySQLコマンドとして実行
create database exment;
~~~

- Redis と AWS S3 に接続するために、以下のコマンドを実行します。

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- .env ファイルを編集します。

~~~

# すでにある設定値の変更
CACHE_STORE=redis #キャッシュの保存先を変更する場合。redisに書き換え
SESSION_DRIVER=redis #キャッシュの保存先を変更する場合。redisに書き換え
REDIS_CLIENT=predis #上記でインストールした「predis」を使用してRedisに接続する
REDIS_HOST=127.0.0.1 #redisのホスト名
REDIS_PASSWORD=XXXXXX #redisのパスワード、設定した場合のみ記述
REDIS_PORT=6379 #redisのポート番号、6379でない場合のみ記述


# 新規に設定値追加
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
AWS_ACCESS_KEY_ID=(S3アクセスキー)
AWS_SECRET_ACCESS_KEY=(S3シークレットアクセスキー)
AWS_DEFAULT_REGION=(S3リージョン。例：ap-northeast-1)
AWS_BUCKET_EXMENT=(添付ファイルで使用するAWS S3のバケット)
AWS_BUCKET_BACKUP=(バックアップで使用するAWS S3のバケット)
AWS_BUCKET_TEMPLATE=(テンプレートで使用するAWS S3のバケット)
AWS_BUCKET_PLUGIN=(プラグインで使用するAWS S3のバケット)

# ロードバランサーをHTTPS、ELBとEC2の通信をHTTPにする場合
ADMIN_HTTPS=true
~~~

- 手元の PC のブラウザーで、作成した Web サーバーの IP アドレスにアクセスし、Exment の初期インストールを完了させます。

#### Webサーバー 設定変更時
- Exment のアップデート後、PHP ファイルを更新した場合、設定値を変更した場合は、以下のコマンドを実行してください。

~~~
sudo systemctl restart php-fpm
~~~


#### WebサーバーのAMI設定

今後の Web サーバーの冗長化などに備えて、Web サーバーの AMI を作成します。

- AWS Console の EC2 メニューで、「アクション」→「イメージ」→「イメージの作成」をクリックします。

- イメージ名など（例 : exment-ami）を入力し、イメージを作成します。

- 数分後、左メニューの「AMI」に、先ほど設定したイメージが作成されます。


#### AMIより、WebサーバーB作成
- 左メニューの「AMI」で、上記で作成したイメージを選択し、「起動」ボタンをクリックします。

以下の設定で、Webサーバーを作成します。
  - インスタンスサイズ : 任意 (例 : t2.micro)
  - インスタンス数 : 1
  - ネットワーク : 先ほど作成したVPC
  - サブネット : パブリックサブネットB
  - 自動割り当てパブリック IP : 有効
  - タグ : キー-Name、値-任意 (例 : exment-web2)
  - セキュリティグループ : セキュリティグループ-SSHプライベート、セキュリティグループ-Web


### Amazon Elastic Load Balancing
- ロードバランサーの種類 : Application Load Balancer
- 名前 : 任意 (例 : exment-alb)
- リスナー : HTTPもしくはHTTPS
- VPC : 作成したVPC
- アベイラビリティーゾーン : すべて選択
- セキュリティグループ : セキュリティグループ-Web
- ターゲットグループ : 任意 (例 : exment-alb-tg)
- ターゲットグループインスタンス : 作成した Web サーバー 2 台を選択し、「登録済」に追加

設定が完了すると、ロードバランサーの DNS 経由で Web サーバーにアクセスできるようになります。