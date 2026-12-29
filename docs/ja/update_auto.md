# (上級者向け)自動アップデート
Exment の新しいバージョンがリリースされたときに、自動でアップデートするための設定です。  
毎日決まった時刻に実行される処理（定期実行処理）を、サーバーに登録します。

- 通常のアップデート手順や、アップデートされるバージョンの範囲については、[アップデート](/ja/update)をご覧ください。

> <span class="red bold">2026 年 12 月 14 日より前にダウンロードしたアップデートバッチで自動アップデートしている方へ</span>：最後のデータベースの更新の手前で止まっていることがあります。アップデートバッチを新しいもの（2 行目が `v1.4.0` 以上。Exment 6.2・7.0・7.1 のサイトは `v1.4.1` 以上）に上書きして、一度だけ自分で実行してください。詳しくは[自動で更新している方へ](/ja/update_auto_force)をご覧ください。Windows 用は `v1.4.2` 以上です。

> <span class="red bold">Exment 6.2・7.0・7.1 のサイトへ</span>：自動アップデートには、2 行目が `v1.4.1` 以上のアップデートバッチをお使いください。それより前のバッチで更新したサイトは、`php artisan exment:update` をもう 1 回実行し（確認の質問が出たら yes）、`php artisan migrate:status` に Pending が残っていないことを確かめてください。Windows 用は `v1.4.2` 以上です。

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
| Windows | 設定手順(Windows) | アップデートバッチ（手で動かします） |

### 設定手順(Linux)
**(1) アップデートバッチを配置する**

[アップデートバッチ](/ja/update)をダウンロードし、Exment のプロジェクトフォルダーに配置します。  
環境に合わせて、次のファイルをダウンロードしてください。

- さくらインターネットの場合 : ExmentUpdateLinuxSakura.sh
- XServerの場合 : ExmentUpdateLinuxXserver.sh
- それ以外の場合 : ExmentUpdateLinux.sh

> アップデートを行うシェルが更新されましたので、[アップデート](/ja/update)をご確認いただき、差し替えをお願いします。  
シェルファイルの2行目に「v1.4.0」以上のバージョンが記載されていることをご確認ください（v1.4.0 から、本番のサイトでも止まらずにデータベースを更新します。[自動で更新している方へ](/ja/update_auto_force)）。Exment 6.2・7.0・7.1 のサイトは「v1.4.1」以上をお使いください（v1.4.1 から、これらのバージョンでもデータベースを更新します。6.2 で新しい Composer（2.9 以上）が `composer update` を止めたときは、Exment だけを更新します）。Windows 用は `v1.4.2` 以上です。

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
(実行する分) (実行する時) * * * cd /(Exmentのルートディレクトリ); bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log 2>&1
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
- 自動アップデートのあとの朝は、ログと、[Exment の版](/ja/update?id=1-現在のバージョンを確認する)を見てください。うまくいかなかったときは、[更新の前の版に戻す](/ja/update?id=更新の前の版に戻す)の手順で戻せます。




### 設定手順(Windows)
Windows では、自動で動かすためのファイルはありません。次のように、手動で行ってください。

1. [アップデートバッチ ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat)をダウンロードし、Exment のプロジェクトフォルダーに配置します。

2. コマンド プロンプトで、Exment のプロジェクトフォルダーに移ってから、`ExmentUpdateWindows.bat` を実行します。くわしくは、[アップデート](/ja/update)をご覧ください。

> 前に ExmentAutoUpdate.exe をタスク スケジューラに登録した方は、そのタスクを止めてください。ExmentAutoUpdate.exe は、新しいバージョンを見つけられないことがあります（バージョンを調べる先が古いため）。
