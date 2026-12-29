# XAMPPによる環境構築（Windows）
XAMPP を使用して、Windows のパソコンに Exment の動作環境を構築する手順です。  
XAMPP は、PHP・Apache・MySQL を一括でインストールできるソフトウェアです。開発用の環境を一から構築する場合におすすめします。

## 注意点
- **XAMPP を使用したインストールは、開発・検証用途にのみご利用ください。本番環境での利用はおすすめしません。** 

## インストール手順
次の順序で進めます。

1. XAMPP をインストールし、Apache と MySQL を起動する
2. mysql コマンドを使用できるようにする（環境変数）
3. データベースを作成する
4. Exment 用の URL を設定する（サブドメイン設定）
5. Exment をインストールする

<figure class="dg" data-dg="xw_flow" role="group" aria-label="XAMPP で環境を作る順番">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>XAMPP の<wbr>インストール</b><small>Apache と MySQL を起動する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>mysql コマンドの<wbr>設定</b><small>環境変数の Path に追加する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>データベースの<wbr>作成</b><small>phpMyAdmin の画面で</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>Exment 用の URL の設定</b><small>サブドメイン設定</small><small>http://exment.localapp で開く</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment のインストール</b><small>データベースの種類は MariaDB</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">XAMPP は、<wbr>Windows のパソコンで試すための環境です。<wbr>本番環境では使用しません</figcaption>
</figure>

### XAMPPインストール手順
1. 次のサイトから、XAMPP をダウンロードします。  
[XAMPPダウンロード](https://www.apachefriends.org/jp/download.html)

2. 「PHP8.3」か「PHP8.4」のバージョンを選択してダウンロードしてください。**「PHP8.5」以上は選ばないでください。Exment 7.3 はインストールできません**（PHP 8.2〜8.4 で動きます）。  
![XAMPPインストール画面](img/xampp/xampp_win.png)

3. XAMPP のインストールを進めます。  
![XAMPPインストール画面](img/xampp/xampp1.png)

4. 途中で、XAMPP のコンポーネントを選択する画面が表示されます。Apache と MySQL を選択します。  
「phpMyAdmin」にもチェックを付けます。  
※それ以外は任意で選択してください  
その後、「Next」をクリックします。  
![XAMPPインストール画面](img/xampp/xampp2.png)

5. 以降は画面の指示に従って進め、インストールを完了させます。

6. インストールが完了したら、XAMPP コントロールパネルを起動します。  
![XAMPPインストール画面](img/xampp/xampp3.png)

7. 上部にある「Apache」と「MySQL」の行の「Start」をクリックします。  
![XAMPPインストール画面](img/xampp/xampp4.png)

8. ファイアウォールの設定画面が表示された場合は、「許可」をクリックします。  
![XAMPPインストール画面](img/xampp/xampp5.png)

9. これで Apache が起動します。  
![XAMPPインストール画面](img/xampp/xampp6.png)

#### 【注意点】
- OS を再起動した場合は、もう一度 XAMPP コントロールパネルを起動し、Apache を起動し直す必要があります。


### 環境変数追加
コマンドプロンプトから mysql を実行するには、環境変数にパスを通す必要があります。

1. エクスプローラーで「PC」を右クリックし、「プロパティ」をクリックします。  
![MySQL環境変数](img/xampp/mysql_command1.png)

2. 「システムの詳細設定」をクリックします。  
![MySQL環境変数](img/xampp/mysql_command2.png)

3. 「環境変数」をクリックします。  
![MySQL環境変数](img/xampp/mysql_command3.png)

4. 「ユーザー環境変数」の「Path」をクリックし、「編集」をクリックします。  
![MySQL環境変数](img/xampp/mysql_command4.png)

5. 「新規」をクリックし、次の行を追加します。

~~~
C:\xampp\mysql\bin  
~~~

![MySQL環境変数](img/xampp/mysql_command5.png)

6. 入力が終わったら、開いているダイアログをすべて「OK」で閉じます。

##### XAMPP配下のMysqlを実行する場合
- XAMPP 配下の MySQL を実行する場合は、[Exmentインストール](#exmentインストール)の手順で、実行ファイルがあるフォルダーのパスを Exment のルートディレクトリにある .env に追加してください。

~~~
#例  
EXMENT_MYSQL_BIN_DIR="C:/xampp/mysql/bin"
~~~

#### データベースを作成
1. XAMPP コントロールパネルを起動し、「MySQL」行の「Admin」をクリックします。  
![MySQL環境変数](img/xampp/phpmyadmin0.png)

2. 左のメニューの「新規作成」をクリックします。  
![MySQL環境変数](img/xampp/phpmyadmin1.png)

3. 「データベースを作成する」行で、任意のデータベース名を英数字で入力し、「作成」をクリックします。  
![MySQL環境変数](img/xampp/phpmyadmin2.png)

これで、データベースが作成されました。


### サブドメイン設定
通常の設定では、"C:\xampp\htdocs" フォルダーの中に Exment のプロジェクトファイルを配置すると、Exment を使用できます。  
しかし、そのままでは、たとえば [http://localhost/exment/.env](http://localhost/exment/.env) の URL にアクセスすると、データベースの情報を含む設定ファイルが画面に表示されてしまうなど、重大な問題があります。  
そのため、この問題を防ぐための設定を強くおすすめします。次の手順で設定してください。

<figure class="dg" data-dg="xw_folder" role="group" aria-label="Exment のフォルダーを置く場所">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>よい置き方</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\xampp\local\<wbr>exment</b><small>公開されるのは、中の public フォルダーだけ</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>設定ファイルは、ブラウザーから見えない</b><small>http://exment.localapp で開く</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>よくない置き方</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\xampp\htdocs\<wbr>exment</b><small>フォルダーの中身が、全部公開される</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>設定ファイルが、ブラウザーで見えてしまう</b><small>データベースの情報が入っている（.env）</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment は htdocs の外に置いて、<wbr>public フォルダーだけを公開します</figcaption>
</figure>

1. フォルダー「C:\xampp」の中に、フォルダー「local」を作成します。  
![サブドメイン設定](img/xampp/subdomain1.png)

2. "C:\xampp\apache\conf\extra\httpd-vhosts.conf" を開きます。

3. ファイルの末尾に、次の記述を追加します。**※DocumentRoot の末尾に「/public」が必要です**  

~~~
<VirtualHost *:80>
    DocumentRoot "C:/xampp/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "C:/xampp/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "C:\xampp\local\exment\public">
  Allow from all
  AllowOverride All
  Require all granted
</Directory>
~~~

4. "C:\WINDOWS\system32\drivers\etc\hosts" を開き、次のように編集します。  
※このファイルは直接編集できません。デスクトップなどにコピーして編集した後、元の場所に上書きしてください。  

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

5. XAMPP コントロールパネルで Apache を再起動します。「Apache」行の「Stop」ボタンをクリックした後、もう一度「Start」をクリックしてください。  
![XAMPPインストール画面](img/xampp/xampp7.png)

6. これで、次の URL で Exment にアクセスできるようになります。  
`http://exment.localapp`

### Exmentインストール
Exment の[インストール手順](/ja/quickstart)に従って、Exment をインストールします。  
Exment は、通常 "C:\xampp\local" フォルダーの中にインストールします。  
ここでは、"C:\xampp\local\exment" フォルダーの中にインストールしたものとします。  

- インストールの途中で、データベースの設定を入力する画面が表示されます。次のように入力してください。
    - データベース種類：MariaDB
    - ホスト名：127.0.0.1
    - ポート：3306
    - データベース：（上記で作成したデータベース名）
    - ユーザー名：root
    - パスワード：(空欄)

### 設定のキャッシュを作成する（おすすめ）
Windows の XAMPP では、設定のキャッシュがないと、多くのアクセスが同時に来たときに、まれにエラー（500）が表示されることがあります。PHP をスレッドで動かす環境（Windows の Apache）では、同時に多くのアクセスが来たとき、まれに設定の読み込みが混ざるためです。キャッシュがあれば起きません。インストールのあとと、Exment をアップデートするたびに、次の手順で設定のキャッシュを作成することをおすすめします。

1. XAMPP コントロールパネルの「Shell」ボタンをクリックして、コマンド画面を開きます。
2. 次のコマンドを実行します。

~~~
cd C:\xampp\local\exment
php artisan config:cache
~~~

- `.env` を変更したときは、もう一度 `php artisan config:cache` を実行してください。実行するまで、変更は反映されません。
- Exment の画面やコマンドが `.env` を書き換えたとき（セキュリティチェックの「修正」ボタンなど）は、キャッシュが自動で削除されます。変更はすぐに反映されますが、上のエラーがまた表示されることがあるため、もう一度 `php artisan config:cache` を実行してください。
- 元に戻す（キャッシュを削除する）ときは、同じフォルダーで `php artisan config:clear` を実行します。
- 自作のプラグインが `env()` をじかに使っているときは、キャッシュを作ると動かなくなることがあります。そのときは `php artisan config:clear` で元に戻してください（プラグインでは [`config()` を使います](/ja/plugin_quickstart?id=plugin-env)）。
- <span class="red bold">キャッシュのファイル（`bootstrap/cache/config.php`）には、`.env` の値（パスワードや鍵）が入ります。公開の場所に置いたり、人に渡したりしないでください。</span>

## PHPバージョンアップ時の対応
PHP のバージョンを変更する場合は、次の手順で行ってください。

- バージョンアップの作業中は、Exment にアクセスできません。
- 以下は、PHP 8.2 から PHP 8.3 へバージョンアップする手順の例です。XAMPP 全体はアップデートせず、PHP だけを置き換えます。
- 環境、導入時期、バージョン、インストール方法によって、手順が異なる場合があります。

1. 作業の準備として、Apache と MySQL を停止し、XAMPP コントロールパネルを終了します。

2. 現在使用している XAMPP の PHP フォルダー（既定は C:\xampp\php）と Apache フォルダー（既定は C:\xampp\apache）をバックアップします。フォルダー名の変更や別の場所へのコピーなど、方法は問いません。

3. 新しい XAMPP を、ZIP 形式でダウンロードします。  

   1. [XAMPPダウンロード](https://www.apachefriends.org/jp/download.html) にアクセスします
   2. OS と使用する PHP のバージョンに合ったファイルをダウンロードします。  
      > その際、installer.exe ではなく zip ファイルを選択してください。（解凍できる環境があれば 7z ファイルでもかまいません）
      ![XAMPPダウンロード画面](img/xampp/xampp8.png)

   3. ZIP ファイルを解凍し、展開されたフォルダーの直下にある PHP フォルダーと Apache フォルダーを XAMPP 配下にコピーします。  

4. 必要に応じて、php.ini ファイルを修正します。  
※元の ini ファイルを変更していた場合は、新しい ini ファイルにも同じ変更が必要です。バックアップした php.ini と新しい php.ini を比較し、設定値などを追加してください。  
※Apache のフォルダーも入れかわるため、バックアップした `apache\conf\extra\httpd-vhosts.conf` の内容（上の「サブドメイン設定」で足した行）も、新しいファイルにコピーしてください。コピーしないと、Exment が開かなくなります。  

5. XAMPP コントロールパネルを起動します。

6. Apache の「Config」ボタンをクリックし、プルダウンから「Apache(httpd-xampp.conf)」を選択します。  
   ※手順 6 と 7 は、PHP 7 から PHP 8 に変えるときだけ行います。PHP 8.2 から PHP 8.3 のように、PHP 8 どうしで変えるときは、手順 8 に進んでください。  
   ![XAMPP選択画面](img/xampp/xampp9.png)

7. httpd-xampp.conf を編集します。 
   1. 最初に、"php7_module" をすべて "php_module" に置き換えてください。
   2. 次に、残りの "php7" をすべて "php8" に置き換えてください。
   ![httpd-xampp.conf編集画面](img/xampp/xampp10.png)

8. 「Shell」ボタンをクリックしてコマンド画面を開き、PHP のバージョンが新しくなったことを確認します。

~~~
php -v
~~~

9. 「Apache」と「MySQL」の行の「Start」をクリックします。  

   > 「Apache」の「Start」時にエラーが発生することがあります。  
   その場合は、同じ行の右側にある「Logs」→「Apache(error.log)」を開いてください。  
   ログの最新行に「PHP Warning: 'vcruntime140.dll'...」と出力されている場合は、「Visual C++ 再頒布可能パッケージ」をインストールする必要があります。  
   [Microsoftのダウンロードサイト](https://visualstudio.microsoft.com/ja/downloads/) にアクセスし、一番下までスクロールして「その他の Tools、Frameworks、そして Redistributables」を開きます。	  
   「Microsoft Visual C++ Redistributable for Visual Studio 2022」のダウンロードボタンをクリックし、入手したインストーラーを実行してください。  
