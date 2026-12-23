# (上級者向け)自動アップデート
Exment の新しいバージョンがリリースされたときに、自動でアップデートするための設定です。  
毎日決まった時刻に実行される処理（定期実行処理）を、サーバーに登録します。

- 通常のアップデート手順や、アップデートされるバージョンの範囲については、[アップデート](/ja/update)をご覧ください。

> <span class="red bold">2026 年 12 月 14 日より前にダウンロードしたアップデートバッチで自動アップデートしている方へ</span>：最後のデータベースの更新の手前で止まっていることがあります。アップデートバッチを新しいもの（2 行目が `v1.4.0` 以上。Exment 6.2・7.0・7.1 のサイトは `v1.4.1` 以上）に上書きして、一度だけ自分で実行してください。詳しくは[自動で更新している方へ](/ja/update_auto_force)をご覧ください。

> <span class="red bold">Exment 6.2・7.0・7.1 のサイトへ</span>：自動アップデートには、2 行目が `v1.4.1` 以上のアップデートバッチをお使いください（Linux・Xserver・さくら）。Windows 用（ExmentUpdateWindows.bat）は、まだ `v1.4.0` です。Windows 用は確かめ中です。6.2・7.0・7.1 のサイトは、コマンドで更新してください。それより前のバッチで更新したサイトは、`php artisan exment:update` をもう 1 回実行し（確認の質問が出たら yes）、`php artisan migrate:status` に Pending が残っていないことを確かめてください。

## 自動アップデート仕様
登録した処理は、実行のたびに次のことを行います。

- Web APIを実行し、Exmentの最新バージョン情報(1)を取得する
- インストールされているExmentのバージョン(2)を取得する
- (2)より(1)が新しければ、アップデートバッチを実行する
- なお、(2)が「dev」からはじまるバージョンであれば、アップデートは行わない

## 設定方法
Linux と Windows で手順が異なります。

| サーバー | 参照先 | 使用するもの |
|---|---|---|
| Linux（さくらインターネット、XServer を含む） | 設定手順(Linux) | アップデートバッチ、ExmentAutoUpdate.bash、jq、cron |
| Windows | 設定手順(Windows) | アップデートバッチ、ExmentAutoUpdate.exe、タスクスケジューラ |

### 設定手順(Linux)
**(1) アップデートバッチを配置する**

[アップデートバッチ](/ja/update)をダウンロードし、Exment のプロジェクトフォルダーに配置します。  
環境に合わせて、次のファイルをダウンロードしてください。

- さくらインターネットの場合 : ExmentUpdateLinuxSakura.sh
- XServerの場合 : ExmentUpdateLinuxXserver.sh
- それ以外の場合 : ExmentUpdateLinux.sh

> アップデートを行うシェルが更新されましたので、[アップデート](/ja/update)をご確認いただき、差し替えをお願いします。  
シェルファイルの2行目に「v1.4.0」以上のバージョンが記載されていることをご確認ください（v1.4.0 から、本番のサイトでも止まらずにデータベースを更新します。[自動で更新している方へ](/ja/update_auto_force)）。Exment 6.2・7.0・7.1 のサイトは「v1.4.1」以上をお使いください（v1.4.1 から、これらの版でもデータベースを更新します。6.2 で新しい Composer（2.9 以上）が `composer update` を止めたときは、Exment だけを更新します）。Windows 用（ExmentUpdateWindows.bat）は、まだ `v1.4.0` です。Windows 用は確かめ中です。6.2・7.0・7.1 のサイトは、コマンドで更新してください。

**(2) 更新チェック用のバッチをダウンロードする**

Exment のプロジェクトのルートディレクトリで、次のコマンドを実行します。

~~~
wget https://exment.net/downloads/cmd/ExmentAutoUpdate.bash
chmod 775 ExmentAutoUpdate.bash
~~~

**(3) 「jq」をインストールする**

「jq」というライブラリを使用します。次のコマンドで、「jq」コマンドがインストールされているかを確認します。

```
jq --help
```

- 「コマンドがありません」などと表示された場合は、jq コマンドがインストールされていません。  
[公式ドキュメントの方法](https://jqlang.org/download/)で、jq コマンドをインストールしてください。

**(4) アップデートバッチに、composer のパスを記述する**

composer のパスを調べます。任意のディレクトリで次のコマンドを実行し、結果をコピーします。

```
which composer
# 結果例
# /home/xxx/usr/local/bin/composer
```

ダウンロードしたExmentUpdateLinux.sh(または、ExmentUpdateLinuxSakura.sh、ExmentUpdateLinuxXserver.sh)を編集します。  
ファイル内の composer_path の値を、「which composer」の結果に書き換えます。

```
# composer_path=''
# 下記に修正
composer_path='/home/xxx/usr/local/bin/composer'
```

**(5) cron に登録する**

次のコマンドを実行します。

~~~
crontab -e
~~~

cron の設定画面が表示されるので、次の内容を記述します。

~~~

###以下の記述を追加
(実行する分) (実行する時) * * * cd /(Exmentのルートディレクトリ); bash ExmentAutoUpdate.bash
# 例：パス/var/www/exment配下のExmentを、毎日3:00に実行する場合
0 3 * * * cd /var/www/exment; bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log  2>&1
~~~


#### 以下、XServerの場合、追加で実施

- 次のコマンドを実行し、HOME のパスを調べます。

```
echo $HOME
# 結果例
# /home/xxx
```

- 次に、ダウンロードしたExmentUpdateLinuxXserver.shを編集します。  
home_path の値を、「echo $HOME」の結果に書き換えます。

```
# home_path=''
# 下記に修正。最後に「/」は付けないこと
home_path='/home/xxx'
```


#### 設定完了
- 以上で、毎日決まった時刻に ExmentAutoUpdate.bash が実行されます。最新バージョンがあれば、自動でアップデートされます。
- 自動アップデートの実行ログは、storage/logs/ExmentAutoUpdate.log に出力されます。




### 設定手順(Windows)
**(1) アップデートバッチと、自動アップデートのプログラムを配置する**

1. Windows 用のファイル（ExmentUpdateWindows.bat、`v1.4.0`）は準備中です。直した版を公開するまで、使わないでください。タスク スケジューラなどで自動で動かしている場合は、自動の実行を止めてください。Windows のサイトは、コマンドで更新してください（[アップデート](/ja/update)の「B. コマンドで行う」）。

2. [こちら](https://exment.net/downloads/cmd/ExmentAutoUpdateWindows.zip)から、自動アップデートプログラムの zip ファイルをダウンロードします。

3. ダウンロードした zip ファイルを解凍し、"ExmentAutoUpdateWindows"フォルダーごと、Exment のプロジェクトフォルダーに配置します。

```
# フォルダ階層(一部)
- app
- bootstrap
- config
- ExmentUpdateWindows.bat
- ExmentAutoUpdateWindows
    - ExmentAutoUpdate.exe
    - ExmentAutoUpdate.exe.config
    - Newtonsoft.Json.dll
```

> ExmentAutoUpdate.exe は、新しい版を見つけられないことがあります（版を調べる先が古いため）。手で更新してください。

**(2) タスクスケジューラに登録する**

1. Windows のメニューで「task」と入力し、タスクスケジューラを起動します。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows2.png)

2. タスクスケジューラで、「タスクの作成」をクリックします。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows6.png)

3. 「全般」タブで、次のように設定します。（「名前」は任意です）  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows1.png)

4. 「トリガー」タブをクリックし、トリガーを作成します。  
    (1)「新規」ボタンをクリックします。  
    次に、以下のように入力します。  
    - タスクの開始：スケジュールに従う
    - 開始：開始する日付と実行時刻
    - 間隔：1日
    - 「有効」にチェック  
    入力が終わったら「OK」をクリックします。  
![Windowsタスクスケジューラ設定](img/quickstart/task_update_windows1.png)

5. 「操作」タブで、「新規」ボタンをクリックします。  
次に、以下のように入力します。
    - 操作：プログラムの開始
    - プログラム/スクリプト：配置した「ExmentAutoUpdate.exe」のパス

    ![Windowsタスクスケジューラ設定](img/quickstart/task_update_windows2.png)

6. ノート PC の場合は、「条件」タブで「コンピューターをAC電源で使用している場合のみタスクを開始する」のチェックを外します。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows9.png)

7. ここまで設定したら、「OK」をクリックします。  
ユーザーの資格情報を入力する画面が表示されるので、パスワードを入力してください。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows7.png)

8. 設定が終わったら、「タスク スケジューラ ライブラリ」で作成したタスクを選択し、「実行」をクリックしてください。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows8.png)

以上で設定は完了です。





#### 設定完了
- 以上で、毎日決まった時刻に ExmentAutoUpdate.exe が実行されます。最新バージョンがあれば、自動でアップデートされます。

