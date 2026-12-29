# バックアップ・リストア（SQL Server）
データベースに SQL Server を使用している場合に、Exment のデータを手動でバックアップ・リストア（復元）する手順です。  

## 概要
SQL Server を使用している場合は、Exment の画面からバックアップ・リストアを実行できません。次の 2 つを手動で行ってください。

| 対象 | 方法 |
| ---- | ---- |
| データベース | Microsoft SQL Server Management Studio (SSMS)で、バックアップとリストアを行います |
| ファイル（下の 4 種類） | エクスプローラーなどで、フォルダーごと別の場所にコピーします。必要なときに元の場所へ戻します |

- プラグインファイル
- 添付ファイル
- ログファイル
- 設定ファイル

<figure class="dg" data-dg="bsql_what" role="group" aria-label="SQL Server のときに、バックアップする物">
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-data"></i>1. データベース</div>
<div class="dg-node c-blue"><i class="dg-i i-window"></i><div class="dg-t"><b>SSMS でバックアップする</b><small>Exment の画面からは実行できない</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>.bak ファイル</b><small>作成されたことを確認する</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-folder"></i>2. ファイル</div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>フォルダーごとコピーする</b><small>添付ファイル・プラグイン</small><small>ログ・設定・.env</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-download"></i><div class="dg-t"><b>別のフォルダーや外部メディア</b><small>エクスプローラーなどで</small></div></div>
</div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">添付ファイルとプラグインは、<wbr>データベースのデータと対応しています。<wbr>2 つを、<wbr>同じタイミングで取ってください。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">データベースとファイルの、<wbr>両方が必要です</figcaption>
</figure>

## データベースのバックアップ
SQL Server のバックアップを作成する手順です。  
任意のタイミングで実行してください。  

- Microsoft SQL Server Management Studio (SSMS)を起動します。  
**※sysadmin サーバーロール、db_owner データベースロール、db_backupoperator データベースロールのいずれかを持つユーザーでログインしてください。**
![バックアップ画面](img/backup/sqlserver1.png)  

- バックアップするデータベースを右クリックし、「タスク」→「バックアップ」を選択します。  
![バックアップ画面](img/backup/sqlserver2.png)  

- 「データベースのバックアップ」画面で「バックアップの種類：完全」を選択し、バックアップ先の「追加」をクリックします。  
![バックアップ画面](img/backup/sqlserver3.png)  

- 「バックアップ先の選択」ダイアログが表示されます。保存先のフォルダーとファイル名を指定して、「OK」をクリックします。  
![バックアップ画面](img/backup/sqlserver4.png)  

- 「データベースのバックアップ」画面に戻り、「OK」をクリックします。バックアップが始まり、完了するとメッセージが表示されます。   
![バックアップ画面](img/backup/sqlserver5.png)  

- 指定したバックアップ先に、バックアップファイル（.bak）が作成されていることを確認してください。

## 各種ファイルのバックアップ
次のファイルは、サーバーの決まったフォルダーにあります。エクスプローラーなどで、別のフォルダーや外部メディアへフォルダーごとコピーしてください。
  
~~~
プラグインファイル：(プロジェクトのルートディレクトリ)/storage/app/plugins
添付ファイル　　　：(プロジェクトのルートディレクトリ)/storage/app/admin
アーカイブ　　　　：(プロジェクトのルートディレクトリ)/storage/app/data_archive（［データのアーカイブ］を使っているとき）
ログファイル　　　：(プロジェクトのルートディレクトリ)/storage/logs
設定ファイル　　　：(プロジェクトのルートディレクトリ)/config
.envファイル　　　：(プロジェクトのルートディレクトリ)/.env
~~~
    
**※.env ファイルには、Laravel の重要な設定が含まれています。バックアップしておくことをおすすめします。ただし、リストアのときに、そのまま上書きしないでください**。

## データベースのリストア

<figure class="dg" data-dg="bsql_restore" role="group" aria-label="リストアの順番">
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-n corner">1</i><i class="dg-i i-data"></i><div class="dg-t"><b>今の状態をバックアップする</b><small>データベースとファイルを、別の名前で</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">2</i><i class="dg-i i-check"></i><div class="dg-t"><b>ファイルの名前と日付を確認する</b><small>使用している人がいないことも</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-restore"></i><div class="dg-t"><b>データベースを復元する</b><small>SSMS で</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-folder"></i><div class="dg-t"><b>ファイルを元に戻す</b><small>同じタイミングで取ったもの</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-update"></i><div class="dg-t"><b>バージョンがちがうときは更新する</b><small>php artisan exment:update</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>ログファイルは、別の名前で保存する</b><span class="dg-chips"><span>よい</span></span><small>今のログが残る</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>.env を、そのまま上書きする</b><span class="dg-chips"><span>よくない</span></span><small>重要な設定が入っているため</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">リストアすると、<wbr>バックアップのあとに入れたデータは、<wbr>なくなります。<wbr>必ず 1 から始めます</figcaption>
</figure>

SQL Server のバックアップからデータベースを復元する手順です。  
Exment を使用しているユーザーがいないことを確認してから実行してください。  

<span class="red bold">リストアすると、今のデータは、バックアップを取ったときのデータに置きかわります。バックアップのあとに入力・変更したデータは、なくなります。</span>

リストアの前に、次のことをしてください。

1. **今の状態のバックアップを取ります。** 上の[データベースのバックアップ](?id=データベースのバックアップ)と[各種ファイルのバックアップ](?id=各種ファイルのバックアップ)の両方を、別の名前で保存します。うまくいかなかったときは、これをリストアすると、今の状態に戻せます。
2. **リストアするファイルの名前と日付、リストア先のデータベースの名前を確かめます。**

- Microsoft SQL Server Management Studio (SSMS)を起動します。  
**※sysadmin サーバーロールまたは dbcreator サーバーロールを持つユーザー、またはデータベースの所有者 (dbo)でログインしてください。**
![バックアップ画面](img/backup/sqlserver1.png)  

- リストアするデータベースを右クリックし、「タスク」→「復元」→「データベース」を選択します。  
![バックアップ画面](img/backup/sqlserver6.png)  

- 「データベースの復元」画面で「ソース：デバイス」を選択し、「...」をクリックして「バックアップデバイスの選択」ダイアログを開きます。  
![バックアップ画面](img/backup/sqlserver7.png)  

- 「追加」をクリックすると、「バックアップファイルの検索」ダイアログが表示されます。復元するバックアップファイルを選択して、「OK」をクリックします。  
![バックアップ画面](img/backup/sqlserver8.png)  

- 「バックアップデバイスの選択」ダイアログに、選択したファイルが追加されていることを確認して、「OK」をクリックします。  
![バックアップ画面](img/backup/sqlserver9.png)  

- 「データベースの復元」画面に戻ります。「ページの選択：オプション」を選択して、オプションタブを開きます。「復元オプション：既存のデータベースを上書きする」と「サーバー接続：接続先のデータベースへの既存の接続を閉じる」にチェックを入れて、「OK」をクリックします。  
![バックアップ画面](img/backup/sqlserver10.png)  

- 復元が完了すると、メッセージが表示されます。  
![バックアップ画面](img/backup/sqlserver11.png)  


### リストア時の注意
- バックアップを作成したときの Exment のバージョンと、現在インストールされている Exment のバージョンが異なる場合は、リストアのあとにデータベースの更新が必要です。  
例： バックアップ時点のバージョン：v7.2.0　現在のバージョン：v7.3.0　→データベースの更新が必要  
この場合は、リストアのあとに次のコマンドを実行してください。  

~~~
php artisan exment:update
~~~
    
**※新しいバージョンの Exment でバックアップしたデータベースを、古いバージョンの Exment にリストアすることはできません**。


## 各種ファイルのリストア
コピーしておいたファイルを、エクスプローラーなどでフォルダーごと元の場所に戻します。  

- プラグインファイルと添付ファイルは、データベースのデータと対応しています。同じタイミングでバックアップしたものを、データベースと一緒にリストアしてください。
- ログファイルは上書きせず、別の名前を付けて同じフォルダーに保存することをおすすめします。
- 別のサーバーにリストアするときは、戻す先の `.env` の `APP_KEY` を、前の `.env` と同じ値にしてください。列の暗号化を使っているときは、`DATA_ENCRYPTION_KEYS` も同じ値にします。値がちがうと、暗号化したデータを読めません。
  
~~~
プラグインファイル：(プロジェクトのルートディレクトリ)/storage/app/plugins
添付ファイル　　　：(プロジェクトのルートディレクトリ)/storage/app/admin
アーカイブ　　　　：(プロジェクトのルートディレクトリ)/storage/app/data_archive（［データのアーカイブ］を使っているとき）
ログファイル　　　：(プロジェクトのルートディレクトリ)/storage/logs
設定ファイル　　　：(プロジェクトのルートディレクトリ)/config
~~~

## データのアーカイブを使わないでください（SQL Server）
現在のバージョンでは、データベースに SQL Server をお使いの場合、［データのアーカイブ］で保存したデータを元に戻せません。**修正したバージョンが出るまで、アーカイブを使わないでください。** データはアーカイブのファイルに残っています。「アーカイブのファイルが見つかりません。」と表示されても、ファイルは残っています。今後のバージョンで修正する予定です。修正したバージョンにアップデートすると、今あるアーカイブのファイルから戻せます。

- 「自動でアーカイブ（日より古い）」の日数を、すべての対象で空にして、［保存］を押してください。テーブルのデータは、一覧の［設定を変更］を開いて空にし、［保存］を押します。日数が残っていると、毎晩アーカイブします。
- もう作ったアーカイブは、消さずに取っておいてください。［ゴミ箱へ］にも入れないでください。ゴミ箱に入れてあるものは、「完全に削除される日」の前に［ゴミ箱から戻す］を押してください。
- アーカイブのファイルのフォルダー（`storage/app/data_archive`）も、バックアップでコピーしてください。
