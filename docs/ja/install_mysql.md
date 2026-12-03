# MySQLインストール手順
Exment で MySQL を使用するために、MySQL をインストールして設定する手順です。  
※OS、バージョン、インストールの時期などによって、手順が異なる場合があります。  

お使いのサーバーに応じて、次のいずれかを参照してください。

| サーバー | 参照先 |
| ---- | ---- |
| Windows | 後述の「MySQL設定(Windows)」 |
| Linux | 後述の「MySQL設定(Linux)」（MySQL5.7 がインストール済みかどうかで手順が異なります） |


## MySQL設定(Windows)


- 推奨：アップグレードの前に、[データベースバックアップ](https://dev.mysql.com/doc/refman/8.4/ja/mysqldump-sql-format.html)を取ってください。

- (MySQL が起動している場合) 管理者としてコマンドプロンプトを開き、MySQL を停止します。  
スタートボタンの右にある「検索バー」に「コマンドプロンプト」と入力します。  
「最も一致される検索結果」に表示される「コマンドプロンプト」を右クリックします。  
表示されたメニューから「管理者として実行」を選択します。
![MySQLインストール画面](img/xampp/mysql_cmd1.png)   

~~~
net stop mysql57
net stop mysql80
~~~

- 次のサイトを開き、MySQL をダウンロードします。  
※MySQL Installer は MySQL 8.0 系にのみ提供されています。MySQL 8.1 以降（8.4 を含む）は、MySQL Server を MSI または ZIP でダウンロードしてください。  
[MySQL Community Server Downloads](https://downloads.mysql.com/archives/community/)  

- Select Version で「8.4.X」を選択し、OS で Windows (x86, 64-bit) を選択します。  
![MySQLインストール画面](img/xampp/mysql18.png)

- 以下のいずれかをダウンロードします。
	- MSI Installer
![MySQLインストール画面](img/xampp/mysql19.png)

- ダウンロードした MSI ファイルを実行し、ウィザードに従ってインストールします。
	- Welcome画面で「Next」をクリックします。

		![MySQLインストール画面](img/xampp/mysql30.png)
	- License Agreementに同意し、「Next」をクリックします。

		![MySQLインストール画面](img/xampp/mysql20.png)
	- Setup Type で「Complete」を選択します。

		![MySQLインストール画面](img/xampp/mysql21.png)
	- 「Install」をクリックします。

		![MySQLインストール画面](img/xampp/mysql22.png)
	- インストールが完了したら「Finish」をクリックします。

		![MySQLインストール画面](img/xampp/mysql23.png)

- MSI のインストールが完了すると、MySQL Server Configurator が自動的に起動します。
	- 「Welcome to the MySQL Server Configurator」で「Next」をクリックします。

		![MySQLインストール画面](img/xampp/mysql31.png)

- Data Directory は既定値のまま「Next」をクリックします。

	![MySQLインストール画面](img/xampp/mysql32.png)

- Type and Networking:
	- Config Type: Development Computer
	- Connectivity: TCP/IP (既定のポートは3306)
	- 「Next」をクリックします。

		![MySQLインストール画面](img/xampp/mysql33.png)

- Accounts and Roles: root ユーザーのパスワードを設定し、「Next」をクリックします。

	![MySQLインストール画面](img/xampp/mysql34.png)

- Windows Service: サービス名（例: MySQL84）を設定し、「Next」をクリックします。

	![MySQLインストール画面](img/xampp/mysql35.png)

- Server File Permissions は既定値のまま「Next」をクリックします。

	![MySQLインストール画面](img/xampp/mysql36.png)

- Sample Databases はスキップして「Next」をクリックします。

	![MySQLインストール画面](img/xampp/mysql37.png)

- Apply Configuration で「Execute」をクリックし、完了したら「Next」「Finish」の順にクリックします。

	![MySQLインストール画面](img/xampp/mysql38.png)

- my.ini を修正します。(C:\ProgramData\MySQL\MySQL Server 8.4\my.ini)

~~~
# 以下の記述を、末尾に追加

local-infile=1
~~~

- MySQL を再起動します。(サービス名は環境によって異なります)

~~~
net stop MySQL84
net start MySQL84
~~~

### 環境変数追加 

- エクスプローラーで「PC」を右クリックし、「プロパティ」をクリックします。
![MySQL環境変数](img/xampp/mysql_command1.png)

- 「システムの詳細設定」をクリックします。
![MySQL環境変数](img/xampp/mysql_command2.png)

- 「環境変数」をクリックします。  
![MySQL環境変数](img/xampp/mysql_command3.png)

- 「ユーザー環境変数」の「Path」をクリックし、「編集」をクリックします。  
![MySQL環境変数](img/xampp/mysql_command4.png)


- 「C:\Program Files\MySQL\MySQL Server 5.7\bin」の行がある場合は削除します。
![MySQL環境変数](img/xampp/mysql_command_env1.png)

- 「新規」をクリックし、次の行を追加します。  
 「C:\Program Files\MySQL\MySQL Server 8.4\bin」   
![MySQL環境変数](img/xampp/mysql_command_env4.png)

- 入力が終わったら、開いているダイアログをすべて「OK」で閉じます。  


## MySQL設定(Linux)
Linux に MySQL をインストールする手順です。  
※必要に応じて、コマンドの先頭に sudo を付けてください。  
※インストール先が CentOS8・RHEL8 などの場合は、yum ではなく dnf コマンドを使用してください。

MySQL5.7 がインストール済みかどうかによって、手順が異なります。

| 現在の状態 | 参照先 |
| ---- | ---- |
| MySQL5.7 がインストールされている | 「MySQL5.7が存在する場合（MySQL5.7→MySQL8.4へアップデート）」 |
| MySQL5.7 がインストールされていない | 「MySQL5.7が存在しない場合（MySQL8.4の新規インストール）」 |

### MySQL5.7が存在する場合（MySQL5.7→MySQL8.4へアップデート）
- MySQL5.7 のパッケージを削除します。
~~~
sudo killall mysqld; sudo killall mysqld_safe;
sudo rpm -e --nodeps mysql57-community-release
sudo yum remove mysql mysql-server mysql-client mysql-common mysql-devel mysql-community-client-plugins -y
~~~

- MySQL8.4 をインストールして起動します。
<div style="margin-left: 2em;">※OS のバージョンによって rpm が異なります。</div>
<div style="margin-left: 2em;">たとえば、AlmaLinux9.5 で次のように表示される場合は、</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">次のコマンドを実行します。</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
~~~

~~~
# CENTOS STREAMの場合

rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y

# mysql-community-serverをインストールし起動する
dnf install mysql-community-server -y
systemctl start mysqld
systemctl enable mysqld
~~~

~~~
# CENTOS8の場合
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el8-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# こちらを実施時して、mysql-community-serverが存在するかを確認します
sudo yum search mysql-community-server

# 上記コマンドで「Error: Unable to find a match: mysql-community-server」のような存在しない旨のメッセージが出た場合は、先に下記のコマンドを実施してください
sudo yum -y module disable mysql

# mysql-community-serverをインストールし起動する
sudo yum -y install mysql-community-server
sudo systemctl enable mysqld.service
~~~

- my.cnfを修正します。

~~~
vi /etc/my.cnf

# 以下の記述を、末尾に追加

local-infile=1
~~~

- MySQLを起動します。

~~~
sudo systemctl start mysqld
~~~

### MySQL5.7が存在しない場合（MySQL8.4の新規インストール）
- MySQL8.4 をインストールして起動します。
<div style="margin-left: 2em;">※OS のバージョンによって rpm が異なります。</div>
<div style="margin-left: 2em;">たとえば、AlmaLinux9.5 で次のように表示される場合は、</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">次のコマンドを実行します。</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
~~~

~~~
# CENTOSSTREAMの場合

rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y

# mysql-community-serverをインストールし起動する
dnf install mysql-community-server -y
systemctl start mysqld
systemctl enable mysqld
~~~


~~~
# CENTOS 8の場合
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el8-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# こちらを実施時して、mysql-community-serverが存在するかを確認します
sudo yum search mysql-community-server

# 上記コマンドで「Error: Unable to find a match: mysql-community-server」のような存在しない旨のメッセージが出た場合は、先に下記のコマンドを実施してください
sudo yum -y module disable mysql

# mysql-community-serverをインストールし起動する
sudo yum -y install mysql-community-server
sudo systemctl enable mysqld.service
sudo systemctl start mysqld
~~~



- MySQL の初期パスワードを確認します。

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#以下のようなログが出力されるので、パスワードを確認する
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
~~~

- (任意)パスワードポリシーを無効化します。

~~~
vi /etc/my.cnf

#以下のvalidate_passwordを追加
[mysqld]
validate_password=OFF
~~~


- MySQLを再起動します。

~~~
sudo systemctl restart mysqld
~~~

- MySQL の初期設定を行います。以下のコマンドを実行します。

~~~
mysql_secure_installation

Enter password for user root: (先ほどコピーしたパスワードを入力)

New password: (新しいパスワードを入力)
Re-enter new password: (新しいパスワードを入力)

Change the password for root? : n

Remove anonymous users? : y #匿名ユーザーアカウントを削除
Disallow root login remotely? : y # ローカルホスト以外からアクセス可能な root アカウントを削除
Remove test database and access to it? : y # test データベースの削除
Reload privilege tables now? : y #privilegeテーブルを再読込
~~~

- MySQL にログインします。

~~~
mysql -u root -p(パスワード)
~~~
- my.cnfを修正します。

~~~
vi /etc/my.cnf

# 以下の記述を、末尾に追加

local-infile=1
~~~

- MySQLを再起動します。

~~~
sudo systemctl restart mysqld
~~~

- Exment 用のデータベースとユーザーを作成します。  
※ここでは、データベース名を「exment_database」、ユーザーを「exment_user」とします。  
また、接続元の IP アドレスを「192.168.137.%」とします。

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(exment_user用のパスワード)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- ファイアウォールを設定し、接続元の IP アドレスからの MySQL へのアクセスのみを許可します。  
※ここでは、接続元の IP アドレスを「192.168.137.%」とします。

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~