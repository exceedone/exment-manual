# インストール時にエラーが発生したら
サーバーの環境やバージョンによっては、インストール時などにエラーが発生することがあります。  
このページでは、エラーごとの対処方法をまとめています。  

## コマンド「php artisan exment:install」時にエラーが発生した場合
コマンド「php artisan exment:install」の実行時に、次のエラーが発生することがあります。

~~~
 Illuminate\Database\QueryException  : SQLSTATE[42000]: Syntax error or access
 violation: 1071 Specified key was too long; max key length is 767 bytes (SQL: alter table `users` add unique `users_email_unique`(`email`))
~~~

- 原因：MySQLのバージョンが5.7.7未満の場合に発生します。
- 対処：MySQLを8.0以上にアップデートしてください。

## 初回インストール後、管理画面にアクセス時、「SQLSTATE[HY000] [2002] Permission denied」エラーが発生する
ApacheからMySQLに接続するときに、SELinux（Linuxのセキュリティ機能）の設定が必要な場合があります。  
このエラーが発生した場合は、次のコマンドを実行してください。

~~~
sudo setsebool -P httpd_can_network_connect_db=1
~~~


## レンタルサーバーで、「composer require」などのコマンドを実行時に、「Killed」と表示される
メモリの負荷が高いときに発生することがあります（常に発生するわけではありません）。  
この場合は、コマンドの先頭に「nice -n 20」を付けて、composerを実行してください。コマンドの優先度を下げて実行します。

~~~
nice -n 20 composer .....
~~~

※この方法でも、再度「Killed」と表示されることがあります。あらかじめご了承ください。

