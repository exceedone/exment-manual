# AWSによる環境構築-シングル構成
AWS の Amazon Linux 2023 に Exment をインストールする手順です。  
Web サーバーのインストールから始めて、新しい環境を一から構築します。  
この手順は、**Web サーバー 1 台のシンプルな構成**です。  
※冗長化した（Web サーバーを複数台にした）AWS の構成については、[AWSによる環境構築-冗長構成](/ja/install_aws)をご覧ください。

<figure class="dg" data-dg="aws_single_shape" role="group" aria-label="AWS に 1 台で入れたときの、でき上がりの形">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>使う人の PC・スマホ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>AWS</div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web サーバー 1 台（EC2）</b><small>Apache・PHP・Exment</small><small>添付ファイルも、このサーバーの中</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>データベース</b><small>Amazon RDS など、別のサーバー</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Web サーバーは 1 台。<wbr>このサーバーが<wbr>止まると、<wbr>Exment も<wbr>止まる。<wbr>止まりにくくするには、<wbr>冗長構成の<wbr>ページへ</figcaption>
</figure>

<figure class="dg" data-dg="aws_single_flow" role="group" aria-label="AWS に Exment を入れる流れ">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-cloud"></i><div class="dg-t"><b>サーバーを作る</b><small>Web サーバー（EC2）</small><small>データベース（Amazon RDS など）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h main"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>必要なものを入れる</b><small>Apache・PHP・Composer</small><small>Exment のファイルを置く</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">3</i><i class="dg-i i-window"></i><div class="dg-t"><b>初期設定をする</b><small>ブラウザーで /admin を開く</small><img src="./img/install/aws_flow_setting.webp" alt="Exment の初期設定の画面" loading="lazy" width="600" height="375" style="display:block;width:100%;height:auto;margin:10px 0 0;border:1px solid rgba(128,140,160,.45);border-radius:8px"></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>ダッシュボードが開く</b><small>サーバーで、ファイルの権限を<wbr>元に戻す</small><img src="./img/install/aws_flow_dashboard.webp" alt="インストールが終わったあとのダッシュボード" loading="lazy" width="600" height="375" style="display:block;width:100%;height:auto;margin:10px 0 0;border:1px solid rgba(128,140,160,.45);border-radius:8px"></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">5</i><i class="dg-i i-shield"></i><div class="dg-t"><b>バックアップとチェック</b><small>バックアップを取る</small><small>セキュリティチェックとチューニングの画面を見る</small><img src="./img/install/aws_flow_backup.webp" alt="バックアップが成功したあとの、バックアップの画面" loading="lazy" width="600" height="375" style="display:block;width:100%;height:auto;margin:10px 0 0;border:1px solid rgba(128,140,160,.45);border-radius:8px"></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">HTTPS・メール・定期的に動かす処理（cron）の設定は、<wbr>この流れには入っていません。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">1 と 2 は、<wbr>AWS の画面とコマンドで行います。<wbr>3 からは、<wbr>主にブラウザーで行います</figcaption>
</figure>

## 環境
このページの手順は、次の環境で検証しています。
- Amazon Linux 2023
    - 最新の Amazon Linux 2023 AMI（64 ビット (x86)）
    - インスタンスタイプ : 任意 (例 : t3.micro)
- Apache 2.4.x
- PHP 8.3.x（php-fpm）
- MySQL 8.4.x（Amazon RDS など、別のサーバー）


## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できないことがあります。ご了承ください。

- このページでは、Exment を Linux で動作させるための手順のみを説明しています。  
SSH、データベースの作成、Linux のコマンドなど、一般的な IT の知識については説明していません。ご了承ください。

- インストール中にエラーが発生した場合は、[トラブルシューティング](/ja/troubleshooting)をご覧ください。

- この手順は、[AWSチュートリアル](https://docs.aws.amazon.com/ja_jp/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html)をもとに作成しています。


## Linuxによるインストール手順

### MySQL(任意)
必要な場合のみ実施してください。MySQL サーバーを別途構築する場合に、MySQL をインストールする手順です。  
※AWS RDS などの外部サービスを使用する場合、MySQL サーバー側の手順は不要です。  
※手順は、[MySQLインストール手順](/ja/install_mysql)のページに移動しました。

### Redis(任意)
※手順は、[セッション・キャッシュのドライバ変更](/ja/additional_session_cache_driver)のページに移動しました。


### Webサーバー

- 次のコマンドを実行し、パッケージを更新して、必要なソフトウェアをインストールします。

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※PHP は、Exment 7.3 の動作環境（[サーバー](/ja/server?id=動作環境)）に合わせて 8.3 を入れます。`mariadb1011-client-utils` で、`mysql` と `mysqldump` のコマンドが入ります（Exment のバックアップで使います）。MySQL を同じサーバーにインストールしない場合も、このコマンドは必要です。

- 次のコマンドを実行し、php-fpm と Apache を起動して、自動起動を有効にします。  
Amazon Linux 2023 では、Apache は php-fpm を通して PHP を動かします。

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- スワップ領域（メモリが不足したときに使用するディスク領域）を作成します。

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

- Composer をインストールします。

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

- PHP の設定値を、Exment の推奨値に変更します（[サーバー](/ja/server?id=推奨設定)の「推奨設定」）。OPcache（PHP を速く動かすしくみ）の値も、[チューニング](/ja/tuning)のページのおすすめに合わせます。次のコマンドで設定ファイルを作り、php-fpm を再起動します。  
[PHP設定値変更](/ja/additional_php_ini)で説明しているメモリ使用量やタイムアウト時間などを変える場合も、このファイルを修正してください。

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

- httpd.conf を修正します。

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

- ファイルのアクセス権を設定します。以下のコマンドを実行します。

~~~
# ec2-userユーザーを、apacheグループに追加する
sudo usermod -a -G apache ec2-user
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

# 以下のコマンドを実行し、フォルダーの権限を付与する。1もしくは2を実施する
# 1. かんたんインストールの場合
sudo php artisan exment:setup-dir --easy=1
# 2. 手動インストールの場合
sudo php artisan exment:setup-dir
~~~

※`exment:setup-dir` は、ユーザー名とグループ名を聞きます。`[ ]` の中に `ec2-user` と `apache` が表示されていれば、何も入力せずに Enter を 2 回押してください。

- 手元の PC のブラウザーで、作成した Web サーバーの IP アドレスにアクセスし、Exment の初期インストールを完了させます。開くのは `http://(サーバーの IP アドレス)/admin` です。`/admin` で開かないときは、付けずに開いてください。  
※「システム要件の確認」に警告だけがあるときは、「次へ」を押すと「このままインストールしてもよろしいでしょうか？」と表示されます。内容を見て、よければ OK を押して進めてください。

インストール画面の最初のページ：

![インストール画面の「言語とタイムゾーン」](img/install/aws_install_language.webp)

インストール中の画面。数分かかります：

![「インストール中です」の画面](img/install/aws_install_running.webp)

初期設定まで終わると、ダッシュボードが開きます：

![インストールが終わったあとのダッシュボード](img/install/aws_install_dashboard.webp)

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



## PHPバージョンアップ時の対応
PHP のバージョンを変えるときは、次の手順でバージョンアップしてください。  
※バージョンアップ作業中は、Exment にアクセスできません。  
※以下は、Amazon Linux 2023 で PHP 8.2 から PHP 8.3 へバージョンアップする手順の例です。ほかのバージョンでも、コマンドの「8.2」「8.3」を読み替えれば同じ手順です。  
※Amazon Linux 2023 では、PHP のバージョンごとに別のパッケージ（php8.2、php8.3 など）があります。同時に入れられるのは 1 つのバージョンだけなので、古いバージョンを削除してから新しいバージョンを入れます。  
※Amazon Linux 2 のサーバーは、そのまま Amazon Linux 2023 に変えることはできません。Amazon Linux 2023 のサーバーを新しく作り、このページの手順でインストールしてから、[バックアップ](/ja/backup)でデータを移してください。  
※環境、導入時期、バージョン、インストール方法によって、バージョンアップの方法が異なる場合があります。  

- 今の PHP のバージョンと、インストールされている PHP のパッケージを確認します。

~~~
php -v
rpm -qa 'php*'
~~~

- インストール済みの PHP 8.2 のパッケージを削除します。  
※`/etc/php.d/99-exment.ini` に書いた設定値は、削除しても残ります。

~~~
sudo dnf -y remove 'php8.2*'
~~~

- PHP 8.3 と、必要な拡張機能をインストールします。

~~~
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

- PHP のバージョンが 8.3.X になっていることを確認します。

~~~
php -v
~~~

- 以下のコマンドを実行してください。php-fpm は、削除したときに自動起動が無効になるため、もう一度有効にします。

~~~
sudo systemctl enable php-fpm
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
