# レンタルサーバーによる環境構築
レンタルサーバーに Exment をインストールする手順です。手軽に環境を構築して運用したい場合に適しています。  
Xserver と、さくらインターネットの手順を説明します。

> SSH を使わず、ファイルを 1 つアップロードするだけでインストールする場合は、[かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)をご覧ください。

| お使いのサーバー | 参照先 |
|---|---|
| Xserver | [Xserverの場合](/ja/install_rental?id=xserverの場合) |
| さくらインターネット | [さくらインターネットの場合](/ja/install_rental?id=さくらインターネットの場合) |

どちらの場合も、おおまかな流れは同じです。

1. Exment 用の MySQL データベースを作成する
2. SSH でサーバーに接続し、composer をインストールする
3. Web に公開されないフォルダーに、Exment をインストールする
4. Exment の「public」フォルダーだけを、Web に公開する
5. ブラウザーで、[初期データのインストール](/ja/quickstart_easy?id=初期データのインストール)を行う
6. タスクスケジュール（cron）を設定する

<figure class="dg" data-dg="rental_shape" role="group" aria-label="レンタルサーバーに入れたときの、でき上がりの形">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>使う人の PC・スマホ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>レンタルサーバー</div>
<div class="dg-node c-green main"><i class="dg-i i-globe"></i><div class="dg-t"><b>公開するフォルダー</b><small>public_html や www の中</small><small>見せるのは Exment の public だけ</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-lock"></i><div class="dg-t"><b>公開しないフォルダー</b><small>Exment の本体・設定・添付ファイル</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>データベース</b><small>サーバーの管理画面で作る</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">インターネットから<wbr>見えるのは public フォルダーだけ。<wbr>パスワードの<wbr>入った設定は、<wbr>公開しない<wbr>フォルダーに<wbr>置く</figcaption>
</figure>

## レンタルサーバーで構築を行う際の注意点
- Exment には、次の環境が必要です。
    1. PHP 8.2〜8.4（<span class="red">PHP 8.2 のセキュリティサポートは、2026 年 12 月 31 日に終了しました。</span>今後の大きなバージョンでは、PHP 8.3 以上が必要になる予定です。新しくサーバーを用意するときは、PHP 8.3 以上を選んでください。レンタルサーバーの管理画面で PHP 8.3 以上を選べるかも、事前にご確認ください）
    1. MySQL 8.0以上(推奨：8.4)  
    または MariaDB 10.11以上  
  <span class="red">特に MySQL のバージョンは、レンタルサーバーによっては条件を満たしていない場合があります。  
  お使いのレンタルサーバーが条件を満たしているか、事前にご確認ください。</span>

- レンタルサーバーでは、Web に公開されるフォルダーがあらかじめ決められています（/home/username/www や、 /public_html など）。  
<span class="red bold big">このフォルダーの直下に、Exment をインストールしたフォルダーをそのまま配置しないでください。データベースの設定値や、メールのパスワードなどが記載された設定ファイルが外部に公開され、致命的な情報流出につながります。</span>  
このページの手順では、公開が必要なフォルダーだけを Web に公開します。必ずこの手順に従ってください。

- レンタルサーバーでは、SSH で接続したあと、composer をインストールしてから Exment をインストールします。

- レンタルサーバーの環境や、サーバー側のバージョンなどによっては、このページの手順で正常に設定できない場合があります。

- このページでは、Exment をレンタルサーバーで動かすための手順のみを説明します。  
SSH、データベースの作成、Linux のコマンドなど、一般的な IT の知識については説明を省略しています。ご了承ください。

## レンタルサーバーによるインストール手順

### Xserverの場合
※X10プランで動作確認を行っています。

**(1) MySQL データベースを作成する**

あらかじめ、Exment 用の**空の** MySQL データベースを作成しておきます。サーバーパネルの「MySQL設定」で、データベースとユーザーを作り、ユーザーにデータベースのアクセス権を付けます。

次の 4 つを控えておきます。手順 (6) のインストールの画面で入れます。

| 控えるもの | 例 |
|---|---|
| ホスト名 | 「MySQL設定」に出ている名前 |
| データベース名 | 作ったデータベースの名前 |
| ユーザー名 | 作ったユーザーの名前 |
| パスワード | ユーザーを作るときに決めたもの |

**(2) コマンドで使う PHP のバージョンを、管理画面に合わせる**

Xserver では、管理画面で設定した PHP のバージョンと、SSH で接続してコマンドを実行するときの PHP のバージョンが、異なる場合があります。  
そのため、コマンドで使う PHP のバージョンを設定します。

1. Xserver の管理画面で、「PHP Ver.切替」をクリックします。  
続けて、対象のドメインを選択します。  
![Xserver設定](img/install/install_xserver2.png)  
![Xserver設定](img/install/install_xserver3.png)  

2. 「PHPバージョン切替」に現在のバージョンが表示されているので、控えておきます。  
![Xserver設定](img/install/install_xserver4.png)  

3. SSH で Xserver に接続します。

4. 次のコマンドで、Xserver にインストールされている PHP を確認します。  
結果の中から、控えておいたバージョンの PHP のパスをコピーします。次の例の `8.3.x` は、実際に表示された番号に読みかえてください。

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php ←今回の例ではこちら
~~~

5. フォルダーを作成し、PHP へのシンボリックリンク（別の場所にあるファイルを指す、ショートカットのようなもの）を作成します。

~~~
mkdir -p $HOME/bin
ln -s /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

6. .bashrc ファイルに 1 行足して、この PHP にパスを通します。

~~~ bash
## ファイルの最後に改行がないときだけ、先に改行を入れる
[ -z "$(tail -c1 ~/.bashrc)" ] || echo >> ~/.bashrc

## ファイルの最後に 1 行足す
echo 'export PATH=$HOME/bin:$PATH' >> ~/.bashrc

## 修正を反映させる
source ~/.bashrc
~~~

7. PHP のバージョンを確認します。管理画面に表示されているバージョンになっていれば完了です。

~~~ bash
php --version
~~~

**(3) composer をインストールする**

~~~ bash
cd ~
curl -sS https://getcomposer.org/installer | php -- --install-dir=$HOME/bin/
## 名前変更
mv $HOME/bin/composer.phar $HOME/bin/composer
## 確認
composer --version
# 「Composer version 2.…」のように、バージョンが表示されれば完了です
~~~

**(4) Exment をインストールする**

<span class="red bold big">「$HOME/(ドメイン名)/public_html」フォルダーの直下には、決してインストールしないでください。データベースの設定値や、メールのパスワードなどが記載された設定ファイルが外部に公開され、致命的な情報流出につながります。</span>  
ここでは、「$HOME/(ドメイン名)/laravel」フォルダーを作成し、その中に Exment をインストールします。

~~~ bash
cd ~/(ドメイン名)
mkdir laravel
cd laravel
wget https://exment.net/downloads/ja/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(5) public フォルダーだけを公開する**

「$HOME/(ドメイン名)/public_html」を、先ほど作成した「$HOME/(ドメイン名)/laravel/exment/public」フォルダーへのシンボリックリンクに置き換えます。  
これにより、Laravel の本体や設定値を Web に公開されるフォルダーの外に置いたまま、public フォルダーだけを public_html として公開できます。

<span class="red bold">すでにホームページなどを公開しているドメインでは、今のページが表示されなくなります。</span>先に「public_html」の中を確かめ、必要なファイルを手元に保存してください。次のコマンドは、今の「public_html」を消さずに、「public_html_old」という名前で残します。

~~~ bash
## 今のpublic_htmlの名前を変えて残す
mv $HOME/(ドメイン名)/public_html $HOME/(ドメイン名)/public_html_old
ln -s $HOME/(ドメイン名)/laravel/exment/public $HOME/(ドメイン名)/public_html
~~~

元のページに戻すときは、次のコマンドを実行します。1 行目で消えるのはリンクだけで、Exment のファイルは残ります。

~~~ bash
unlink $HOME/(ドメイン名)/public_html
mv $HOME/(ドメイン名)/public_html_old $HOME/(ドメイン名)/public_html
~~~

**(6) インストールを進める**

これで、Exment にアクセスする準備ができました。  
ブラウザーでサイトを開き、[かんたんインストールの「初期データのインストール」](/ja/quickstart_easy?id=初期データのインストール)の手順で進めてください。  
<span class="red bold">データベースの種類は「MariaDB」を選んでください。</span>Xserver のデータベースは MariaDB です。「MySQL」を選ぶと「お使いのデータベースはMariaDBですが…」と出て止まります。  
※はじめてインストールするときは、サイトの URL の末尾に「/admin」を付けて開きます。「/admin」で開かないときは、付けずに開いてください。インストールのあとの URL は、インストール画面の「URL の頭に付ける値」で決まります（空のときは「/admin」なし）。  


**(7) タスクスケジュール（cron）を設定する**

通知や自動バックアップは、cron を設定しないと動きません。インストールのあとで、必ず設定してください。

Xserver では、Web で使われる PHP（管理画面の「PHP Ver.切替」で選択した PHP）と、SSH や cron で `php` を実行したときの PHP が<span class="red bold">異なります</span>。

- SSH で `php` を実行すると、`~/bin/php`（上の手順でリンクした PHP）が動作します。リンクしていない場合は、サーバー標準の PHP（古いバージョンの場合があります）が動作します。
- cron は `~/.bashrc` を読み込みません。`php` とだけ指定すると、サーバー標準の PHP（8.0 など）が動作するため、Exment は動きません。

そのため、artisan コマンドと cron では、**管理画面と同じバージョンの PHP を、フルパスで**指定してください。

- 例（PHP 8.3 の場合）：`/usr/bin/php8.3`、または上の `find` で確認した `/opt/php-8.3.x/bin/php`
- 管理画面で PHP のバージョンを変更した場合は、`~/bin/php` のリンクと cron のパスも、同じバージョンに変更します。

[タスクスケジュール](/ja/additional_task_schedule)は、Xserver の管理画面の「Cron設定」で、次のように設定します（`(サーバーID)` と `(ドメイン名)` は、お使いの環境に合わせて置き換えてください）。

~~~
* * * * * cd /home/(サーバーID)/(ドメイン名)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1
~~~

キュー（[通知処理の遅延実行](/ja/additional_queue)）については、レンタルサーバーでは常駐するワーカーを起動できません。`.env` の `QUEUE_CONNECTION` は `sync`（インストール時の値）のままにしてください。`database` にする場合は、cron で毎分、たまったジョブを処理します。

~~~
* * * * * cd /home/(サーバーID)/(ドメイン名)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
~~~


#### PHPバージョンアップ時の対応
PHP のバージョンを変更する場合は、次の手順で行ってください。

- バージョンアップの作業中は、Exment にアクセスできなくなります。
- 以下は、PHP 8.2 から PHP 8.3 へ変更する場合の例です。
- 環境や導入した時期、バージョンやインストールの方法によって、手順が異なる場合があります。

1. Xserver の管理画面で、「PHP Ver.切替」をクリックします。  
続けて、対象のドメインを選択します。

2. 「PHPバージョン切替」で新しいバージョンを選択し、「変更」をクリックします。  
![Xserver設定](img/install/install_xserver6.png)  

3. SSH で Xserver に接続します。

4. 次のコマンドで、現在の PHP のバージョンを確認します。  
（この時点では、古いバージョンが表示されます。）

~~~ 
php --version
~~~

5. 「PHPバージョン切替」で選択したバージョンのパスを確認します。

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php  ←今回の例ではこちら
~~~

6. PHP へのシンボリックリンクを、確認したパスに付けかえます。

~~~
ln -sfn /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

7. PHP のバージョンを確認します。新しいバージョンになっていれば完了です。cron に書いた PHP のパスも、新しいバージョンに変えてください。

~~~ 
php --version
~~~

### さくらインターネットの場合
※スタンダードプランで動作確認を行っています。  
※さくらインターネットでは、「composer」の実行が途中で停止する場合があります。  
そのため、「nice -n 20 composer」のように、「nice -n 20」を付けて実行します。  
※Exment 7.3 までは、Exment のフォルダーで `composer update`・`composer install`・`composer require` を実行するときに、`--ignore-platform-req=ext-sodium` も付けます（例：`nice -n 20 composer update --ignore-platform-req=ext-sodium`）。さくらのレンタルサーバの PHP には sodium 拡張機能がないためです。  

**(1) MySQL データベースを作成する**

あらかじめ、Exment 用の**空の** MySQL データベースを作成しておきます。コントロールパネルの「データベース」→「新規追加」で作ります（文字コードは utf8mb4）。

次の 4 つを控えておきます。手順 (7) のインストールの画面で入れます。

| 控えるもの | 例 |
|---|---|
| ホスト名 | 一覧に出ている `mysqlNNN.db.sakura.ne.jp` |
| データベース名 | 作ったデータベースの名前 |
| ユーザー名 | アカウント名 |
| パスワード | データベースを作るときに決めたもの |

**(2) 公開フォルダーを変更する**

1. さくらインターネットの管理メニューの「ドメイン/SSL設定」で、変更するドメインを選択します。  
![さくらインターネット設定](img/install/install_rental1.png)  

2. 「マルチドメインの対象のフォルダ」で、指定フォルダーを変更します。ここでは「/exment」とします。  
![さくらインターネット設定](img/install/install_rental2.png)  

**(3) SSH で接続し、シェルとパスを設定する**

1. お使いの ID とパスワードで、SSH で接続します。

2. シェルを変更します。

~~~
which bash
#  /usr/local/bin/bash

chsh -s /usr/local/bin/bash
# Password:  ## パスワード入力する
# chsh: user information updated
~~~

3. .bash_profile に 1 行足します。

~~~ bash
## .bash_profile がないときだけ、先に作る（.profile も読まれるようにする）
[ -f ~/.bash_profile ] || echo '[ -f ~/.profile ] && . ~/.profile' > ~/.bash_profile

## ファイルの最後に改行がないときだけ、先に改行を入れる
[ -z "$(tail -c1 ~/.bash_profile)" ] || echo >> ~/.bash_profile

## ファイルの最後に 1 行足す
echo 'export PATH=$PATH:$HOME/bin:$HOME/usr/local/bin' >> ~/.bash_profile
~~~

4. いったん SSH の接続を切断し、再度 SSH で接続します。

**(4) composer をインストールする**

~~~ bash
cd ~
mkdir -p usr/local/bin/
curl -sS https://getcomposer.org/installer | php -- --install-dir=usr/local/bin/
## 名前変更
mv usr/local/bin/composer.phar usr/local/bin/composer
## 確認
nice -n 20 composer --version
# 「Composer version 2.…」のように、バージョンが表示されれば完了です
~~~

**(5) Exment をインストールする**

<span class="red bold big">「$HOME/www/」フォルダーの直下には、決してインストールしないでください。データベースの設定値や、メールのパスワードなどが記載された設定ファイルが外部に公開され、致命的な情報流出につながります。</span>  
ここでは、「$HOME/laravel」フォルダーを作成し、その中に Exment をインストールします。

~~~ bash
cd ~
mkdir laravel
cd laravel
wget https://exment.net/downloads/ja/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(6) public フォルダーだけを公開する**

「$HOME/www/exment」を、先ほど作成した「$HOME/laravel/exment/public」フォルダーへのシンボリックリンクとして作成します。  
これにより、Laravel の本体や設定値を Web に公開されるフォルダーの外に置いたまま、public フォルダーだけを www フォルダーの中に配置できます。

~~~
ln -s $HOME/laravel/exment/public $HOME/www/exment
~~~

**(7) インストールを進める**

これで、Exment にアクセスする準備ができました。  
ブラウザーでサイトを開き、[かんたんインストールの「初期データのインストール」](/ja/quickstart_easy?id=初期データのインストール)の手順で進めてください。  
※はじめてインストールするときは、サイトの URL の末尾に「/admin」を付けて開きます。「/admin」で開かないときは、付けずに開いてください。インストールのあとの URL は、インストール画面の「URL の頭に付ける値」で決まります（空のときは「/admin」なし）。  


**(8) タスクスケジュール（cron）を設定する**

通知や自動バックアップは、cron を設定しないと動きません。[タスクスケジュール](/ja/additional_task_schedule)の「さくらインターネット」の例を見て、設定してください。  
さくらインターネットでは、SSH の `crontab` コマンドは使えません。コントロールパネルの「スクリプト」→「CRON設定」で登録します。

#### PHPバージョンアップ時の対応
PHP のバージョンを変更する場合は、次の手順で行ってください。

- バージョンアップの作業中は、Exment にアクセスできなくなります。
- 環境や導入した時期、バージョンやインストールの方法によって、手順が異なる場合があります。

1. さくらインターネットの管理画面で、「スクリプト設定」→「言語のバージョン設定」をクリックします。  
![さくらインターネット設定](img/install/install_sakura1.png)  

2. 「PHPのバージョン」で新しいバージョンを選択し、「保存」をクリックします。  
![さくらインターネット設定](img/install/install_sakura2.png)  

3. SSH でさくらインターネットのサーバーに接続します。

4. PHP のバージョンを確認します。新しいバージョンになっていれば完了です。

~~~ bash
php --version
~~~
