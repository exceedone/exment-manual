# Linuxによる環境構築（くわしい手順）
Linux のサーバーに、Exment をインストールする手順です。1 つずつ確認しながら進めます。  
Linux のコマンドに慣れている方は、[短い手順](/ja/install_linux)もご利用いただけます。  
Web サーバーのインストールから始めて、新しい環境を一から構築します。

大きな流れは、次のとおりです。

1. （必要な場合のみ）MySQL・Redis を用意する
2. Web サーバーに、PHP・Apache・composer をインストールする
3. Exment のファイルを配置し、権限を設定する
4. ブラウザーで、Exment の初期インストールを行う
5. タスクスケジュール（cron）を設定する

<figure class="dg" data-dg="linux_shape" role="group" aria-label="Linux に入れたときの、でき上がりの形">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>使う人の PC・スマホ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Linux のサーバー</div>
<div class="dg-node c-blue main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Apache と PHP</b><small>外から見えるのは public だけ</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Exment</b><small>/var/www/exment</small><small>添付ファイルも、この中</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>データベース</b><small>MySQL。別のサーバーでもよい</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">ブラウザーから Web サーバーを<wbr>通って Exment を<wbr>使う。<wbr>データは<wbr>データベースに、<wbr>ファイルは Exment の<wbr>フォルダーに<wbr>入る</figcaption>
</figure>

<!-- mv:server_linux -->
**動画で見る（90秒）**  
何もない Linux のサーバーに Exment を入れて、ログインするまでの流れが分かります。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_linux_ja.webp" width="1280" height="720" aria-label="Linuxによる環境構築" style="max-width:100%;height:auto"><source src="/media/howto/server_linux_ja.mp4" type="video/mp4"><track kind="captions" srclang="ja" label="日本語" src="/docs/media/howto/server_linux_ja.vtt"></video>

<small>声：VOICEVOX:四国めたん（合成音声）。画面のデータと名前は架空です。</small>
<!-- /mv:server_linux -->

## 環境
このページの手順は、次の環境で作っています。  
- CentOS Stream
- Apache 2.4
- PHP 8.3.x
- MySQL 8

## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できないことがあります。ご了承ください。

- このページには、Exment を Linux で動かすための手順のみを説明しています。  
SSH・データベースの作成・Linux のコマンドなど、一般的な IT の知識については説明していません。ご了承ください。  

- **この手順は、管理者アカウントで実行する前提です。管理者アカウントでないユーザーが実行するときは、コマンドの頭に "sudo" を付けてください**。

- インストールでエラーが出たときは、[トラブルシューティング](/ja/troubleshooting)をご覧ください。


## Linuxによるインストール手順

### MySQL(任意)
必要な場合のみ実施してください。MySQL サーバーを別途構築する場合に、MySQL をインストールする手順です。  
※AWS RDS など、外部サービスを使用する場合、MySQL サーバー側の手順は不要です。  
※手順は、[MySQLインストール手順](/ja/install_mysql)のページに移動しました。

### Redis(任意)
※手順は、[セッション・キャッシュのドライバ変更](/ja/additional_session_cache_driver)のページに移動しました。

### Webサーバー
次の順に進めます。1 つの区切りが終わるたびに、エラーが出ていないことを確認してください。

#### 1. パッケージを更新し、必要なツールをインストールする

~~~ bash
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~

#### 2. PHP 8.3 をインストールする

- PHP 8.3 を配布している Remi リポジトリと、それに必要な EPEL を追加します。

~~~ bash
dnf install epel-release -y
dnf install https://rpms.remirepo.net/enterprise/remi-release-9.rpm -y
dnf install dnf-utils -y
~~~

- PHP 8.3 を使うように切り替えます。

~~~ bash
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- 切り替わったことを確認します。一覧の remi-8.3 に [e] が付いていれば OK です。

~~~ bash
dnf module list php
~~~

- PHP と、関連するライブラリをインストールします。

~~~ bash
dnf install php php-cli php-common php-mbstring php-mysqli php-dom php-gd php-zip php-sodium php-process -y
~~~

- バージョンを確認します。「PHP 8.3.…」と表示されれば完了です。

~~~ bash
php -v
~~~

#### 3. Apache をインストールし、起動する
2 行目で、サーバーを再起動したときにも自動で起動するようにします。

~~~ bash
dnf install httpd -y
systemctl enable httpd.service
systemctl start httpd.service
~~~

#### 4. ファイアウォールで、Web のアクセスを許可する
※必要なセキュリティに合わせて、設定の内容を変更してください。

~~~ bash
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

#### 5. composer をインストールする

~~~ bash
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer
~~~

- Apache からも composer を実行できるように、SELinux のラベルを付け直します。

~~~ bash
restorecon /usr/local/bin/composer
~~~

- PHP（php-fpm）が composer を見つけられるようにします。設定ファイルを開き、`;env[PATH] = /usr/local/bin:/usr/bin:/bin` の行の頭の `;` を消して保存します。

~~~ bash
vi /etc/php-fpm.d/www.conf
~~~

- 確認します。「Composer version 2.…」のように、バージョンが表示されれば完了です。

~~~ bash
sudo -u apache /usr/local/bin/composer --version
~~~

※composer は、root ではなく、一般のユーザーか apache で実行してください。root で実行すると「Continue as root/super user [yes]?」と表示され、答えるまで止まります。

#### 6. PHP の設定値を変更する
Exment の推奨値（[サーバー設定](/ja/server?id=推奨設定)の「推奨設定」）を書いた設定ファイルを作成します。  
[PHP設定値変更](/ja/additional_php_ini)で説明しているメモリ使用量やタイムアウト時間などを変更する場合も、このファイルを修正してください。

~~~ bash
tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
EOF
~~~

#### 7. Exment の「public」フォルダーだけを公開する
Apache の設定ファイルを作成します。<span class="red bold">Web に公開するのは、Exment の `public` フォルダーだけです。</span>`exment` フォルダーを公開すると、パスワードの入った設定ファイル（.env）が、外から読める状態になります。

~~~ bash
tee /etc/httpd/conf.d/exment.conf <<'EOF'
<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
EOF
~~~

#### 8. （推奨）ログインユーザーを apache グループに追加する
ログインユーザーが、exment フォルダーの中のファイルを編集できるようになります。グループは、SSH で接続し直したあとに反映されます。  
※`(ログインユーザー名)` は、お使いのユーザー名に置き換えてください。

~~~ bash
usermod -aG apache (ログインユーザー名)
~~~

#### 9. （データベースが別のサーバーにある場合のみ）mysql コマンドをインストールする
Exment のバックアップなどで、`mysql` と `mysqldump` のコマンドを使います。MySQL を同じサーバーにインストールする場合は、この手順は不要です。

- MySQL のリポジトリを追加します。

~~~ bash
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y
~~~

- `mysql-community-client` が見つかることを確認します。

~~~ bash
dnf search mysql-community-client
~~~

- インストールします。

~~~ bash
dnf -y install mysql-community-client
~~~

「Error: Unable to find a match: mysql-community-client」と表示された場合は、次のコマンドを実行してから、もう一度インストールしてください。

~~~ bash
dnf -y module disable mysql
~~~

#### 10. Exment のファイルを配置する
最新の Exment をダウンロードして、展開します。  
※かんたんインストールの場合の手順です。手動インストールの場合は、[手動インストール](/ja/quickstart_manual)のページを参照して配置してください。

~~~ bash
cd /var/www
wget https://exment.net/downloads/ja/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

#### 11. ファイルの権限を設定する

- フォルダーの所有者を、Apache を動かすユーザー（apache）に変更します。

~~~ bash
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment
~~~

- Exment が書き込むフォルダーに、権限を付けます。インストールの方法に合わせて、**どちらか 1 つだけ**実行してください。  
ユーザー名とグループ名を聞かれます。`[apache]` と表示されているので、そのまま Enter を 2 回押します。

~~~ bash
# かんたんインストールの場合
php artisan exment:setup-dir --easy=1
~~~

~~~ bash
# 手動インストールの場合
php artisan exment:setup-dir
~~~

- Apache と PHP（php-fpm）を再起動します。

~~~ bash
systemctl restart php-fpm httpd
~~~

#### 12. SELinux の設定を追加する
SELinux は、Apache が書き込める場所や接続先を制限する、Linux のセキュリティ機能です。<span class="red bold">無効にする必要はありません。</span>Exment に必要な許可だけを追加します。  
※`getenforce` の結果が「Disabled」の場合、この手順は不要です。

- 設定に使うコマンドをインストールします。

~~~ bash
dnf install -y policycoreutils-python-utils
~~~

- Exment がいつも書き込む 2 つのフォルダーに、書き込みを許可します。ログ・添付ファイル・プラグインなどの保存に必要です。

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"
~~~

- （かんたんインストールの場合のみ）インストールの間だけ書き込む場所を許可します。終わったら、手順 14 で元に戻します。

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"
~~~

- ここまでの設定を、ファイルに反映します。

~~~ bash
restorecon -R /var/www/exment
~~~

- データベースへの接続を許可します。データベースが同じサーバーにある場合も必要です。

~~~ bash
setsebool -P httpd_can_network_connect_db on
~~~

- （必要な場合のみ）Webhook や、トップページの「新着情報」など、https で外部に接続する機能を使う場合は、外部への接続も許可します。

~~~ bash
setsebool -P httpd_can_network_connect on
~~~

#### 13. ブラウザーで、初期インストールを行う
手元の PC のブラウザーで `http://(サーバーの IP アドレス)/admin` を開きます。インストールの画面が表示されたら、[かんたんインストール](/ja/quickstart_easy)の手順で進めてください。`/admin` で開かないときは、付けずに開いてください。

#### 14. （かんたんインストールの場合のみ）権限を元に戻す
初期インストールが終わったら、次のコマンドを実行してください。インストールのときだけ必要な権限を、元に戻します。  
ここでも、ユーザー名とグループ名を聞かれます。そのまま Enter を 2 回押します。

~~~ bash
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1
~~~

SELinux の許可のうち、インストールの間だけ必要なものも外します。

~~~ bash
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※バックアップを画面からリストアするときは、手順 12 の「インストールの間だけ書き込む場所」の許可を、もう一度追加してください。

#### 15. 設定ファイルの権限を設定する
設定ファイル（`.env`）を、ほかの人が読めないようにします。

~~~ bash
chmod 640 /var/www/exment/.env
~~~

#### 16. タスクスケジュール（cron）を設定する
通知や自動バックアップは、cron を設定しないと動きません。[タスクスケジュール](/ja/additional_task_schedule)のページを参照して、設定してください。

## うまくいかないとき

| 状態 | 確認すること |
| --- | --- |
| ブラウザーで開いても、応答がない | 手順 4 のファイアウォールの設定。クラウドのサーバーでは、クラウド側の設定（AWS のセキュリティグループなど）でも、80 番ポートを許可します |
| Exment ではなく、Apache のテストページが表示される | 手順 7 の設定ファイルの内容と、作成したあとに `systemctl restart httpd` を実行したか |
| 「Permission denied」や、.env に書き込めないというエラーが出る | 手順 11 の権限と、手順 12 の SELinux の設定 |
| 「composer のインストールを確認できませんでした」と表示される | 手順 5 の `restorecon` と、www.conf の `env[PATH]` の設定。直したあとに `systemctl restart php-fpm` を実行します |
| `php -v` のバージョンが 8.3 ではない | 手順 2 の「PHP 8.3 を使うように切り替えます」からやり直します |
| データベースに接続できない | ホスト名・ポート・ユーザーの権限と、手順 12 の `setsebool` の設定。データベースが MariaDB の場合は、種類に「MariaDB」を選択します |

このほかのエラーは、[トラブルシューティング](/ja/troubleshooting)をご覧ください。
