# プラグイン作成方法
## はじめに
プラグインを開発する方のためのページです。プラグインの種類ごとの作成方法へのリンクと、すべての種類に共通するルールや特別な設定をまとめています。  
プラグインの機能や、アップロードなどの管理方法については、[プラグイン](/ja/plugin.md)をご参照ください。  
初めてプラグインを作成する方は、先に[開発者ガイド](/ja/developer)と[はじめてのプラグイン（10 分）](/ja/plugin_first)をご覧ください。config.json の項目一覧は、[プラグインリファレンス](/ja/plugin_reference#config-json-の項目)にあります。  

基本的な流れは次のとおりです（詳しくは種類ごとのページをご覧ください）。

1. 設定ファイル「config.json」を作成する
2. PHPファイル（「Plugin.php」）などのプログラムファイルを作成する
3. zipに圧縮し、Exmentの画面からアップロードする  

※管理画面ライブラリのクラスは、Exment v7.0.0以降の名前空間(「ExmentAdminCore\Admin」)で記載しています。  
v6.x以前をご利用の場合は、「Encore\Admin」に読み替えてください。詳細は[こちら](/ja/update/v7_0_0)をご確認ください。

## 作成方法リンク
作成するプラグインの種類を選択してください。

- [ボタン](/ja/plugin_quickstart_button.md)
- [イベント](/ja/plugin_quickstart_event.md)
- [ページ](/ja/plugin_quickstart_page.md)
- [ダッシュボード](/ja/plugin_quickstart_dashboard.md)
- [ビュー](/ja/plugin_quickstart_view)
- [CRUDページ](/ja/plugin_quickstart_crud)
- [バッチ](/ja/plugin_quickstart_batch.md)
- [API](/ja/plugin_quickstart_api.md)
- [バリデーション](/ja/plugin_quickstart_validate.md)
- [スクリプト](/ja/plugin_quickstart_script.md)
- [スタイル](/ja/plugin_quickstart_style.md)
- [インポート](/ja/plugin_quickstart_import)
- [エクスポート](/ja/plugin_quickstart_export)
- [ドキュメント](/ja/plugin_quickstart_document.md)
- [Docurain(PDF出力)](/ja/plugin_quickstart_docurain.md)
- [トリガー ※非推奨](/ja/plugin_quickstart_trigger.md)


## プラグイン名のnamespace
プラグインのnamespaceは、以下の法則で付けてください。
- namespaceは、 **App\Plugins\\(プラグイン名のパスカルケース)** としてください。
    - 例：プラグイン名：testplugin　→ App\Plugins\\Testplugin
    - 例：プラグイン名：customer_list　→ App\Plugins\\CustomerList
- プラグイン名には、英字・数字・`_` を使用してください。`-` や空白は PHP の namespace に使用できないため、プラグイン名にも使用できません。
- サブフォルダー内の PHP ファイルは、namespace の末尾にフォルダー名を追加します（例：`Services` フォルダー → `App\Plugins\CustomerList\Services`）。一致しない場合、アップロード時にエラーになります。なお、`resources`・`database`・`templates` フォルダーと Blade ファイルはチェックの対象外です。


## その他、特別な設定方法
基本的な作成方法に加えて、必要に応じて使用する特別な設定です。

- [プラグイン設定画面で独自の設定を行う](?id=プラグイン設定画面で独自の設定を行う)
- [複数のプラグイン種類を1つのプラグインで対応する](?id=複数のプラグイン種類を1つのプラグインで対応する)
- [インストール時に必須ライブラリチェックを行う](?id=インストール時に必須ライブラリチェックを行う)
- [インストール時にテンプレートをインストールする](?id=インストール時にテンプレートをインストールする)


### プラグイン設定画面で独自の設定を行う

プラグイン独自の設定項目を、プラグインの設定画面に追加する場合に使用します。  
例：YouTube Data APIを実行するために必要なアクセスキーを、画面から設定    

![ページ](img/plugin/plugin_page1.png)

- Plugin.phpファイルを、以下のように記載します。

~~~ php
<?php

// (1)
namespace App\Plugins\YouTubeSearch;

use ExmentAdminCore\Admin\Widgets\Box;
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Services\Plugin\PluginXXXXBase;
use GuzzleHttp\Client;

class Plugin extends PluginXXXXBase
{
    // (1)
    protected $useCustomOption = true;

    /**
     * (2) プラグインの編集画面で設定するオプション
     *
     * @param $form
     * @return void
     */
    public function setCustomOptionForm(&$form)
    {
        $form->text('access_key', 'アクセスキー')
            ->help('YouTubeのアクセスキーを入力してください。');
    }
}
~~~

- (1)「protected $useCustomOption = true;」を追加します。
- (2) 関数"public function setCustomOptionForm(&$form)"は、プラグインの設定画面で表示される項目です。  
※カスタム設定を使用するには、「protected $useCustomOption = true;」を追加してください。  
※設定した値を取得するには、関数「$this->plugin->getCustomOption('パラメータ名')」を使用してください。

### 複数のプラグイン種類を1つのプラグインで対応する
通常、1つのプラグインファイルで対応できるプラグインの種類は、1種類です。  
そのため、例えば種類「ページ」と「ダッシュボード」の両方を使いたい場合は、プラグインファイルを2つ作成しなければなりません。  
ただし、次のように記述すると、複数のプラグイン種類を1つのプラグインファイルにまとめられます。    

#### config.json修正
config.json内のplugin_typeを、以下のように修正します。

~~~
// config.json 一部抜粋
"plugin_type": "dashboard,page"
~~~

plugin_typeの値を、カンマ区切りで複数記入します。


#### phpファイル修正
※プラグイン種類が「スクリプト」「スタイル」の場合は、この処理は不要です。  
  
- 1種類の場合は「Plugin.php」としていたファイル名を、「Plugin(プラグイン種類の頭大文字).php」に変更します。
    - PluginButton.php
    - PluginEvent.php
    - PluginPage.php
    - PluginDocument.php
    - PluginBatch.php
    - PluginDashboard.php
    - etc....

- 上記ファイルを一部修正し、クラス名をファイル名と同様にします。

~~~ php
<?php

// クラス名変更（イベントの場合）
class PluginEvent extends PluginEventBase
{
~~~


#### (任意)設定用のphpファイル作成
- 「[プラグイン設定画面で独自の設定を行う](?id=プラグイン設定画面で独自の設定を行う)」で記載した独自の設定を行いたい場合、「PluginSetting.php」ファイルを作成します。  

~~~ php
// ファイル名：PluginSetting.php
<?php

namespace App\Plugins\PageMulti;

use Exceedone\Exment\Services\Plugin\PluginSettingBase;
use Exceedone\Exment\Model\CustomTable;

// クラス名：PluginSetting
class PluginSetting extends PluginSettingBase
{
    protected $useCustomOption = true;
    
    /**
     * @param [type] $form
     * @return void
     */
    public function setCustomOptionForm(&$form)
    {
        $form->text('text', 'テキスト')
            ->help('テキストを表示します。');
    }
}
~~~


#### zipに圧縮
これらのファイルを最小構成として、zipに圧縮します。  
zipファイル名は、「(plugin_name).zip」にしてください。  
- XXXX.zip
    - config.json
    - PluginDashboard.php
    - PluginPage.php
    - PluginSetting.php(任意)
    - (その他、必要なPHPファイル、画像ファイルなど)

### サンプルプラグイン
[ページ、ダッシュボード両表示](https://exment.net/downloads/sample/plugin/PageMulti.zip)  



### インストール時に必須ライブラリチェックを行う
プラグインのインストール時に、必要なライブラリがサーバーにインストールされているかをチェックできます。  
composerなどでインストールするライブラリを前提とするプラグインの場合、事前にチェックしておくことで、プラグイン実行時のエラーを防げます。    

#### 仕様
- チェックしたいライブラリ（composerでインストールするもの）のクラス名を、config.jsonに記載します。  
クラスが存在しなかった場合にユーザーにインストールを依頼するcomposer名も、同じくconfig.jsonに記載します。  

- プラグインのインストール時に、そのクラスが存在しなかった場合、プラグインのインストールはエラーになります。  
その際、画面にはインストールが必要なcomposer名が表示されます。


#### config.json修正
config.jsonに、"requirement"を追加し、以下のようなオプションを追加します。

~~~
// config.json 一部抜粋
"requirement": [
    {
        "class": "(チェックするクラス名)",
        "composer": "(クラスが存在しなかった場合に、ユーザーにインストールを実施してほしいcomposer名)"
    },
    {
        "class": "(チェックするクラス名)",
        "composer": "(クラスが存在しなかった場合に、ユーザーにインストールを実施してほしいcomposer名)"
    }
]
~~~

#### 記入例
ここでは、日本の祝日を一括で取得するライブラリ「[azuyalabs/yasumi](https://github.com/azuyalabs/yasumi)」をプラグインで使用することを想定します。

~~~
// config.json 一部抜粋
"requirement": [
    {
        "class": "\\Yasumi\\Yasumi",
        "composer": "azuyalabs/yasumi=^2.3"
    }
]
~~~

この設定を行うことで、サーバーにクラス「\Yasumi\Yasumi」がない場合、プラグインのインストール時に、エラーが表示されます。
![ページ](img/plugin/plugin_requirement.png)



### インストール時にテンプレートをインストールする
プラグインのインストール時に、[テンプレート](/ja/template)も一緒にインストールできます。  
プラグインの機能だけでなく、必要なテーブル設定なども同時に導入できます。    

#### config.json修正
config.jsonに、"templates": trueを追加します。

~~~
// config.json 一部抜粋
"templates": true
~~~

#### テンプレートファイル配置
1. プラグインフォルダーに「templates」フォルダーを作成します。

2. [テンプレート](/ja/template)のエクスポートを実施します。  

3. エクスポートしたzipファイルを解凍し、作成したプラグインフォルダー内の「templates」フォルダーに移動します。

これで、プラグインのインストール時に、テンプレートファイルが自動でインストールされます。

#### その他補足
- 該当のプラグインを削除しても、この機能でインストールしたテンプレートは削除されません。


<a id="plugin-env"></a>

### `.env` の値を使うとき
プラグインの中で `env()` をじかに使わないでください。設定のキャッシュ（`php artisan config:cache`）があるサイトでは、`.env` が読まれず、値が取れません。`config` フォルダーのファイルで `env()` を使って読み、プラグインでは `config()` で受け取ります。

```php
// config/services.php
'my_plugin' => ['key' => env('MY_PLUGIN_KEY')],

// プラグイン
$key = config('services.my_plugin.key');
```

### (非推奨)クラスに属さないPHPファイルを使用する
通常、PHPの処理はクラスの中に書きますが、クラスを使わずに関数だけを書く場合があります。  
例えば、以下のような内容です。

``` php
<?php
namespace App\Plugins\TestPluginGlobalFunction;

function testPluginGlobalFunction(){
    return true;
}
```

バージョンv4.1.0以降、プラグインの読み込みには、[spl_autoload_register](https://www.php.net/manual/ja/function.spl-autoload-register.php)を使用しています。  
この関数はclass、trait、interfaceは対応していますが、クラスに属さない関数には対応していないようです。  
そのため、通常とは異なる記載が必要です。以下の対応を実施してください。  

#### require_onceを呼び出す
呼び出し元のクラスの、コンストラクタやexecute関数などで、require_onceを実行してください。

``` php
<?php
namespace App\Plugins\TestPluginGlobalFunction;

use Exceedone\Exment\Services\Plugin\PluginBatchBase;

class Plugin extends PluginBatchBase
{
    /**
     * execute
     */
    public function execute()
    {
        // 同フォルダのfunction.php、Dir1フォルダのfunction.phpをrequire_onceする
        require_once dirname(__FILE__).'/function.php';
        require_once dirname(__FILE__).'/Dir1/function.php';

        // 実行する
        testPluginGlobalFunction();
        Dir1\testPluginGlobalFunctionDir1();
    }
}

```


#### 推奨：クラスに属するようにstatic関数を実装する
なお、他のクラスで定義した関数をstaticに呼び出す場合は、可能な限り、クラスのstatic関数として実装してください。


``` php
<?php
namespace App\Plugins\TestPluginGlobalFunction;

//　関数の定義元
class StaticFunction
{
    // staticな関数として、クラスに定義する
    public static function testPluginStaticFunction(){
        return true;
    }
}

```

``` php
<?php
namespace App\Plugins\TestPluginGlobalFunction;

use Exceedone\Exment\Services\Plugin\PluginBatchBase;

// 関数の呼び出し元
class Plugin extends PluginBatchBase
{
    /**
     * execute
     */
    public function execute()
    {
        // staticな関数として呼び出す
        StaticFunction::testPluginStaticFunction();
        Dir1\StaticFunction::testPluginStaticFunctionDir1();
    }
}

```
