# タスクスケジュール
決まった時刻に Exment の処理を自動で実行するための設定（タスクスケジュール）です。  
サーバー側で追加の設定が必要です。手順は Linux と Windows で異なります。

タスクスケジュールは、次の処理に使用します。

- データベースやファイルを、毎日決まった時刻にバックアップする。  
- 通知の設定に従って、条件に合うデータの関係者へ、決まった時刻にメールを送信する。
- 地震情報を毎分確認し、条件に合う地震があれば[安否確認](/ja/safety_check)を自動で送信する(「exment:safetywatch」コマンド)。
- 全文検索エンジン(Meilisearch)を使用している場合に、データベースとインデックスの差異を1日1回自動で修復する(「exment:meili-reconcile」コマンド)。  
※「MEILISEARCH_REPAIR_ENABLED」がtrueの場合のみ、「MEILISEARCH_REPAIR_AT」の時刻に実行されます。詳しくは、[全文検索エンジン(Meilisearch)のページ](/ja/additional_meilisearch)をご覧ください。

<figure class="dg" data-dg="cron_how" role="group" aria-label="タスクスケジュールのしくみ">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-clock"></i><div class="dg-t"><b>サーバーのタイマー</b><small>Linux：cron</small><small>Windows：タスク スケジューラ</small></div></div>
<div class="dg-arrow"><span>毎分<em>schedule:run</em></span></div>
<div class="dg-node c-violet main"><i class="dg-i i-box"></i><div class="dg-t"><b>Exment</b><small>今、実行する処理があるかを確認する</small></div></div>
<div class="dg-arrow"><span>決まった時刻に</span></div>
<div class="dg-col wide">
<div class="dg-node c-green sm"><i class="dg-i i-data"></i><div class="dg-t"><b>自動バックアップ</b><small>毎日、決まった時刻に</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>通知のメール</b><small>条件に合うデータの関係者へ</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-warn"></i><div class="dg-t"><b>安否確認</b><small>条件に合う地震があったとき</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Web サーバーと同じユーザーで動かす</b><span class="dg-chips"><span>よい</span></span><small>例：Ubuntu は www-data</small><small>レンタルサーバーは、ご自分のユーザー</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>ちがうユーザーで動かす</b><span class="dg-chips"><span>よくない</span></span><small>ログなどのファイルに、画面の側から書き込めなくなることがある</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">サーバーで設定するのは「毎分、<wbr>Exment を呼び出すこと」だけです。<wbr>いつ何を実行するかは、<wbr>Exment が決めます</figcaption>
</figure>

### 設定手順(Linux)
Web サーバーと同じユーザーで動かしてください。ちがうユーザーで動かすと、ログなどのファイルに、画面の側から書きこめなくなることがあります。例：Ubuntu は `www-data`（`sudo crontab -u www-data -e`）、レンタルサーバーはご自分のユーザーです。

**(1) 次のコマンドを実行します。**

~~~
crontab -e
~~~

**(2) Cron の設定画面が表示されるので、次の内容を記述します。**

これで、artisan schedule コマンドが毎分実行されます。あとは Exment が、決まった時刻にタスクを実行します。  
※以下は一例です。OS やサービスによって、記述方法や設定が異なる場合があります。

~~~
# 通常のLinux
* * * * * cd /(Exmentのルートディレクトリ) && php artisan schedule:run >> /dev/null 2>&1

# Xserver(管理画面で選んだ PHP と同じバージョンを、フルパスで。下記は PHP 8.3 の場合)
* * * * * cd /(Exmentのルートディレクトリ) && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1

# さくらインターネット
* * * * * cd /(Exmentのルートディレクトリ); php artisan schedule:run >> /dev/null 2>&1
~~~

> **レンタルサーバー（Xserver など）の場合**：cron で実行される `php` が、管理画面で選んだ PHP ではなく、サーバー標準の PHP になることがあります。管理画面で選んだものと同じバージョンの PHP を、フルパスで記述してください（[レンタルサーバー](/ja/install_rental)）。

### 設定手順(Windows)
- 次のコマンドを実行し、php.exe ファイルの場所（パス）をコピーします。  

~~~
where php
// C:\xampp\php\php.exe
~~~

- Windows のスタートメニューで「task」と入力し、タスク スケジューラを起動します。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows2.png)

- タスク スケジューラで、「タスクの作成」をクリックします。
![Windowsタスクスケジューラ設定](img/quickstart/task_windows6.png)

- 「全般」タブで、次のように設定します。（「名前」は任意です）
![Windowsタスクスケジューラ設定](img/quickstart/task_windows1.png)

- 「トリガー」タブをクリックします。トリガーを 2 つ作成します。  
    (1)「新規」ボタンをクリックします。  
    続いて、次のように入力します。  
    - タスクの開始：スタートアップ時
    - 繰り返し間隔：1分間
    - 継続時間：無期限
    - 「有効」にチェック  
    入力が終わったら「OK」をクリックします。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows3_1.png)

    (2)もう一度「新規」ボタンをクリックします。  
    続いて、次のように入力します。  
    - タスクの開始：タスクの作成/変更時
    - 繰り返し間隔：1分間
    - 継続時間：無期限
    - 「有効」にチェック  
    入力が終わったら「OK」をクリックします。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows3_2.png)

- 「操作」タブで、「新規」ボタンをクリックします。  
続いて、次のように入力します。
    - 操作：プログラムの開始
    - プログラム/スクリプト：先ほどコピーしたphpまでのパス
    - 引数の追加： (Exmentのルートディレクトリ)/artisan schedule:run
![Windowsタスクスケジューラ設定](img/quickstart/task_windows4.png)

- 「設定」タブで、「スケジュールされた時刻にタスクを開始できなかった場合、すぐにタスクを実行する」にチェックを入れます。
![Windowsタスクスケジューラ設定](img/quickstart/task_windows5.png)

- ノート PC の場合は、「条件」タブで、「コンピューターをAC電源で使用している場合のみタスクを開始する」のチェックを外します。
![Windowsタスクスケジューラ設定](img/quickstart/task_windows9.png)

- ここまで設定したら、「OK」をクリックします。  
ユーザーの資格情報を入力する画面が表示されるので、パスワードを入力してください。  
![Windowsタスクスケジューラ設定](img/quickstart/task_windows7.png)

- 最後に、「タスク スケジューラ ライブラリ」で作成したタスクを選択し、「実行」をクリックしてください。
![Windowsタスクスケジューラ設定](img/quickstart/task_windows8.png)

以上で設定は完了です。


## うまく動作しない場合の検証(v4.0.6以降)
うまく動作しない場合は、次の 2 つの方法で原因を切り分けてください。

| 方法 | 分かること |
| ---- | ---- |
| ログ出力 | cron やタスク スケジューラから、スケジュールが呼び出されているか |
| 直接コマンドを実行 | 通知やバックアップの設定自体が正しいか |

<figure class="dg" data-dg="cron_check" role="group" aria-label="うまく動作しないときの調べ方">
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-n corner">1</i><i class="dg-i i-file"></i><div class="dg-t"><b>ログを出力する</b><small>.env に、次の行を追加する</small><small>EXMENT_DEBUG_MODE_<wbr>SCHEDULE=true</small><small>storage/logs/laravel.log を見る</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-clock"></i>1 分ごとのログが出ない</div>
<div class="dg-node c-red"><i class="dg-i i-gear"></i><div class="dg-t"><b>cron やタスク スケジューラの設定を見直す</b><small>Exment が呼び出されていない</small></div></div>
</div>
<div class="dg-group wide c-green"><div class="dg-title"><i class="dg-i i-check"></i>1 分ごとのログが出る</div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>コマンドを直接実行する</b><small>php artisan exment:schedule</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-i i-pencil"></i><div class="dg-t"><b>想定どおりに動作しない</b><small>通知やバックアップの設定を見直す</small></div></div>
</div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">コマンドを直接実行すると、<wbr>条件に合う通知は本当に送信され、<wbr>バックアップも本当に始まります。<wbr>影響の少ない時間に行ってください。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">はじめに、<wbr>Exment が毎分呼び出されているかを確認します。<wbr>呼び出されていれば、<wbr>次に、<wbr>通知やバックアップの設定を確認します</figcaption>
</figure>

### ログ出力
ログを出力して確認することをおすすめします。  
v4.0.6 で、スケジュール実行用のデバッグログを追加しました。次の手順で確認してください。

#### 設定手順 
- .env ファイルに次の内容を追加し、保存します。

~~~
EXMENT_DEBUG_MODE_SCHEDULE=true
LOG_LEVEL=debug
~~~

`LOG_LEVEL` の行がすでにあるときは、その行を書きかえます。`LOG_LEVEL` が `error` などのときは、このログは出ません（かんたんインストール用の zip では、初期値が `error` です）。

- 次のコマンドを実行し、設定を読みこみます。

~~~
php artisan config:clear
~~~

- これで、スケジュールの定義時・実行時に、/storage/logs/laravel.log にログが出力されます。  
タスクスケジュールの設定が正しければ、1 分ごとにログが出力されます。


#### 出力ログ内容

次の表の上から順に確認してください。

| ログ | 出力されるとき | 確認すること |
| --- | --- | --- |
| `Exment schedule debug defined.` | スケジュールの定義が完了したとき | 出力されない場合は、スケジュールが正しく呼び出されていない可能性があります。cron やタスク スケジューラの設定を見直してください |
| `Exment schedule debug everyMinute called.` | 毎分 | 同上 |
| `Exment schedule debug hourly called.` | 毎時 0 分（Exment 本来のスケジュールコマンドと同じ定義） | まず、このログを確認してください。毎時出力されていれば、スケジュールは正しく動作しています |
| `Exment schedule command called.` | Exment のスケジュールコマンドの実行を開始したとき | このログが出力されているのに、通知やバックアップが想定どおりに実行されない場合は、通知やバックアップの設定値を見直してください |


#### 注意点
このログでは、スケジュールからの実行か、通常のコマンド実行かを区別できません。通常のコマンドを実行した場合にも、ログが出力されます。  
確認が終わったら、設定値 EXMENT_DEBUG_MODE_SCHEDULE を削除し、`LOG_LEVEL` を元の値に戻して、もう一度 `php artisan config:clear` を実行してください（設定のキャッシュを使っているときは `php artisan config:cache`）。


### 直接コマンドを実行
通知やバックアップが正しく動作しない場合は、Exment のスケジュールコマンドを手動で実行して確認する方法もあります。  
**実行すると、条件に合う通知は、本当に相手に送られます。バックアップも、本当に始まります。** 使っている人への影響が少ない時間に、行ってください。

次のコマンドを実行してください。

```
php artisan exment:schedule
```

このコマンドは、次の処理を行います。どちらも本来は 00 分にしか動作しませんが、コマンドを直接実行するとすぐに実行されます。

- 通知（時間の経過）のうち、「通知時間」が一致する通知の実行
- 自動バックアップのうち、「自動バックアップ開始時間(時)」が一致するバックアップの実行

このコマンドで想定どおりに動作した場合は、何らかの理由で、スケジュール（cron やタスク スケジューラ）が正しく動作していない可能性があります。  
原因調査の参考にしてください。



[←追加設定一覧へ戻る](/ja/quickstart_more)