# XAMPPによる環境構築（Mac）
XAMPP を使用して、Mac に Exment の実行環境を構築する手順です。  
XAMPP は、PHP・Apache・MySQL を一括でインストールできるソフトウェアです。開発用の環境を一から構築する場合におすすめです。

## 注意点
- **XAMPPでのインストールは、開発・検証としてのみご利用ください。本番環境としては利用しないことをおすすめします。** 

## インストール手順
次の順序で進めます。

1. XAMPP をインストールし、Apache と MySQL を起動する
2. mysql コマンドを使用できるようにする（環境変数）
3. データベースを作成する
4. Exment 用の URL を設定する（サブドメイン設定）
5. Exment をインストールする

<figure class="dg" data-dg="xm_flow" role="group" aria-label="XAMPP で環境を作る順番">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>XAMPP の<wbr>インストール</b><small>Apache と MySQL を起動する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>mysql コマンドの<wbr>設定</b><small>~/.zprofile に追加する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>データベースの<wbr>作成</b><small>phpMyAdmin の画面で</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>Exment 用の URL の設定</b><small>サブドメイン設定</small><small>http://exment.localapp で開く</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment のインストール</b><small>データベースの種類は MariaDB</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">XAMPP は、<wbr>Mac で試すための環境です。<wbr>本番環境では使用しません</figcaption>
</figure>

### XAMPPインストール手順
1. 次のサイトから、XAMPP をダウンロードします。  
[XAMPPダウンロード](https://www.apachefriends.org/jp/download.html)  

2. 「OS X向けXAMPP」の中から「PHP8.3」か「PHP8.4」のものを選択し、ダウンロードしてください。**「PHP8.5」以上は選ばないでください。Exment 7.3 はインストールできません**（PHP 8.2〜8.4 で動きます）。  

![XAMPPインストール画面](img/xampp_mac/xampp_mac1.png)

3. XAMPP のインストールを進めます。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac2.png)

4. コンポーネントの選択画面では、両方にチェックを付けて Next をクリックします。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac3.png)

5. 以降は画面の指示に従って Next をクリックし、インストールを完了します。

6. インストールが完了すると、LaunchPad の XAMPP（その他）に manager-osx というアプリが追加されます。このアプリから XAMPP を起動できます。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac4.png)

7. XAMPP を起動したら、Manage Servers をクリックします。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac5.png)

8. MySQL と Apache の Start ボタンをクリックし、Status を Running にします。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac6.png)


#### 【注意点】
- OS を再起動した場合は、再度 XAMPP コントロールパネルを起動し、Apache を起動し直す必要があります。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac8.png)

### 環境変数追加
ターミナルから mysql を実行するには、ターミナルの設定ファイルに Path を追記します。  
macOS Catalina（10.15）以降の標準のシェルは zsh なので、設定ファイルは ~/.zprofile です。bash を使っている場合は、~/.bash_profile に同じ行を追記してください。

1. 次のコマンドで、~/.zprofile を開きます。

~~~
vi ~/.zprofile
~~~

2. キーボードの i キーを押して、入力モード（左下に INSERT と表示されます）に切り替えます。次に、以下のように Path を入力します。

~~~
export PATH="/Applications/XAMPP/xamppfiles/bin:$PATH"
~~~
![XAMPPインストール画面](img/xampp_mac/mysql_mac1.png)

3. キーボードの Esc キーを押してから :wq と入力し、保存して閉じます。  
![XAMPPインストール画面](img/xampp_mac/mysql_mac2.png)

4. 最後に、次のコマンドで ~/.zprofile を読み込み、Path を反映します。

~~~
source ~/.zprofile
~~~

#### データベースを作成
1. XAMPP コントロールパネルを起動したあと、Web ブラウザーで次の URL を開き、phpMyadmin にアクセスします。

http://localhost/phpmyadmin/index.php  


2. 左のメニューの「新規作成」をクリックします。  
![MySQL環境変数](img/xampp_mac/phpmyadmin1.png)

3. 「データベースを作成する」の行で、任意のデータベース名を英数字で入力し、「作成」をクリックします。  
![MySQL環境変数](img/xampp_mac/phpmyadmin2.png)

以上で、データベースが作成されました。

### サブドメイン設定
標準の設定では、"/Applications/XAMPP/htdocs"フォルダーに Exment のプロジェクトファイルを配置すると、Exment を使用できます。  
しかし、この状態では、たとえば[http://localhost/exment/.env](http://localhost/exment/.env)の URL を開くと、データベースの情報を含む設定ファイルが画面に表示されてしまうなど、重大な問題があります。  
そのため、この問題を防ぐための設定を強くおすすめします。次の手順で設定してください。

<figure class="dg" data-dg="xm_folder" role="group" aria-label="Exment のフォルダーを置く場所">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>よい置き方</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>local/exment</b><small>公開されるのは、中の public フォルダーだけ</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>設定ファイルは、ブラウザーから見えない</b><small>http://exment.localapp で開く</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>よくない置き方</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>htdocs/exment</b><small>フォルダーの中身が、全部公開される</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>設定ファイルが、ブラウザーで見えてしまう</b><small>データベースの情報が入っている（.env）</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment は htdocs の外に置いて、<wbr>public フォルダーだけを公開します</figcaption>
</figure>

1. 「/Applications/XAMPP」フォルダーに、「local」フォルダーを作成します。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac9.png)

2. "/Applications/XAMPP/xamppfiles/etc/extra/httpd-xampp.conf"を開きます。

3. ファイルの末尾に、次の記述を追加します。**※DocumentRootの末尾に「/public」が必要になります**  

~~~
<VirtualHost *:80>
    DocumentRoot "/Applications/XAMPP/xamppfiles/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "/Applications/XAMPP/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "/Applications/XAMPP/local/exment/public">
  AllowOverride All
  Require all granted
</Directory>  
~~~

4. "/Applications/XAMPP/xamppfiles/etc/httpd.conf"を開き、次の記述を検索します。

~~~
User daemon
Group daemon
</IfModule>
~~~

この記述を、次のように変更します。

~~~
User (Macのログインユーザー名)
Group daemon
</IfModule>
~~~


5. "/etc/hosts"を編集します。  
ターミナルで、次のコマンドを入力します。  
※パスワードの入力を求められた場合は、ログインユーザーのパスワードを入力してください

~~~
sudo vi /etc/hosts
~~~

hosts ファイルに、次の項目を追加してください。

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

6. XAMPP コントロールパネルで、Apache を再起動します。  
![XAMPPインストール画面](img/xampp_mac/xampp_mac8.png)

### Exmentインストール
Exment の[インストール手順](/ja/quickstart)に従って、Exment をインストールします。  
Exment は、通常"/Applications/XAMPP/local"フォルダーの中にインストールします。  
ここでは、"/Applications/XAMPP/local/exment"フォルダーにインストールしたものとして説明します。  

- インストールの途中で、データベースの設定を入力する画面が表示されます。次のように入力してください。
    - データベース種類：MariaDB
    - ホスト名：127.0.0.1
    - ポート：3306
    - データベース：（上記で作成したデータベース名）
    - ユーザー名：root
    - パスワード：(空欄)

