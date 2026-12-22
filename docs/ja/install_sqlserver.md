# SQL Serverインストール手順
Exment のデータベースとして SQL Server を使用するための手順です。

- <span class="red bold">※現在、バックアップ・リストア機能には対応していません。</span>
- 手順は、OS やバージョン、インストールの時期などによって異なる場合があります。

## 手順の流れ
1. **SQL Server を準備する**（インストール、データベースとユーザーの作成）… 「SQL Server設定」
2. **接続できるかを確認する** … 「接続確認」
3. **Exment から接続する**（PHP のドライバーをインストールし、Exment をインストールする）… 「Exment設定」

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
![SQL Server インストール](img/database/sqlserver10.png)  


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
1. 次のコマンドを実行します。  
結果にファイルパスが表示されるので、控えておきます。

```
php -i | find "extension_dir"
# 結果例
extension_dir => C:\xampp\php\ext => C:\xampp\php\ext
```


2. 次のサイトから、PHP から Microsoft SQL Server に接続するためのドライバーをダウンロードします。  
https://docs.microsoft.com/ja-jp/sql/connect/php/download-drivers-php-sql-server?view=sql-server-ver15

3. ダウンロードした EXE ファイルを実行すると、次のようなダイアログが表示されます。  
![SQL Server インストール](img/database/sqlserver2.png)

4. 手順 1 で控えたファイルパスを貼り付け、「OK」をクリックします。  
![SQL Server インストール](img/database/sqlserver3.png)

5. SQL Server に接続するための dll ファイルが、PHP の拡張ライブラリのフォルダーに配置されます。  
![SQL Server インストール](img/database/sqlserver4.png)

6. php.ini ファイルを開き、ファイルの末尾に次の内容を追記します。  
※ファイル名は、コメントの説明に合わせて変更してください。

```
extension=php_pdo_sqlsrv_82_ts_x64.dll
# "82"部分：利用しているPHPのバージョン。PHP8.3を使用していれば83
# "ts"部分：コマンド「php -i | find "Thread Safety"」を実施時に、「enabled」と出れば「ts」を、「disabled」と出れば「nts」を記入
# "x64"部分：コマンド「php -v」を実施時に、1行目に「x64」が含まれていれば「x64」を、そうでなければ「x86」を記入
```

7. PHP を再起動します。以上で、Windows での設定は完了です。


#### Linux

[こちら](https://docs.microsoft.com/ja-jp/sql/connect/php/installation-tutorial-linux-mac?view=sql-server-ver15)の手順に従って、各 OS に ODBC ドライバーと PHP ドライバーをインストールしてください。


### Exment設定
- 以降は、[インストール手順](/ja/quickstart)に従ってインストールを進めてください。

- 「データベース設定」画面では、次の値を入力してください。
    - データベース種類 : SQL Server
    - ホスト名 : サーバー名
    - ポート : TCP/IP画面で確認したポート番号
    - データベース : 作成したデータベース名
    - ユーザー名 : 作成したユーザー名
    - パスワード : 作成したユーザーのパスワード

- **自己署名の証明書の SQL Server**：ODBC Driver 18 は、サーバーの証明書を確かめます。自己署名の証明書の SQL Server（docker-exment の SQL Server のコンテナなど）に接続するときは、`.env` に `DB_TRUST_SERVER_CERTIFICATE=true` を書きます。確かめたままにするときは、この行を書きません（`=false` と書くと、空の値が渡ります）。この設定は、サイトの `config/database.php` が読みます。exment.net の zip や boilerplate の 8.0.x から作ったサイトには、その行があります。それより前のサイトでは、`sqlsrv` の接続に `'trust_server_certificate' => env('DB_TRUST_SERVER_CERTIFICATE', 'false'),` を足してください（`//` でコメントになっていれば、`//` を消します）。
