# Windows Server による環境構築
Windows Server の IIS（Windows に標準で搭載されている Web サーバー）に Exment をインストールする手順です。  
Web サーバーのインストールから始めて、新しい環境を一から構築します。

全体の流れは次のとおりです。

1. Webサーバー（IIS）をインストールする
2. PHP を準備する
3. MySQL をインストールする
4. IIS を準備する
5. Composer をインストールする
6. Exment をダウンロードして、実行の準備をする

<figure class="dg" data-dg="iis_flow" role="group" aria-label="Windows Server に入れる順番と、確かめ方">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>IIS の<wbr>インストール</b><small>確かめ方：http://localhost が開く</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-code"></i><div class="dg-t"><b>PHP の準備</b><small>確かめ方：php -v で、バージョンが出る</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>MySQL の<wbr>インストール</b><small>確かめ方：MySQL にログインできる</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">4</i><i class="dg-i i-gear"></i><div class="dg-t"><b>IIS の準備</b><small>URL Rewrite と、PHP のハンドラー マッピング</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Composer の<wbr>インストール</b><small>確かめ方：最後に Finish の画面が出る</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h main"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment の<wbr>インストール</b><small>確かめ方：インストールの画面が開く</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">1 つ終わるごとに、<wbr>確かめてから次へ進みます</figcaption>
</figure>

## 環境
このページの手順は、次の環境で検証しています。
- Windows Server 2019 Standard 日本語版
- IIS 10
- PHP 8.3.X
- MySQL 8.4.X

検証用に Windows 10 を使用する場合の違いは、該当する手順ごとに記載しています。

## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できないことがあります。ご了承ください。

- このページでは、Exment を Windows Server で動作させるための手順のみを説明しています。  
Windows Server の管理、データベースの作成、コマンドの操作など、一般的な IT の知識については説明していません。ご了承ください。

- **この手順には管理者権限が必要です。必要に応じて、コマンドプロンプト、PowerShell、実行ファイルを「管理者として実行」（またはユーザーアカウント制御で昇格）してください**。

## Windows Server によるインストール手順

> 作業を始める前に、Windows Server のエクスプローラーで、「ファイル名拡張子」を表示する設定にしておくことをおすすめします

### Webサーバー（IIS）のインストール

<figure class="dg" data-dg="iis_step1" role="group" aria-label="6 段のうち 1 段め" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>1 / 6　IIS</b>　<span style="opacity:.75">次は、PHP</span></div>
</figure>

サーバーで IIS の機能が有効になっていない場合は、最初に IIS の機能をインストールします。
1. サーバー マネージャーの \[管理\] から \[役割と機能の追加\] ウィザードを開きます  
   ![役割と機能の追加](img/iis/iis_s01.png)
2. \[インストールの種類\] で「役割ベースまたは機能ベースのインストール」を選択します。\[サーバーの選択\] で IIS をインストールするサーバー（通常は作業中のサーバー）を選択して進めます。
3. \[サーバーの役割\] では「Web サーバー(IIS)」を選択し、表示される機能の追加も行います  
   ![Webサーバーの追加](img/iis/iis_s02.png)
4. \[機能の選択\]・\[Web サーバーの役割 (IIS)\] の画面はそのまま次に進めます
5. \[役割サービスの選択\] で \[アプリケーション開発\] を展開し、「CGI」にチェックを入れて、次に進みます  
   ![CGIの追加](img/iis/iis_s03.png)  
   その他の役割（認証や圧縮など）は、必要に応じて追加してください（Exment の動作自体には必要ありません）
6. \[インストール オプションの確認\] で「インストール」をクリックし、インストールが完了するのを待ちます
7. インストールが完了したらブラウザー (Microsoft Edge など) を起動し、http://localhost にアクセスして IIS の既定のページが表示されることを確認します

> Windows 10 にインストールする場合は、\[コントロール パネル\] - \[プログラム\] -\[プログラムと機能\] - \[Windows の機能の有効化または無効化] で「インターネット インフォメーション サービス」を有効にし、\[アプリケーション開発機能\] で「CGI」を有効にしてください。

### PHP の準備

<figure class="dg" data-dg="iis_step2" role="group" aria-label="6 段のうち 2 段め" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>2 / 6　PHP</b>　<span style="opacity:.75">次は、MySQL</span></div>
</figure>

PHP をダウンロードしてインストールします
1. https://windows.php.net/downloads/releases/ を開きます（Windows 用の PHP の ZIP の一覧です）
2. `php-8.3.xx-nts-Win32-vs16-x64.zip` の ZIP ファイルをダウンロードします（Non Thread Safe のものです。「xx」は、一覧にある最新の番号です）。PHP 8.5 以上は選ばないでください。Exment 7.3 はインストールできません  
   > Windows 10 環境で 32 ビット版 Windows を使用している場合は、`php-8.3.xx-nts-Win32-vs16-x86.zip` をダウンロードしてください
3. ダウンロードした ZIP ファイルを右クリックしてプロパティを表示し、\[全般\] タブの\[セキュリティ\] にある「ブロックの解除」にチェックを入れて \[OK\] をクリックします  
   ![ブロックの解除](img/iis/iis_s04.png)
4. ZIP ファイルの内容を任意のフォルダー（例 C:\PHP）に展開します
5. PHP を実行するための環境変数を設定します  
   \[ファイル名を指定して実行\] で sysdm.cpl を実行し、\[システムのプロパティ\] を表示します
6. \[詳細設定\] タブで \[環境変数\] を開きます  
   ![システムのプロパティ](img/iis/iis_s05.png)
7. \[システム環境変数\] の一覧から変数名 "Path" の項目を見つけて選択します  
   ![環境変数](img/iis/iis_s06.png)
8. \[編集\] をクリックし、\[新規\] をクリックします  
   ![環境変数の編集](img/iis/iis_s07.png)
9.  PHP を展開したフォルダーのパス（例 C:\PHP）を入力して \[OK\] を3回クリックします  
    ![環境変数の入力](img/iis/iis_s08.png)
10. コマンドプロンプトで  
    ```
    set path
    ```
    を実行し、PHP のフォルダーにパスが通っていることを確認してください
11. PHP の設定ファイルを作成します  
    PHP を展開したフォルダー内の 「php.ini-production」ファイルをコピーして php.ini ファイルを作成します
12. php.ini ファイルを編集して保存します
    1.  "Paths and Directories" セクションの  
        ```
        ;extension_dir = "ext"
        ```
        を
        ```
        extension_dir = "C:\PHP\ext"
        ```
        に変更（"C:\PHP\ext" は、PHP を展開したフォルダーに合わせます。行頭の ; を取ってコメントを外します）
    2. "Dynamic Extension" セクションの
        ```
        ;extension=curl
        ;extension=gd
        ;extension=mbstring
        ;extension=openssl
        ;extension=pdo_mysql
        ;extension=sodium
        ;extension=zip
        ```
        を
        ```
        extension=curl
        extension=gd
        extension=mbstring
        extension=openssl
        extension=pdo_mysql
        extension=sodium
        extension=zip
        ```
        に変更 (行頭の ; を取ってコメントを外します)
    3.  "File Uploads" セクションの  
        ```
        ;upload_tmp_dir=
        ```
        を
        ```
        upload_tmp_dir = "C:\Temp"
        ```
        に変更 (行頭の ; を取ってコメントを外します)  
        ※指定したフォルダーは、ファイルをアップロードするときの一時的な保管場所になります。
    4. ファイルの末尾に、以下の記述を追加します。
        ```
        extension=php_fileinfo.dll
        ```
    5. 続けて、Exment の推奨値（[サーバー設定の「推奨設定」](/ja/server?id=推奨設定)）を追加します。
        ```
        memory_limit = 512M
        max_input_vars = 10000
        upload_max_filesize = 10M
        post_max_size = 10M
        max_file_uploads = 100
        max_execution_time = 180
        ```

13. コマンドプロンプトで以下のコマンドを実行し、PHP が動作することを確認します  
    ```
    php -v
    ```
    "PHP 8.x.x (cli)" のようにバージョンが表示されれば、PHP を実行できています

    Visual C++ 14.0 ランタイムが見つからないというエラーが表示される場合は、[最新のサポートされる Visual C++ のダウンロード
](https://learn.microsoft.com/ja-jp/cpp/windows/latest-supported-vc-redist) からVisual Studio 2015、2017 および 2019 用の Visual C++ 再頒布可能パッケージ (vc_redist.x64.exe) をダウンロード・インストールしてください  
    ![vc_redist](img/iis/VCredist_01.png)

### MySQL のインストール

<figure class="dg" data-dg="iis_step3" role="group" aria-label="6 段のうち 3 段め" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>3 / 6　MySQL</b>　<span style="opacity:.75">次は、IIS の準備</span></div>
</figure>

Exment で使用する MySQL をインストールし、初期設定を行います  
ここでは MySQL 8.4.X をインストールしています

1. [MySQL Community Downloads](https://dev.mysql.com/downloads/mysql/) のページにアクセスします
2. \[General Availability (GA) Releases\] をクリックします  
   ![MySQL Community Downloads](img/iis/iis_mysql01.png)
3. \[Select Version\] で "8.4.X" を選択し、\[Select Operating System\] で "Microsoft Windows" を選択し、\[Select OS Version\] で "Windows (x86, 64bit)" を選択します
   ![ダウンロードの選択](img/iis/iis_mysql02.png)  
   > Windows 10 環境で 32 ビット版 Windows を使用している場合は、\[Select OS Version\] で "Windows (x86, 32bit)" を選択してください
4. \[Other Downloads\] の "ZIP Archive" の欄の \[Download\] ボタンをクリックし、mysql-8.4.xx-winx64.zip ファイルをダウンロードします
   ![ダウンロード](img/iis/iis_mysql03.png)
5. \[Login Now or Sign Up for a free account.\] が表示されたら、一番下の \[No thanks, just start my download.\] をクリックします。ダウンロードが開始されます
6. ダウンロードした ZIP ファイルを右クリックしてプロパティを表示し、\[全般\] タブの\[セキュリティ\] にある「ブロックの解除」にチェックを入れて \[OK\] をクリックします  
7. ZIP ファイルの内容を任意のフォルダー（例 C:\MySQL）に展開します
8. 管理者コマンドプロンプトを起動し、ZIP ファイルを展開したフォルダー内の mysql-8.4.xx-winx64\bin フォルダーに移動します
   例：`cd C:\MySQL\mysql-8.4.xx-winx64\bin`
9.  以下のコマンドを実行して MySQL の初期化を行います
    ```
    mysqld --initialize
    ```
    何も表示されずに、次の入力を待つ状態に戻れば、初期化は完了です

    Visual C++ 12.0 ランタイムが見つからないというエラーが表示される場合は、[最新のサポートされる Visual C++ のダウンロード
](https://learn.microsoft.com/ja-jp/cpp/windows/latest-supported-vc-redist) を参照して、\[Update for Visual C++ 2013 Redistributable Package\](https://support.microsoft.com/ja-jp/help/4032938/update-for-visual-c-2013-redistributable-package) から日本語版 (Japanese) の Visual Studio 2013 用 Microsoft Visual C++ 再頒布可能パッケージ (vc_redist.x64.exe) をダウンロード・インストールしてください  
    ![vc_redist](img/iis/VCredist_02.png)
10. 以下のコマンドを実行して MySQL の起動を確認します。"mysqld: ready for connections." が表示されれば正しく起動できています
    ```
    mysqld --console
    ```
11. Ctrl + C を押して MySQL をいったん停止します
12. MySQL を Windows のサービスとしてインストールします。サービスとしてインストールすると、Windows の起動時に MySQL が自動的に起動します
    ```
    mysqld --install
    ```
    "Service successfully installed." と表示されれば完了です
13. すぐに MySQL を起動するため、以下のコマンドを実行します
    ```
    net start mysql
    ```
    「MySQL サービスは正常に開始されました。」と表示されれば、起動できています
14. MySQL の管理者 (root) パスワードの初期値を確認します  
    MySQL を展開したフォルダーが C:\MySQL の場合、C:\MySQL\mysql-8.4.xx-winx64\data に拡張子が .err のファイルがあります。このファイルをメモ帳などのテキスト エディターで開きます  
    > 下図の場合は ExmentServer2.err というファイル名です  
    ![err ファイル](img/iis/iis_mysql10.png)
15. ファイルの先頭付近に "\[Note\] A temporary password is generated for root@localhost:" と書かれた行があります。その後ろの文字列が初期パスワードです。このパスワードを控えておいてください
16. 管理者コマンドプロンプトに戻り、以下のコマンドを実行して MySQL の初期設定を行います
    ```
    mysql_secure_installation
    ```
    1. "Enter password for user root:" と表示されたら、控えておいた初期パスワードを入力して Enter を押します
    2. "The existing password for the user account root has expired. Please set a new password." と表示されます  
       "New password:" と表示されたら、新しいパスワードを入力して Enter を押します。続けて "Re-enter new password: と表示されたら、もう一度新しいパスワードを入力して Enter を押します
       > パスワードには、強力で推測されにくいものを使用してください。8 文字以上であること、大文字・小文字・数字・記号のうち 3 種類以上を含むこと、辞書にある単語をそのまま使わないこと、の要件を満たすことをお勧めします
    3. VALIDATE PASSWORD PLUGIN を使用するかどうかを確認されます  
       強力で推測されにくいパスワードを設定した場合は、"y" 以外のキーを入力して Enter を押します
    4. "Change the password for root ?" と表示されたら、"y" 以外のキーを入力して Enter を押します
    5. 残りの確認にはすべて "y" を入力して Enter を押します
    6. "All done!" と表示されたら初期設定完了です
17. 以下のコマンドを実行し、MySQL にログインします
    ```
    mysql -u root -p
    ```
18. "Enter password:" と表示されたら、先ほど設定したパスワードを入力して Enter を押します
    ![MySQL login](img/iis/iis_mysql12.png)
19. "MySQL>" プロンプトが表示されたら、以下のコマンドを順に実行します
    > ここでは、Exment で使用する MySQL ユーザーを "exment_user"、そのパスワードを "M!p3~S$W7fLm" としています  
      実際のユーザー名とパスワードはご自身で決めてください (パスワードには強力で推測されにくいものを使用してください)  
      このユーザー名とパスワードは、Exment の初期設定で使用します
    ```
    CREATE DATABASE exment_database;
    CREATE USER 'exment_user' IDENTIFIED BY 'M!p3~S$W7fLm';
    GRANT ALL ON exment_database.* TO 'exment_user';
    FLUSH PRIVILEGES;
    ```
20. 以下のように入力して Enter を押し、MySQL からログアウトします
    ```
    \q
    ```

### IIS の準備

<figure class="dg" data-dg="iis_step4" role="group" aria-label="6 段のうち 4 段め" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>4 / 6　IIS の準備</b>　<span style="opacity:.75">次は、Composer</span></div>
</figure>

Exment を実行するために IIS を準備します
1. URL Rewrite モジュールを導入します。  
   https://www.iis.net/downloads/microsoft/url-rewrite にアクセスし、\[Install this extension\] をクリックします
2. ダウンロードされた urlrewrite2.exe を実行し、画面の指示に従ってインストールします
   1. \[インストール\] をクリックします  
      ![インストール](img/iis/IIS_WebPI01.png)
   2.  \[同意する\] をクリックします  
      ![インストール](img/iis/IIS_WebPI02.png)
   3.  インストールが開始されます  
      ![インストール](img/iis/IIS_WebPI03.png)
   4.  \[完了\] をクリックします  
      ![インストール](img/iis/IIS_WebPI04.png)
   5.  \[終了\] をクリックします  
      ![インストール](img/iis/IIS_WebPI05.png)
3. サーバー マネージャーの \[ツール\] から \[インターネット インフォメーション サービス (IIS) マネージャー\] を開きます  
   ![IISマネージャー](img/iis/iis_s09.png)
4. 接続ペインで \[(サーバー名)\] - \[サイト\] と展開し、\[Default Web Site\] を選択します
5. 機能ビューで \[ハンドラー マッピング\] をダブルクリックします
6. 操作ペインで \[モジュール マップの追加\] をクリックします
7. \[モジュール マップの追加\] に以下のように入力して \[OK\] をクリックします  
   - 要求パス：*.php  
   - モジュール：FastCgiModule  
   - 実行可能ファイル：(PHPを展開したフォルダーのパス)\php-cgi.exe (例 C:\PHP\php-cgi.exe)  
   - 名前：任意 (例：PHP)  
   ![モジュール マップの追加](img/iis/iis_s10.png)
8. 確認メッセージが表示されたら \[はい\] をクリックします

### Composer のインストール

<figure class="dg" data-dg="iis_step5" role="group" aria-label="6 段のうち 5 段め" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>5 / 6　Composer</b>　<span style="opacity:.75">次は、Exment</span></div>
</figure>

Exment に必要な PHP ライブラリー管理ツール (Composer) をインストールします
1. [Composer のダウンロードページ (https://getcomposer.org/download/)](https://getcomposer.org/download/) にアクセスし、"Download and run Composer-Setup.exe - it will install the latest composer version whenever it is executed" と書かれている部分から Composer-Setup.exe をダウンロードします  
   ![Composerのダウンロードページ](img/iis/iis_composer01.png)
2.  ダウンロードした Composer-Setup.exe を実行します
3.  "Install for all users" を選択します  
4.  "Developer Mode" にチェックを入れず、次に進みます  
   ![Composerのインストール](img/iis/iis_composer03.png)
5. "Setting Check" で表示されている PHP のパスが正しいことを確認し、次に進みます  
   ![Composerのインストール](img/iis/iis_composer04.png)
6. "PHP Configuration Error" が表示されたら、\[Create a php.ini file\] または \[Update this php.ini\] にチェックを入れて次に進みます  
   ![Composerのインストール](img/iis/iis_composer05.png)
7. "Proxy Settings" では、インターネット接続に使用するプロキシを指定します。プロキシを使用していない場合は、そのまま次に進みます  
   ![Composerのインストール](img/iis/iis_composer06.png)
8. 確認画面が表示されたら、\[Install\] をクリックします  
   ![Composerのインストール](img/iis/iis_composer07.png)
9. "Information" が表示されたら、そのまま次に進みます  
10. \[Finish\] をクリックして完了します  

### Exment のダウンロードと実行準備

<figure class="dg" data-dg="iis_step6" role="group" aria-label="6 段のうち 6 段め" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>6 / 6　Exment</b>　<span style="opacity:.75">これで最後です</span></div>
</figure>

<figure class="dg" data-dg="iis_place" role="group" aria-label="Exment のフォルダーを置く場所（IIS）">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>よい置き方</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\exment</b><small>IIS の仮想ディレクトリに、中の public だけを指定する</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>設定ファイルは、外から見えない</b><small>はじめに開く URL：http://localhost/<wbr>exment/admin</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>よくない置き方</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>inetpub\wwwroot の直下</b><small>フォルダーの中身が、外から見える</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>設定ファイルが、外から見えてしまう</b><small>データベースの設定値や、メールのパスワードなど</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">ZIP を展開する場所を、<wbr>はじめに決めておきます</figcaption>
</figure>

<figure class="dg" data-dg="iis_perm" role="group" aria-label="書き込みの権限を変える順番">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-folder"></i><div class="dg-t"><b>exment フォルダーに<wbr>権限を付ける</b><small>IIS_IUSRS に「書き込み」を許可する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">2</i><i class="dg-i i-window"></i><div class="dg-t"><b>画面で<wbr>インストール</b><small>ブラウザーで行う</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-lock"></i><div class="dg-t"><b>exment フォルダーから<wbr>権限を外す</b><small>「書き込み」の許可を外す</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>必要な所だけに、権限を付ける</b><small>storage と bootstrap/cache</small><small>アップロードの一時フォルダー<wbr>（例：C:\Temp）</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">インストールのあとに、<wbr>書き込める所をせまくします。<wbr>ほかに必要な所は、<wbr>下の手順の表にあります</figcaption>
</figure>

1. Exment のインストール手順のページ ([https://exment.net/docs/#/ja/quickstart](https://exment.net/docs/#/ja/quickstart)) から Exment zipファイル (exment.zip) をダウンロードします
2. ダウンロードした ZIP ファイルを右クリックしてプロパティを表示し、\[全般\] タブの\[セキュリティ\] にある「ブロックの解除」にチェックを入れて \[OK\] をクリックします  
3. ZIP ファイル内の exment フォルダーの内容を任意のフォルダー（例 C:\exment）に展開します  
   C:\exment のすぐ下に、app・config・public・storage・vendor などのフォルダーが並んでいれば、正しく展開できています  
   **「inetpub\wwwroot」フォルダーの直下には、決して展開しないでください。データベースの設定値やメールのパスワードなどが書かれた設定ファイルが外部から閲覧できる状態になり、重大な情報漏えいにつながります**
4. 仮想ディレクトリを作成します  
   インターネット インフォメーション サービス (IIS) マネージャーを開き、\[接続\] ペインで \[(サーバー名)\] - \[サイト\] と展開し、\[Default Web Site\] を右クリックして \[仮想ディレクトリの追加\] を選択します  
   ![Default Web Site](img/iis/iis_s11.png)
5. 以下のように仮想ディレクトリを構成します  
   例ではエイリアス (Exment にアクセスするための URL のパス) を "exment" としています  
   物理パスには、Exment の ZIP ファイルを展開したフォルダーの中の public フォルダーのパス (例 C:\exment\public) を設定します
   - エイリアス： exment  
   - 物理パス：C:\exment\public  
   ![仮想ディレクトリの追加](img/iis/iis_s12.png)
6. "index.php" を既定のファイルに追加します  
   \[Default Web Site\] を選択し、\[既定のドキュメント\]をダブルクリックで開きます  
   ![既定のドキュメント](img/iis/iis_s13.png)
7. \[操作\] ペインで \[追加\] をクリックします
8. index.php を追加します  
   ![index.php の追加](img/iis/iis_s14.png)
9.  Web.config に URL 書き換え (Rewrite) の規則を追加します  
   \[接続\] ペインで上で追加した仮想ディレクトリ (例では exment) を選択し、\[URL書き換え\] をダブルクリックで開きます  
   ![仮想ディレクトリ ホーム](img/iis/iis_s15.png)
10. \[操作\] ペインで \[規則の追加\] をクリックします  
   ![URL 書き換え](img/iis/iis_s16.png)
11. \[規則の追加\] で \[受信規則\] の \[空の規則\] を選択して \[OK\] をクリックします  
   ![規則の追加](img/iis/iis_s17.png)
12. \[受信規則の編集\] で以下のように規則を作成します  
    ![受信規則の編集](img/iis/iis_s18.png)
    - 名前：任意の名前
    - \[URLの一致\]
      - 要求された URL：パターンに一致する
      - 使用：正規表現
      - パターン：(.*)$
    - 条件
      - 論理グループ：すべて一致
      - \[追加\] をクリックして以下の2つの条件を追加
        - 入力：{REQUEST_FILENAME}  
        種類：ファイルではない
        - 入力：{REQUEST_FILENAME}  
        種類：ディレクトリではない
    - アクション
      - アクションの種類：書き換え
      - アクションのプロパティ
      - URL の置き換え：index.php/{R:1}
      - クエリ文字列の追加：ON
      - 書き換えられた文字列を記録する：OFF
    - 後続の規則の処理を停止する：ON
13. \[操作\] ペインで \[適用\] をクリックします
14. 「変更内容は正常に保存されました」と表示されたら \[規則に戻る\] をクリックします

15. Laravel から書き込みができるように、フォルダーのアクセス権を設定します
    Exment の ZIP を展開して仮想ディレクトリを構成したフォルダーに、IIS の実行ユーザー (IIS_IUSRS) の書き込み権限を付与します  
    > 例では C:\exment
    
16. IIS 実行ユーザー (IIS_IUSRS) に exment フォルダーに対する書き込みアクセス権限を追加します
    1. exment フォルダーを右クリックし、\[プロパティ\] を選択します
    2. \[セキュリティ\] タブを開き、\[編集\] をクリックします
    3. \[exment のアクセス許可\] で \[追加\] ボタンをクリックし、\[ユーザーまたはグループの選択\] を表示します
    4. \[選択するオブジェクト名を入力してください\] 欄に IIS_IUSRS と入力し、\[名前の確認\] をクリックします
    5. 表示が (コンピュータ名)\IIS_IUSRS に変わったら、\[OK\] をクリックします  
       ![ユーザー追加](img/iis/iis_s20_1.png)
    6. \[exment のアクセス許可\] に戻るので、\[グループ名またはユーザー名\] 欄で IIS_IUSRS をクリックし、\[アクセス許可\] 欄の \[書き込み\] の \[許可\] にチェックを入れます  
    ![アクセス許可の編集](img/iis/iis_s20.png)
    1. \[OK\] を2回クリックしてプロパティを閉じます

<!--
実際には storage フォルダーだけでなく exment フォルダー内の他のファイルやフォルダーに対しても IIS_IUSRS の書き込み権限が必要のようです。
実際にどのリソースにどれだけの権限が最低限必要なのか分からないので、テスト環境では C:\exment フォルダー全体に IIS_IUSRS の書き込み権限を付けて、Exment の Web アプリが動作することを確認しています。
最低限のアクセス権が分かれば、ここの部分はそれに併せて改定します。

14. Laravel から書き込みできるよう、フォルダーのアクセス権を設定します
    > Exment の ZIP を展開して仮想ディレクトリを構成したフォルダー (例 C:\exment) に、IIS の実行ユーザー (IIS_IUSRS) の書き込み権限を与えます
15. アクセス権限を構成します
    1. exment フォルダーを右クリックし、\[プロパティ\] を選択します
    2. \[セキュリティ\] タブを開き、\[編集\] をクリックします
    3. \[exment のアクセス許可\] で \[追加\] ボタンをクリックし、\[ユーザーまたはグループの選択\] を表示します
    4. \[選択するオブジェクト名を入力してください\] 欄に IIS_IUSRS と入力し、\[名前の確認\] をクリックします
    5. 表示が (コンピュータ名)\IIS_IUSRS に変わったら、\[OK\] をクリックします  
    6. \[exment のアクセス許可\] に戻るので、\[グループ名またはユーザー名\] 欄で IIS_IUSRS をクリックし、\[アクセス許可\] 欄の \[書き込み\] の \[許可\] にチェックを入れます  
    7. \[OK\] を2回クリックしてプロパティを閉じます
-->

17.  ブラウザー (Chrome または Microsoft Edge) を起動し、http://localhost/(仮想ディレクトリのエイリアス)/admin にアクセスします (例 `http://localhost/exment/admin`)。`/admin` で開かないときは、付けずに開いてください。  
    Exment のインストール ページが表示されます。
> Exment は Internet Explorer に対応していません。Exment へのアクセスには Chrome または Microsoft Edge を使用してください

   1. Language が \[日本語\]、Timezone が \[(GMT+09:00)日本\] になっていることを確認し、\[次へ\] をクリックします（画面が英語のときは \[Next\]）
   ![インストール手順](img/iis/iis_s22.webp)

   2. 作成済みのデータベースの設定を入力し、\[次へ\] をクリックします
   > 例では、<br />データベース\[exment_database\] <br />ユーザー名\[exment_user\] <br />パスワード\[M!p3~S$W7fLm\] 

   ![インストール手順](img/iis/iis_s23.webp)

   3. 「システム要件の確認」の画面で結果を確認し、\[次へ\] をクリックします  
   エラー（✗）があるときは、次の画面に進めません。修正してから、もう一度確認してください。  
   警告（⚠）だけのときは、「警告となっている項目があります。このままインストールしてもよろしいでしょうか？」と表示されます。内容を確認し、問題がなければ \[OK\] をクリックします。  
   各項目の説明は、[システム要件確認](/ja/server?id=システム要件確認)をご覧ください

   4. \[インストール実行\] をクリックします  
   ![インストール手順](img/iis/iis_s24.webp)
   途中で、進み具合を表示する「インストール中です」の画面に切り替わります。  
   インストールが正常に完了すると、Exment の初期設定画面が表示されます。  
   初期設定については、[こちら](/ja/first_setting.md?id=初期設定画面)をご覧ください。

18.  インストールが完了したら、exment フォルダーに設定したアクセス権限を解除します

   1. exment フォルダーを右クリックし、\[プロパティ\] を選択します
   > 例では C:\exment  
   2. \[セキュリティ\] タブを開き、\[編集\] をクリックします
   3. \[グループ名またはユーザー名\] 欄で \[IIS_IUSRS\] を選択します
   4. \[アクセス許可\] 欄の \[書き込み\] の \[許可\] のチェックを外します
   5. \[OK\] を2回クリックしてプロパティを閉じます   

19.  一部のフォルダーとファイルに、書き込みアクセス権限を追加します。対象は次のとおりです。

| 種類 | ファイル・フォルダー名 | 必要となる機能 |
| ---- | ---- | ---- |
| フォルダー | storage | 全機能 |
| フォルダー | bootstrap/cache | 全機能 |
| ファイル | .env | かんたんインストール、リストア |
| フォルダー | config | かんたんインストール、リストア |
| フォルダー | app | かんたんインストール |
| フォルダー | public | かんたんインストール |
| フォルダー | resources | かんたんインストール |

※`bootstrap/cache` のフォルダーが無いとき・書き込めないときは、Exment の画面より前に Laravel が止まり、IIS では中身のない 500 エラーになります。フォルダーが無いときは作ってから、権限を付けてください。

以下は、storage フォルダーに権限を追加する手順の例です。

   1. storage フォルダーを右クリックし、\[プロパティ\] を選択します
   > 例では C:\exment\storage
   2. \[セキュリティ\] タブを開き、\[編集\] をクリックします
   3. \[storage のアクセス許可\] で \[追加\] ボタンをクリックし、\[ユーザーまたはグループの選択\] を表示します
   4. \[選択するオブジェクト名を入力してください\] 欄に IIS_IUSRS と入力し、\[名前の確認\] をクリックします
   5. 表示が (コンピュータ名)\IIS_IUSRS に変わったら、\[OK\] をクリックします  
       ![ユーザー追加](img/iis/iis_s20_1.png)
   6. \[storage のアクセス許可\] に戻るので、\[グループ名またはユーザー名\] 欄で IIS_IUSRS をクリックし、\[アクセス許可\] 欄の \[書き込み\] の \[許可\] にチェックを入れます  
   7. \[OK\] を2回クリックしてプロパティを閉じます

20.  アップロードされたファイルを一時的に保管できるように、php.ini の upload_tmp_dir で指定したフォルダーに書き込みアクセス権限を追加します
   1. 該当フォルダーを右クリックし、\[プロパティ\] を選択します
   > 例では C:\Temp
   2. \[セキュリティ\] タブを開き、\[編集\] をクリックします
   3. \[Temp のアクセス許可\] で \[追加\] ボタンをクリックし、\[ユーザーまたはグループの選択\] を表示します
   4. \[選択するオブジェクト名を入力してください\] 欄に IIS_IUSRS と入力し、\[名前の確認\] をクリックします
   5. 表示が (コンピュータ名)\IIS_IUSRS に変わったら、\[OK\] をクリックします  
       ![ユーザー追加](img/iis/iis_s20_1.png)
   6. \[Temp のアクセス許可\] に戻るので、\[グループ名またはユーザー名\] 欄で IIS_IUSRS をクリックし、\[アクセス許可\] 欄の \[書き込み\] の \[許可\] にチェックを入れます  
   7. \[OK\] を2回クリックしてプロパティを閉じます

   > インストール後の初期設定については、[こちら](/ja/first_setting.md?id=初期設定画面)をご覧ください

   
## PHPバージョンアップ時の対応
PHP のバージョンを変えるときは、次の手順でバージョンアップしてください。  
※バージョンアップ作業中は、Exment にアクセスできません。  
※以下は、PHP 8.2 から PHP 8.3 へバージョンアップする手順の例です。  
※環境、導入時期、バージョン、インストール方法によって、バージョンアップの方法が異なる場合があります。  

- 最初に、IIS を停止します。

- 現在使用している PHP の実行フォルダーをバックアップします。フォルダー名の変更や別の場所へのコピーなど、方法は問いません。

- 新しい PHP をダウンロードします。  

   1. https://windows.php.net/downloads/releases/ を開きます（Windows 用の PHP の ZIP の一覧です）
   2. `php-8.3.xx-nts-Win32-vs16-x64.zip` の ZIP ファイルをダウンロードします（Non Thread Safe のものです。「xx」は、一覧にある最新の番号です）。PHP 8.5 以上は選ばないでください。Exment 7.3 はインストールできません  
      > Windows 10 環境で 32 ビット版 Windows を使用している場合は、`php-8.3.xx-nts-Win32-vs16-x86.zip` をダウンロードしてください
   3. ZIP ファイルの内容を、以前の PHP と同じパスに展開します。  
   ※ 環境変数で PATH が通っていることが前提です。  

- バックアップした以前のバージョンの PHP フォルダーから、新しいバージョンの PHP フォルダーに php.ini ファイルをコピーします。

- 必要に応じて、php.ini ファイルを修正します。
   1. "Dynamic Extension" セクションの GD ライブラリがコメントアウトされている場合は、有効にしてください。
        ```
        ;extension=gd
        ```
        を
        ```
        extension=gd
        ```
        に変更 (行頭の ; を取ってコメントを外します)

   ※ 元の PHP のバージョンによっては、extension=gd2 になっている場合があります。extension=gd に変更してください。  

- IIS を起動します。  

- コマンドプロンプトなどで、PHP のバージョンが 8.3.X になっていることを確認します。

~~~
php -v
~~~
