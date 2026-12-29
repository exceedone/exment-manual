# プラグイン(バッチ)
決まった周期で、または管理者が指定したタイミングで、独自の処理を実行するプラグインです。
毎日必ず実行する処理などを追加したい場合におすすめです。


## 作成方法
「論理削除しているデータを、物理削除する」バッチを例に、作成手順を説明します。
※Exmentでは標準で、画面から削除したデータは「論理削除」となり、データベースに残ります。
このデータを完全に削除（物理削除）するバッチです。  
<span class="red">※実行すると、ゴミ箱のデータと、その添付ファイルは元に戻せません。先に[バックアップ](/ja/backup)を取り、テスト用のサイトで試してください。</span>

### config.json作成
- 以下のconfig.jsonファイルを作成します。  

~~~ json
{
    "uuid": "b5c0a5d2-2716-4161-98d0-b490c1ebc521",
    "plugin_name": "harddelete_data",
    "plugin_view_name": "データの物理削除",
    "description": "論理削除しているすべてのデータを、完全に削除します。",
    "author":  "Kajitori",
    "version": "1.0.0",
    "plugin_type": "batch",
    "batch_hour": 0,
    "batch_cron": "0 0 * * *"
}
~~~

- plugin_name : プラグイン名です。半角英数で記入してください。
- uuid : プラグインを識別するための文字列です。32文字とハイフンを合わせた、合計36文字です。ほかのプラグインと重複しない値を指定してください。  
次のURLなどで生成できます。  
https://www.famkruithof.net/uuid/uuidgen
- plugin_type : batchと記入してください。  
- batch_hour(任意) : プラグインを毎日実行する時刻(時)です。0～23の整数で記入してください。
- batch_cron(任意) : 上級者向けです。プラグインを実行するタイミングを、cron記法で記入します。バッチを起動するタイミングを柔軟に指定できます。

※batch_hourとbatch_cronは、後から画面で変更できます。config.jsonに記述した値は、アップロード後の初期値になります。更新版をアップロードすると、画面で変えた値も、config.jsonの値に戻ります。


### PHPファイル作成
- 以下のようなPHPファイルを作成します。名前は「Plugin.php」としてください。

~~~ php
<?php
namespace App\Plugins\HarddeleteData;

use Exceedone\Exment\Services\Plugin\PluginBatchBase;
use Exceedone\Exment\Model\CustomTable;

class Plugin extends PluginBatchBase{
    /**
     * execute
     */
    public function execute() {
        // 添付ファイルの記録（document）は、最後に削除します
        $tables = CustomTable::all()->sortBy(function ($table) {
            return $table->table_name === 'document' ? 1 : 0;
        });

        foreach($tables as $table){
            $modelname = getModelName($table);
            if(!isset($modelname)){
                continue;
            }

            $modelname::onlyTrashed()->chunkById(100, function ($values) {
                foreach ($values as $value) {
                    $value->forceDelete();
                }
            });
        }
    }
    
}
~~~
- namespaceは、**App\Plugins\\(プラグイン名のパスカルケース)** としてください。[詳細はこちら](/ja/plugin_quickstart?id=プラグイン名のnamespace)

- プラグイン画面で設定した「バッチの実行時間(時)」または「バッチ実行cron」のタイミングになったとき、または`php artisan exment:batch`コマンドを実行したときに、プラグインが呼び出され、Plugin.php内のexecute関数が実行されます。詳しくは、下の[バッチの起動方法](?id=バッチの起動方法)をご確認ください。

- Pluginクラスは、クラスPluginBatchBaseを継承しています。  

### zipに圧縮
上記2ファイルを最小構成として、zipに圧縮します。  
- HarddeleteData.zip
    - config.json
    - Plugin.php


### アップロード
プラグインをアップロードします。アップロード方法は、[プラグイン](/ja/plugin)をご参照ください。

- バッチ処理は、アップロード直後は有効フラグが「無効」になっており、自動では実行されません。実行するには、[プラグイン](/ja/plugin)画面で有効フラグを切り替えてください。
- **この設定のほかに、タスクスケジュールの設定が必要です**。詳細は[タスクスケジュール](/ja/additional_task_schedule)をご確認ください。


### バッチの起動方法
アップロードしたバッチを起動する方法は、次の3つです。

| 方法 | 実行されるタイミング |
| ---- | ---- |
| バッチの実行時間(時)指定 | 毎日、指定した時刻 |
| バッチ実行cron指定 | cron記法で指定したタイミング |
| コマンド実行 | コマンドを実行したとき(手動) |

#### バッチの実行時間(時)指定
プラグイン設定画面の「バッチの実行時間(時)」に、0～23を入力します。
毎日、その時刻にプラグインが実行されます。（例：「5」と設定した場合、毎日5:00にプラグインを実行）
![プラグイン画面](img/plugin/plugin_batch1.png)  

#### バッチ実行cron指定
上級者向けです。プラグインを実行するタイミングを、cron記法で入力できます。
※この設定を記入した場合、上の「バッチの実行時間(時)」は無効になります。
![プラグイン画面](img/plugin/plugin_batch2.png)  

#### コマンド実行
コマンドラインから、任意のタイミングでバッチを手動実行することもできます。
以下のコマンドのいずれかを実行してください。

~~~
# プラグインID指定
php artisan exment:batch 1

# plugin_name(プラグイン名)指定
php artisan exment:batch --name=harddelete_data

# uuid指定
php artisan exment:batch --uuid=b5c0a5d2-2716-4161-98d0-b490c1ebc521
~~~

<span class="red">※有効フラグが「無効」でも、コマンドを実行するとプラグインは動きます。この例では、ゴミ箱のデータが完全に削除されます。実行する前に、指定したプラグインが正しいか確認してください。</span>


### サンプルプラグイン
[データの物理削除プラグイン](https://github.com/exment-git/plugin-sample/tree/main/batch/HarddeleteBatch)  
- 論理削除済のデータを物理削除するバッチです。  
  
[外部データベース連携](https://github.com/exment-git/plugin-sample/tree/main/batch/PluginSyncBatch)  
- 外部データベースに保存された情報をExmentのテーブルに一括で取り込むバッチです。  
- 事前準備として、以下の処理を実行してください。
    1. Exmentの「設定：データと画面」（以前のバージョンから使っているサイトでは「管理者設定」）→テンプレートから、[テンプレート](https://exment.net/downloads/sample/template/city_template.zip)をインポートします。  
    2. 外部データベースを作成します。本プラグインではMySQLのサンプルデータベース「world」を利用しています。[公式サイト](https://dev.mysql.com/doc/index-other.html)からzipをダウンロードして解凍し、お使いのMySQL（またはMariaDB）環境でSQLを実行してください。
![MySQLダウンロード画面](img/plugin/plugin_event1.png)  
    3. Exmentの「設定：システム」→プラグインから、[プラグイン](https://github.com/exment-git/plugin-sample/tree/main/batch/PluginSyncBatch)をアップロードします。  
    4. プラグインの設定画面を開き、2.で作成した外部データベースの接続情報を入力して保存してください。  
![プラグイン設定画面](img/plugin/plugin_event2.png)  
