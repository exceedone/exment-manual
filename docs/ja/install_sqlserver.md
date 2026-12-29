# SQL Serverインストール手順
Exment のデータベースとして SQL Server（sqlserver と書かれることもあります）を使用するための手順です。

- <span class="red bold">※Exment の画面・コマンドからのバックアップとリストアは使えません。</span>[SQL Server のバックアップ・リストア](/ja/backup_sqlserver)の手順で、定期的にバックアップを取ってください。
- 手順は、OS やバージョン、インストールの時期などによって異なる場合があります。

## 手順の流れ
1. **SQL Server を準備する**（インストール、データベースとユーザーの作成）… 「SQL Server設定」
2. **接続できるかを確認する** … 「接続確認」
3. **Exment から接続する**（PHP のドライバーをインストールし、Exment をインストールする）… 「Exment設定」

<figure class="dg" data-dg="sql_flow" role="group" aria-label="SQL Server を使うまでの順番">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>SQL Server の<wbr>インストール</b><small>操作用のツール（SSMS）も入れる</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>TCP/IP を<wbr>有効にする</b><small>Windows の場合</small><small>サービスを再起動する</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>データベースと<wbr>ユーザーの作成</b><small>SQL Server 認証も使えるようにする</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h main"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>接続の確認</b><small>作成したユーザーで、SSMS にログインする</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>PHP の<wbr>ドライバーの設定</b><small>ODBC Driver も入れる</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Exment の<wbr>インストール</b><small>データベースの種類は SQL Server</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">4 で接続できることを確かめてから、<wbr>Exment の設定に進みます</figcaption>
</figure>

## SQL Server設定

### SQL Serverインストール
1. 次のサイトから、SQL Server をダウンロードします。  
※エディションは、用途や事業の規模などに合わせて選択してください。  
[SQL Serverダウンロード](https://www.microsoft.com/ja-jp/sql-server/sql-server-downloads)  

2. ダウンロードしたファイルを実行し、インストールを進めます。  
![SQL Server インストール](img/database/sqlserver1.png)  

3. インストールが完了します。

### SQL Server Management Studio(GUIツール)インストール
SQL Server Management Studio は、SQL Server を GUI で操作するためのツールです。

- 次のサイトを開きます。  
「使用できる言語」の「日本語」をクリックしてツールをダウンロードし、インストールしてください。  
https://docs.microsoft.com/ja-jp/sql/ssms/download-sql-server-management-studio-ssms?view=sql-server-ver15#available-languages



### 追加設定(Windows)
※現在、Windows に SQL Server をインストールした場合は、以下の設定が必要であることを確認しています。

1. Windows のスタートメニューから、「SQL Server 構成マネージャー」を開きます。  
![SQL Server インストール](img/database/sqlserver5.png)  

2. 左のメニューで、「SQL Serverネットワークの構成」→「(エディション名)のプロトコル」をクリックします。次に、「TCP/IP」を右クリックし、「有効にする」をクリックします。  
![SQL Server インストール](img/database/sqlserver6.png)  
![SQL Server インストール](img/database/sqlserver7.png)  
![SQL Server インストール](img/database/sqlserver8.png)  

3. スタートメニューのボタンをクリックして「サービス」と入力し、表示された「サービス」アプリを実行します。  
![SQL Server インストール](img/database/sqlserver11.png)  

4. サービスの一覧から「SQL Server (エディション名)」を選択し、「サービスの再起動」をクリックします。  
![SQL Server インストール](img/database/sqlserver12.png)  


### データベース作成、ユーザー追加
1. 「SQL Server Management Studio」を実行します。  
![SQL Server インストール](img/database/sqlserver13.png)  

2. ログインします。  
![SQL Server インストール](img/database/sqlserver14.png)  

#### データベース作成
1. 左のメニューで「データベース」フォルダーを右クリックし、「新しいデータベース」をクリックします。  
![SQL Server インストール](img/database/sqlserver15.png)  

2. 任意のデータベース名を入力し、「OK」をクリックします。  
![SQL Server インストール](img/database/sqlserver16.png)  

#### ユーザー追加
1. 左のメニューで「セキュリティ」→「ログイン」を右クリックし、「新しいログイン」を選択します。  
![SQL Server インストール](img/database/sqlserver17.png)  

2. ログイン名とパスワードを入力し、「SQL Server 認証」を選択します。「パスワード ポリシー」のチェックは外すことをおすすめします。（所属する会社・組織などのポリシーに従ってください。）  
![SQL Server インストール](img/database/sqlserver18.png)    

3. 左上の「ユーザー マッピング」を選択します。  
「このログインにマップされたユーザー」のデータベース一覧で、先ほど作成したデータベースを選択します。  
「データベース ロール メンバーシップ」で、次のロールを選択します。
   - db_backupoperator
   - db_ddladmin
   - db_datawriter
   - db_datareader
   - public
   - dbcreator(※手動でのデータのバックアップ・リストアに使用します。手動でのデータのバックアップ・リストアを実施する場合、チェックしてください。)

   ![SQL Server インストール](img/database/sqlserver19.png)    

4. 設定が終わったら、「OK」をクリックします。

#### サーバーログイン設定
1. 左のメニューで、左上のサーバーを右クリックし、「プロパティ」を選択します。  
![SQL Server インストール](img/database/sqlserver20.png) 

2. 「セキュリティ」メニューの「サーバー認証」で「SQL Server 認証モードと Windows 認証モード」を選択し、「OK」をクリックします。

3. スタートメニューのボタンをクリックして「サービス」と入力し、表示された「サービス」アプリを実行します。  
![SQL Server インストール](img/database/sqlserver11.png)  

4. 「サービス」アプリで、再度「SQL Server (エディション名)」を選択し、「サービスの再起動」をクリックします。  
![SQL Server インストール](img/database/sqlserver12.png)  

#### ポート確認
- 「SQL Server 構成マネージャー」で「TCP/IP」を右クリックし、「プロパティ」をクリックします。  
次に、「IPアドレス」タブを開き、いちばん下の「TCP 動的ポート」の値を確認します。（この値は、後で Exment のデータベース設定で使用します。）  
![SQL Server インストール](img/database/sqlserver9.png)  
![SQL Server インストール](img/database/sqlserver_tcpip.png)  


## 接続確認
SQL Server に接続できるかを確認します。

1. 「SQL Server Management Studio」を実行します。  
![SQL Server インストール](img/database/sqlserver13.png)  

2. 次の内容でログインします。
    - サーバー名：既定のサーバー名
    - 認証：SQL Server認証
    - ユーザー名：作成したユーザーのユーザー名
    - パスワード：作成したユーザーのパスワード

    ![SQL Server インストール](img/database/sqlserver22.png)  

3. 正常にログインできることを確認します。  
設定が正しく完了していない場合は、エラーが表示されます。


## Exment設定
Exment から SQL Server に接続するための環境構築と設定を行います。

### ドライバのインストール
PHP から SQL Server に接続するためのドライバーをインストールします。手順は、Exment をインストールしているサーバーの OS によって異なります。

#### Windows

<figure class="dg" data-dg="sql_driver" role="group" aria-label="ドライバーのファイルの名前の見方">
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-file"></i><div class="dg-t"><b>php_pdo_sqlsrv_<wbr>83_ts_x64.dll</b><small>PHP に合わせて、3 か所が変わる</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>83</b><span class="dg-chips"><span>php -v</span></span><small>PHP のバージョン</small><small>8.4 なら 84</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>ts</b><span class="dg-chips"><span>php -i</span></span><small>Thread Safety の値を見る</small><small>enabled なら ts</small><small>disabled なら nts</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>x64</b><span class="dg-chips"><span>php -v</span></span><small>1 行目に x64 があれば x64</small><small>なければ x86</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">下の手順 3 と 5 で、<wbr>同じ名前のファイルを使います</figcaption>
</figure>

1. 次のコマンドを実行します。  
結果にファイルパスが表示されるので、控えておきます。

```
php -i | find "extension_dir"
# 結果例
extension_dir => C:\xampp\php\ext => C:\xampp\php\ext
```


2. 次のサイトから、PHP から Microsoft SQL Server に接続するためのドライバーをダウンロードします。  
https://docs.microsoft.com/ja-jp/sql/connect/php/download-drivers-php-sql-server?view=sql-server-ver15  
PHP 8.3 を使っている場合は、[バージョン 5.13.3](https://github.com/microsoft/msphpsql/releases/tag/v5.13.3) の「Windows_5.13.3RTW.zip」をダウンロードしてください。5.14 からは、PHP 8.4 以上が対象です。

3. ダウンロードした ZIP ファイルを展開し、使っている PHP に合う dll ファイルを、手順 1 で控えたフォルダーにコピーします。  
dll ファイルの名前は `php_pdo_sqlsrv_83_ts_x64.dll` の形です。どれを選ぶかは、手順 5 の説明を見てください。

4. [Microsoft ODBC Driver for SQL Server](https://learn.microsoft.com/ja-jp/sql/connect/odbc/download-odbc-driver-for-sql-server) をインストールします。PHP のドライバーは、これを使って SQL Server に接続します。

5. php.ini ファイルを開き、ファイルの末尾に次の内容を追記します。  
※ファイル名は、下の説明に合わせて変更してください。

```
extension=php_pdo_sqlsrv_83_ts_x64.dll
```

- "83"部分：利用しているPHPのバージョン。PHP8.4を使用していれば84
- "ts"部分：コマンド`php -i | find "Thread Safety"`を実施時に、「enabled」と出れば「ts」を、「disabled」と出れば「nts」を記入
- "x64"部分：コマンド`php -v`を実施時に、1行目に「x64」が含まれていれば「x64」を、そうでなければ「x86」を記入

6. PHP を再起動します。以上で、Windows での設定は完了です。


#### Linux

[こちら](https://docs.microsoft.com/ja-jp/sql/connect/php/installation-tutorial-linux-mac?view=sql-server-ver15)の手順に従って、各 OS に ODBC ドライバーと PHP ドライバーをインストールしてください。


### Exment設定
- [かんたんインストールの「zipダウンロード・展開」](/ja/quickstart_easy?id=zipダウンロード・展開)から順に進めて、Exment をインストールします。

- 「データベース設定」画面では、次の値を入力してください。
    - データベース種類 : SQL Server
    - ホスト名 : サーバー名
    - ポート : TCP/IP画面で確認したポート番号
    - データベース : 作成したデータベース名
    - ユーザー名 : 作成したユーザー名
    - パスワード : 作成したユーザーのパスワード
