# (上級者向け、ベータ版)AWSによる環境構築-冗長構成
AWS の Amazon Linux 2023 に Exment をインストールする手順です。  
Web サーバーのインストールから始め、ゼロから環境を構築します。  
この手順は、**Web サーバーを冗長化した（複数台にした）構成**です。  
※シンプルな 1 台の構成は、[AWSによる環境構築-シングル構成](/ja/install_aws_single)をご覧ください。

全体の流れは次のとおりです。

1. ネットワークを作成する（VPC・サブネット・インターネットゲートウェイ・ルートテーブル・セキュリティグループ）
2. 保存先を作成する（AWS S3・MySQL・Redis）
3. EC2 を作成し、Web サーバー A に Exment をインストールする
4. Web サーバー A の AMI から、Web サーバー B を作成する
5. ロードバランサー（Amazon Elastic Load Balancing）を作成する
6. Web サーバー A・B の両方で、ロードバランサーを使うための設定をする

<figure class="dg" data-dg="aws_shape" role="group" aria-label="AWS で止まりにくくしたときの、でき上がりの形">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>使う人の PC・スマホ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>ロードバランサー</b><small>アクセスを 2 台に分ける</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web サーバー A</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web サーバー B</b><small>A をコピーして作る。Exment も同じ</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>データベース</b><small>Amazon RDS</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>ファイル</b><small>Amazon S3</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>ログインの状態</b><small>Amazon ElastiCache（Redis）</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">作業のときは、<wbr>踏み台のサーバーを<wbr>通って Web サーバーに<wbr>入ります。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">どちらの Web サーバーも、<wbr>同じデータベース・<wbr>ファイル・<wbr>ログインの状態を<wbr>使う。<wbr>1 台が<wbr>止まっても、<wbr>もう 1 台で<wbr>使い続けるための形</figcaption>
</figure>

<figure class="dg" data-dg="aws_order" role="group" aria-label="AWS の冗長構成を作る順番と、.env を編集するところ">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-share"></i><div class="dg-t"><b>ネットワークを<wbr>作る</b><small>VPC・サブネット・ルートテーブル・セキュリティグループ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>保存先を作る</b><small>ファイル：Amazon S3</small><small>データベース：Amazon RDS</small><small>ログインの状態：ElastiCache（Redis）</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-server"></i><div class="dg-t"><b>Web サーバー A を<wbr>作る</b><small>.env に、S3 と Redis の値を書く</small><small>ブラウザーで Exment をインストールする</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>A をコピーして、<wbr>B を作る</b><small>A の AMI（イメージ）から作る</small><small>.env も、A と同じ</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray h"><i class="dg-n corner">5</i><i class="dg-i i-share"></i><div class="dg-t"><b>ロードバランサーを<wbr>作る</b><small>A と B の両方を登録する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">6</i><i class="dg-i i-gear"></i><div class="dg-t"><b>.env に、ロードバランサー用の<wbr>値を足す</b><small>A と B の両方で、同じ値にする</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">.env を編集するのは、<wbr>3 と 6 です。<wbr>3 は A だけ、<wbr>6 は A と B の両方で<wbr>行います</figcaption>
</figure>

## 環境
このページの手順は、次の構成で作成しています。
- VPC
- サブネット
    - パブリックA
    - パブリックB
- ルートテーブル
- インターネットゲートウェイ
- セキュリティグループ
- Amazon S3
- Amazon RDS
    - MySQL 8.4.x
- Amazon ElastiCache
    - Redis OSS 7.1
- Amazon Linux 2023-A
    - 最新の Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x（php-fpm）
- Amazon Linux 2023-B
    - 最新の Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x（php-fpm）
- Amazon Linux 2023-踏み台
    - 最新の Amazon Linux 2023 AMI
- Amazon Elastic Load Balancing
    - Application Load Balancer


## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できないことがあります。ご了承ください。

- このページでは、Exment を Linux で動作させるための手順のみを記載しています。  
AWS・SSH・データベースの作成・Linux のコマンドなど、一般的な IT の知識については記載していません。ご了承ください。

- **この手順は、管理者アカウントで実行する前提です。管理者アカウントでないユーザーが実行する場合は、コマンドの先頭に "sudo" を付けてください**。

- インストール中にエラーが発生した場合は、[トラブルシューティング](/ja/troubleshooting)をご覧ください。

- この手順は、[AWSチュートリアル](https://docs.aws.amazon.com/ja_jp/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html)をもとに作成しています。

## 手順

### VPC
VPC を、次の設定で作成します。

- 名前 : 任意 (例 : exment-vpc)
- IPv4 CIDR ブロック : XXX.XXX.0.0/16 (例 : 172.31.0.0/16)
- IPv6 CIDR ブロック : なし
- テナンシー : デフォルト
- DNS解決、DNSホスト名が無効になっている場合、それぞれ「有効」に変更

### サブネット
サブネットを、次の設定で作成します。

#### パブリックサブネットA
- 名前 : 任意 (例 : exment-subnet-public1)
- VPC : 上記で作成したVPC
- アベイラビリティーゾーン : ap-northeast-1a
- IPv4 CIDR ブロック : XXX.XXX.1.0/24 (例 : 172.31.1.0/24)

#### パブリックサブネットB
- 名前 : 任意 (例 : exment-subnet-public2)
- VPC : 上記で作成したVPC
- アベイラビリティーゾーン : ap-northeast-1c
- IPv4 CIDR ブロック : XXX.XXX.2.0/24 (例 : 172.31.2.0/24)


### インターネットゲートウェイ
- 名前 : 任意 (例 : exment-igw)
- 作成後、先ほど作成したVPCにアタッチ

### ルートテーブル
- 先ほど作成した VPC には、ルートテーブルが自動で作成されています。  
Name は編集できます。(例 : exment-rt)

- そのルートテーブルを選択し、ページ下部の「ルート」タブで、次の内容を追加します。
    - 送信先 : 0.0.0.0/0
    - ターゲット : Internet Gateway(上記で作成したインターネットゲートウェイ)

- ページ下部の「サブネットの関連付け」タブで、パブリックサブネットA、パブリックサブネットBを追加します。


### セキュリティグループ
セキュリティグループを、次の設定で作成します。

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

ロードバランサーのリスナーを HTTPS にするときは、次のルールも追加します。
- タイプ : HTTPS
- ポート : 443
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
上記 URL の「S3用のIAMを作成」「Bucketの作成」を行ってください。  
※バケットは、「添付ファイル用」「バックアップファイル用」「プラグイン用」「テンプレート用」の 4 種類を作成してください。


### MySQL
> ここでは、Amazon RDS で MySQL を作成する場合の設定を記載しています。別途インスタンスを作成して MySQL をインストールし、各 Web サーバーから接続する構成でも構築できます。  
MySQL をサーバーにインストールする方法は、[MySQLインストール手順](/ja/install_mysql)をご覧ください。

- エンジン : MySQL
- バージョン : 8.4.x
- インスタンス識別子 : 任意 (例 : exment-db)
- DB インスタンスクラス : 任意 (例 : db.t4g.micro)
- ユーザー名、パスワード : 各自に設定
- Virtual Private Cloud : 先ほど作成したVPC
- 追加の接続設定
    - VPC セキュリティグループ : セキュリティグループ-MySQL
    - アベイラビリティーゾーン : 指定なし


### Redis
> ここでは、ElastiCache で Redis を作成する場合の設定を記載しています。別途インスタンスを作成して Redis をインストールし、各 Web サーバーから接続する構成でも構築できます。  
※Redis をサーバーにインストールする方法は、[セッション・キャッシュのドライバ変更](/ja/additional_session_cache_driver)のページに移動しました。

- クラスターエンジン : Redis OSS
- 名前 : 任意 (例 : exment-redis)
- エンジンバージョンの互換性 : 7.1
- ポート : 6379
- ノードタイプ : 任意 (例 : cache.t4g.micro)
- サブネットグループ : 新規作成
    - 名前 : 任意 (例 : exment-redis-subnet)
    - VPC : 先ほど作成したVPC
    - サブネット : すべての情報を入力
- セキュリティグループ : セキュリティグループ-Redis


### EC2
EC2 インスタンスを 2 種類作成します。(踏み台サーバーと、Web サーバー 1 台。2 台目の Web サーバーは、後で複製します)  
踏み台サーバーは、Web サーバーに SSH で接続する際に経由するサーバーです。

#### 踏み台サーバー
- AMI : Amazon Linux 2023 AMI（64 ビット (x86)、最新のもの）
- インスタンスサイズ : 任意 (例 : t3.nano)
- インスタンス数 : 1
- ネットワーク : 先ほど作成したVPC
- サブネット : 任意
- 自動割り当てパブリック IP : 有効
- タグ : キー-Name、値-任意 (例 : exment-step)
- セキュリティグループ : セキュリティグループ-SSH

#### Webサーバー
- AMI : Amazon Linux 2023 AMI（64 ビット (x86)、最新のもの）
- インスタンスサイズ : 任意 (例 : t3.micro)
- インスタンス数 : 1
- ネットワーク : 先ほど作成したVPC
- サブネット : パブリックサブネットA
- 自動割り当てパブリック IP : 有効
- タグ : キー-Name、値-任意 (例 : exment-web1)
- セキュリティグループ : セキュリティグループ-SSHプライベート、セキュリティグループ-Web


### Webサーバー-A

#### Webサーバー-Aへ接続
- SSHで、**踏み台サーバー**に接続します。

- EC2 インスタンスへの接続に必要な key(ここでは「exment_key.pem」とします)を、踏み台サーバーに転送します。

- 次のコマンドを実行し、SSH キーの権限を変更します。

~~~
chmod 700 exment_key.pem
~~~

- 次のコマンドを実行し、WebサーバーA へ SSH で接続します。

~~~
ssh -i ~/exment_key.pem ec2-user@(WebサーバーAのプライベートIPアドレス)
~~~

#### Webサーバー設定

- 次のコマンドを実行し、パッケージを更新して、必要なソフトウェアをインストールします。

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※PHP は、Exment 7.3 の動作環境（[サーバー](/ja/server?id=動作環境)）に合わせて 8.3 を入れます。`mariadb1011-client-utils` で、`mysql` と `mysqldump` のコマンドが入ります（Exment のバックアップで使います）。

- 次のコマンドを実行し、php-fpm と Apache を起動して、自動起動を有効にします。  
Amazon Linux 2023 では、Apache は php-fpm を通して PHP を動かします。

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- swap 領域（メモリ不足時に使用するディスク領域）を作成します。

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- サーバーを再起動したあとも、スワップ領域が使われるようにします。

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- PHP の設定値を、Exment の推奨値に変更します（[サーバー](/ja/server?id=推奨設定)の「推奨設定」）。OPcache（PHP を速く動かすしくみ）の値も、[チューニング](/ja/tuning)のページのおすすめに合わせます。次のコマンドで設定ファイルを作り、php-fpm を再起動します。

~~~
sudo tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
opcache.memory_consumption = 256
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
EOF
sudo systemctl restart php-fpm
~~~

- composerをインストールします。
~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- PHP（php-fpm）が Composer を見つけられるようにします。設定ファイルを開き、`;env[PATH] = /usr/local/bin:/usr/bin:/bin` の行の頭の `;` を消して保存し、php-fpm を再起動します。

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- httpd.conf を編集します。

~~~
sudo vi /etc/httpd/conf/httpd.conf

# 以下の記述を、末尾に追加

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Apache を再起動します。
~~~
sudo systemctl restart httpd
~~~

- ファイルの許可設定を行います。以下のコマンドを実行します。

~~~
# ec2-userユーザーを、apacheグループに追加する
sudo usermod -a -G apache ec2-user
~~~

- Exment をサーバーに配置します。最新の Exment のファイルをダウンロードして、展開します。  
※これは、かんたんインストールの手順です。手動インストールの場合は、[手動インストール](/ja/quickstart_manual)のページを参照して配置してください。

~~~
cd /var/www
sudo wget https://exment.net/downloads/ja/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- ファイルの許可設定を行います。以下のコマンドを実行します。

~~~
# 最低限の権限を追加する
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# 以下のコマンドを実行し、フォルダーの権限を付与する。1もしくは2を実施する
# 1. かんたんインストールの場合
sudo php artisan exment:setup-dir --easy=1
# 2. 手動インストールの場合
sudo php artisan exment:setup-dir
~~~

※`exment:setup-dir` は、ユーザー名とグループ名を聞きます。`[ ]` の中に `ec2-user` と `apache` が表示されていれば、何も入力せずに Enter を 2 回押してください。

- Redis と AWS S3 に接続するために、次のコマンドを実行します。

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- .env ファイルを編集します。

~~~

# すでにある設定値の変更
CACHE_STORE=redis #キャッシュの保存先。サイトの config/cache.php が読む名前だけが使われるため、両方書きます
CACHE_DRIVER=redis
SESSION_DRIVER=redis #セッションの保存先を変更する場合。redisに書き換え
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
~~~

※ロードバランサーを使うための値は、ここでは追加しません。ロードバランサーを作成したあとに、「[その他](/ja/install_aws?id=その他)」の手順で追加します。

- 手元の PC のブラウザーで、作成した Web サーバーの IP アドレスにアクセスし、Exment の初期インストールを完了させます。開くのは `http://(サーバーの IP アドレス)/admin` です。`/admin` で開かないときは、付けずに開いてください。  
※「システム要件の確認」に警告だけがあるときは、「次へ」を押すと「このままインストールしてもよろしいでしょうか？」と表示されます。内容を見て、よければ OK を押して進めてください。

- ※かんたんインストールでインストールした場合は、初期インストールの完了後に、次のコマンドを実行してください。インストール時にのみ必要な権限を元に戻します。

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- 初期インストールの完了後に、設定ファイル（`.env`）を、ほかの人が読めないようにします。

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~

#### Webサーバー 設定変更時
- Exment をアップデートしたとき、PHP ファイルを更新したとき、設定値を変更したときは、次のコマンドを実行してください。PHP は php-fpm で動いているため、php-fpm を再起動します。

~~~
sudo systemctl restart php-fpm
~~~


#### WebサーバーのAMI設定

Web サーバーの冗長化などに備えて、Web サーバーの AMI（サーバーのイメージ）を作成します。

- AWS Console の EC2 メニューで、「アクション」→「イメージ」→「イメージの作成」をクリックします。

- イメージ名など(例 : exment-ami)を入力し、イメージを作成します。

- 数分後、左メニューの「AMI」に、作成したイメージが表示されます。


#### AMIより、WebサーバーB作成
- 左メニューの「AMI」で、先ほど作成したイメージを選択し、「起動」ボタンをクリックします。

次の設定で、Web サーバーを作成します。
  - インスタンスサイズ : 任意 (例 : t3.micro)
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
- ターゲットグループインスタンス : 作成したWebサーバー2種類を選択し、「登録済」に追加

設定が終わると、ロードバランサーの DNS を通して、Web サーバーにアクセスできるようになります。


### その他
ロードバランサーを作成したら、**Web サーバー A・B の両方**で、ロードバランサーを使うための設定をします。

- `.env` ファイルに、[リバースプロキシを採用している場合の設定](/ja/additional_reverse_proxy)の値を追加します。2 台とも、同じ値にしてください。  
ロードバランサーのリスナーを HTTPS、Web サーバーとの通信を HTTP にする場合は、`ADMIN_HTTPS=true` も追加します。
- 設定のキャッシュを作り直します。実行するまで、`.env` の変更は反映されません。

~~~
cd /var/www/exment
sudo -u apache php artisan config:cache
~~~

- php-fpm を再起動します。

~~~
sudo systemctl restart php-fpm
~~~


## PHPバージョンアップ時の対応
[AWSによる環境構築-シングル構成の「PHPバージョンアップ時の対応」](/ja/install_aws_single?id=phpバージョンアップ時の対応)に移動しました。
