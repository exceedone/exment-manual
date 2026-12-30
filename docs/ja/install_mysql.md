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

- MySQL 5.7 のデータを使い続けるときは、MySQL を停止する前に、下の「MySQL設定(Linux)」の「MySQL5.7が存在する場合」をお読みください。新しく入れた 8.4 に、5.7 のデータは入っていません。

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

	- License Agreementに同意し、「Next」をクリックします。

	- Setup Type で「Complete」を選択します。

		![MySQLインストール画面](img/xampp/mysql21.png)
	- 「Install」をクリックします。

	- インストールが完了したら、「Run MySQL Configurator」にチェックが付いていることを確認し、「Finish」をクリックします。

- MSI のインストールが完了すると、MySQL Server Configurator が自動的に起動します。
	- 「Welcome to the MySQL Server Configurator」で「Next」をクリックします。

- Data Directory は既定値のまま「Next」をクリックします。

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

- Sample Databases はスキップして「Next」をクリックします。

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
※ここでは、AlmaLinux 9・Rocky Linux 9・RHEL 9 の場合の手順を説明します。

MySQL5.7 がインストール済みかどうかによって、手順が異なります。

| 現在の状態 | 参照先 |
| ---- | ---- |
| MySQL5.7 がインストールされている | 「MySQL5.7が存在する場合（MySQL5.7→MySQL8.4へアップデート）」 |
| MySQL5.7 がインストールされていない | 「MySQL5.7が存在しない場合（MySQL8.4の新規インストール）」 |

<figure class="dg" data-dg="mysql_choose" role="group" aria-label="MySQL を入れる方法の選び方（Linux）">
<div class="dg-row">
<div class="dg-group wide c-gray"><div class="dg-title"><i class="dg-i i-data"></i>MySQL 5.7 がインストールされている</div>
<div class="dg-node c-green main"><i class="dg-i i-share"></i><div class="dg-t"><b>新しいサーバーを用意できる</b><span class="dg-chips"><span>おすすめ</span></span><small>方法 A：データを移す</small><small>古いサーバーは、そのまま残る</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-update"></i><div class="dg-t"><b>サーバーを 1 台しか使えない</b><small>方法 B：今のサーバーを上げる</small><small>5.7 → 8.0 → 8.4 の順に。8.0 はとばせない</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>MySQL 5.7 がインストールされていない</div>
<div class="dg-node c-blue main"><i class="dg-i i-download"></i><div class="dg-t"><b>新しくインストールする</b><small>MySQL 8.4 の新規インストールへ進む</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>はじめに、バックアップを取る</b><span class="dg-chips"><span>よい</span></span><small>データベースのダンプと、Exment のフォルダー全体</small><small>大きさが 0 でないことも確認する</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>5.7 のデータを残したまま、8.4 を直接入れる</b><span class="dg-chips"><span>よくない</span></span><small>MySQL が起動しなくなる</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">今の状態と、<wbr>使えるサーバーの数で、<wbr>方法を選びます。<wbr>5.7 のデータがあるときは、<wbr>はじめにバックアップを取ります</figcaption>
</figure>

### MySQL5.7が存在する場合（MySQL5.7→MySQL8.4へアップデート）
**MySQL 5.7 のデータを残したまま、直接 8.4 を入れないでください。MySQL が起動しなくなります。** 5.7 のデータを使い続けるときは、下のどちらかの方法で移します。

- <span class="red bold">始める前に、データベースのダンプと、Exment のフォルダー全体のバックアップを取ってください。</span>ファイルがあることと、大きさが 0 でないことを、自分の目で確かめます。
- **元に戻すとき：** 下の方法 A では、`.env` の `DB_HOST` を古いサーバーに戻すだけです。古いサーバーは、しばらく消さずに残してください。切りかえたあとに入れたデータは、古いサーバーには入っていません。
- <span class="red bold">新しいバージョンで動かしたデータは、古いバージョンには戻せないと考えてください。</span>MySQL 8.x から 5.7 に戻すことは、開発元がサポートしていません（[MySQL のマニュアル](https://dev.mysql.com/doc/refman/8.4/en/downgrading.html)）。サーバーをそのまま上げたとき（方法 B）は、バックアップから作り直すしか、戻る方法がありません。

#### 方法 A（おすすめ）：新しいサーバーを用意して、データを移す
古いサーバーに手を付けないので、いちばん安全です。同じパソコンの別のポートでも、別のサーバーでもかまいません。例のデータベース名は `exment_database`、ユーザー名は `exment_user` です。自分のサイトの `.env` に合わせて変えてください。

<figure class="dg" data-dg="mysql_move" role="group" aria-label="方法 A の全体図">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-data"></i><div class="dg-t"><b>古いサーバー</b><small>MySQL 5.7</small><small>しばらく消さずに残す</small></div></div>
<div class="dg-arrow"><span>ダンプを取る<em>mysqldump</em></span></div>
<div class="dg-node c-teal"><i class="dg-i i-file"></i><div class="dg-t"><b>exment.sql</b><small>最後の行が「Dump completed on …」か、確認する</small></div></div>
<div class="dg-arrow"><span>ダンプを入れる<em>mysql</em></span></div>
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>新しいサーバー</b><small>MySQL 8.4</small><small>空のデータベースとユーザーを、先に作る</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-gear"></i><div class="dg-t"><b>Exment の .env</b><small>DB_HOST を、新しいサーバーに変える</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">元に戻すときは、<wbr>DB_HOST を古いサーバーに戻します。<wbr>切り替えたあとに入れたデータは、<wbr>古いサーバーには入っていません。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">古いサーバーには手を付けず、<wbr>データをコピーして移します。<wbr>最後に、<wbr>Exment の接続先を切り替えます</figcaption>
</figure>

1. **新しいサーバーを用意します。** 新しいサーバーの入れ方は、下の「MySQL5.7が存在しない場合（MySQL8.4の新規インストール）」をご覧ください。両方のサーバーで次を実行し、**時刻の設定（タイムゾーン）が同じ**ことを確かめます。ちがうと、移したあとに、作成日時や更新日時がずれて表示されます。

   ~~~
   SELECT @@system_time_zone, @@global.time_zone, NOW();
   ~~~

2. Exment をメンテナンスの表示にし、cron とキューのワーカーを止めます。

   ~~~
   php artisan down --render="errors::503"
   ~~~

3. 古いサーバーからダンプを取ります。**`--default-character-set=utf8mb4` を必ず付けてください。** MySQL 5.7 で付けないと、絵文字などが「?」に変わってしまいます。

   **MySQL のサーバーでは、MySQL の `mysqldump` を使ってください。** `mysqldump --version` に「MariaDB」と出るときは、そのダンプは MySQL に戻せません（[くわしく](/ja/backup?id=mysqldump-mysql)）。

   ~~~
   mysqldump -h (古いサーバー) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --result-file=exment.sql exment_database
   ~~~

   **MariaDB のサーバーのダンプを取るとき**は、`--skip-add-locks` も付けてください。10.11.17〜10.11.19・11.4.11〜11.4.13 では、`--skip-disable-keys` も付けます（[くわしく](/ja/backup?id=mysqldump-mariadb)）。

   <span class="red bold">新しいサーバーを同じパソコンの別のポートで動かすときは、どのコマンドにも `-h 127.0.0.1 -P (ポート)` を付けてください。</span>付けないと、古いサーバーに入れてしまうことがあります。

4. 新しいサーバーに、空のデータベースとユーザーを作ります。

   ~~~
   CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'exment_user'@'%' IDENTIFIED BY '(パスワード)';
   GRANT ALL ON exment_database.* TO 'exment_user'@'%';
   ~~~

5. ダンプを入れます。新しいサーバーに付いている `mysql` を使ってください。

   ~~~
   mysql -h (新しいサーバー) -u root -p --default-character-set=utf8mb4 exment_database < exment.sql
   ~~~

6. `.env` の `DB_HOST`（ポートがちがうときは `DB_PORT` も）を、新しいサーバーに変えます。

   ~~~
   DB_HOST=(新しいサーバー)
   ~~~

7. 「Connected」と出れば、つながっています。メンテナンスの表示を終えて、すぐに、ログインできること、一覧の件数と日時が前と同じこと、データを保存できることを確かめます。よければ、cron とワーカーを動かします。

   ~~~
   php artisan config:clear
   php artisan exment:check-connection
   php artisan up
   ~~~

- ダンプの最後の行が「-- Dump completed on …」になっていることを確かめてください。
- 「you need (at least one of) the PROCESS privilege(s)」と出たときは、`mysqldump` に `--no-tablespaces` を足します。
- Exment のリストアを使うために、新しいサーバーの設定に `local_infile=1` を入れておきます。
- ダンプは、パスワードなどの秘密も入っているファイルです。終わったら、安全な場所に移すか、消してください。

#### 方法 B：今のサーバーをそのまま上げる
サーバーを 1 台しか使えないときの方法です。<span class="red bold">途中で止まると、バックアップから作り直すしかありません。</span>くわしい手順は、作っている会社のマニュアルをご覧ください。

- **MySQL 5.7 からは、まず 8.0 に、そのあと 8.4 に上げます。** 8.0 をとばすことはできません（[MySQL のマニュアル](https://dev.mysql.com/doc/refman/8.4/en/upgrade-paths.html)）。試したところ、5.7 のデータのフォルダーのまま 8.4 を入れると、MySQL が起動しませんでした。5.7 から 8.0 の手順は[こちら](https://dev.mysql.com/doc/refman/8.0/en/upgrading.html)です。
- **8.4 に上げる前に、8.0 で、ユーザーのパスワードの方式を変えます。** 5.7 から使っているユーザーは古い方式（`mysql_native_password`）のままで、8.4 でははじめから使えません。変えずに上げると、Exment からも root でもログインできなくなります。`mysql.user` の `plugin` が `mysql_native_password` のユーザー（`root` も）を、すべて変えてください（`mysql.session` と `mysql.sys` は、そのままにします）。

  ~~~
  SELECT user, host, plugin FROM mysql.user;
  ALTER USER 'exment_user'@'%' IDENTIFIED WITH caching_sha2_password BY '(パスワード)';
  ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '(パスワード)';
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
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# mysql-community-serverをインストールし、自動起動を有効にする
sudo dnf -y install mysql-community-server
sudo systemctl enable mysqld
sudo systemctl start mysqld
~~~



- MySQL の初期パスワードを確認します。

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#以下のようなログが出力されるので、パスワードを確認する
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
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

- MySQL にログインします。パスワードを聞かれるので、上で設定したパスワードを入力します。

~~~
mysql -u root -p
~~~
- (任意)パスワードポリシーを無効化します。ログインした状態で、次のコマンドを実行します。  
※MySQL 8.4 では、パスワードポリシーはコンポーネント（validate_password）で動いています。my.cnf に「validate_password=OFF」と書くと、MySQL が起動しなくなります。

~~~
UNINSTALL COMPONENT 'file://component_validate_password';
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

- Exment 用のデータベースとユーザーを作成します。Exment を入れるサーバーに合わせて、どちらか 1 つを実行してください。  
※ここでは、データベース名を「exment_database」、ユーザーを「exment_user」とします。

**Exment と MySQL を、同じサーバーで使用する場合**

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(exment_user用のパスワード)';
GRANT ALL ON exment_database.* TO 'exment_user'@'localhost';
FLUSH PRIVILEGES;
~~~

これで、MySQL の準備は完了です。次のファイアウォールの設定は不要です。

**Exment を、別のサーバーで使用する場合**  
※ここでは、接続元（Exment のサーバー）の IP アドレスを「192.168.137.%」とします。

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(exment_user用のパスワード)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- **（Exment を別のサーバーで使用する場合のみ）** ファイアウォールを設定し、接続元の IP アドレスからの MySQL へのアクセスのみを許可します。  
※ここでは、接続元の IP アドレスを「192.168.137.%」とします。

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~