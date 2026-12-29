# プラグイン(ボタン)
Exmentの一覧画面またはフォーム画面にボタンを追加し、クリック時に処理を実行できます。  
このページでは、プラグイン(ボタン)の作成方法を、3つの例（通常のボタン・独自ボタン・ファイルダウンロード）で説明します。  

![ボタン実装例](img/plugin/plugin_button1.png)   

## ボタンの種類

- ##### 通常のボタン
プラグイン設定で保存した、ボタンの見出し・色・アイコンなどでボタンを生成し、画面に配置します。  
ボタンクリック後の処理を実装します。

- ##### 独自ボタン(v3.4.1より対応)
独自の形式で、ボタンを表示できます。  
ボタン表示時の処理を実装します。


## ボタンの表示条件

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| grid_menubutton | 一覧画面のメニューボタン | データ一覧画面の上部にボタンを追加し、クリック時にイベントを発生させます。 |
| calendar_menubutton | カレンダービューのメニューボタン | カレンダービューの上部にボタンを追加し、クリック時にイベントを発生させます。 |
| form_menubutton_show | データ詳細画面のメニューボタン | データ詳細画面の上部にボタンを追加し、クリック時にイベントを発生させます。 |
| form_menubutton_create | データ新規作成画面のメニューボタン | データの新規作成画面の上部にボタンを追加し、クリック時にイベントを発生させます。 |
| form_menubutton_edit | データ更新画面のメニューボタン | データの更新画面の上部にボタンを追加し、クリック時にイベントを発生させます。 |

## 作成方法

### config.json作成
- 以下のconfig.jsonファイルを作成します。  

~~~ json
{
    "plugin_name": "PluginDemoButton",
    "uuid": "6f0777c0-8e36-11ea-ab12-0800200c9a66",
    "plugin_view_name": "Plugin Button",
    "description": "プラグインボタンを実行するテストです。",
    "author": "(Your Name)",
    "version": "1.0.0",
    "plugin_type": "button",
    "event_triggers": "grid_menubutton",
    "target_tables": "information"
}
~~~

- plugin_nameは、半角英数で記入してください。
- uuidは、32文字列+ハイフンの、合計36文字の文字列です。プラグインを一意にするために使用します。  
以下のURLなどで生成してください。  
https://www.famkruithof.net/uuid/uuidgen
- plugin_typeは、buttonと記入してください。  
- event_triggers(ボタンの表示条件)をあらかじめ指定する場合、「ボタンの表示条件」の名称を、カンマ区切りで入力してください。
- target_tablesをあらかじめ指定する場合、カスタムテーブルのテーブル名を、カンマ区切りで入力してください。


### PHPファイル作成
- 以下のようなPHPファイルを作成します。名前は「Plugin.php」としてください。

~~~ php
<?php
namespace App\Plugins\PluginDemoButton;

use Exceedone\Exment\Services\Plugin\PluginButtonBase;
class Plugin extends PluginButtonBase
{
    /**
     * Plugin Button
     */
    public function execute()
    {
        \Log::debug('Plugin calling');
        

        // 戻り値による画面遷移の詳細 ----------------------------------------------------
        // true : 「実行完了しました！」と画面右上に表示し、その画面でリロードする
        return true;

        // true : 「○○が正常に完了しました！この後は××の処理を行ってください」と、独自メッセージを表示する
        // return [
        //     'result' => true,
        //     'swaltext' => '○○が正常に完了しました！この後は××の処理を行ってください',
        // ];

        // true : 「実行完了しました！」と表示し、別のページにリダイレクトする
        // return redirect('https://github.com/exceedone/exment');
        // return redirect(admin_url('/'));

        // false : 「○○のエラーが発生しました」と、独自エラーメッセージを表示する
        // return [
        //     'result' => false,
        //     'swaltext' => '○○のエラーが発生しました',
        // ];


        // (v3.4.1対応)「一覧画面のメニューボタン」から呼び出しを行った場合 ---------
        // 一覧画面でチェックを行っていたデータの、CustomValueオブジェクト一覧。\Illuminate\Support\Collection型
        // $custom_values = $this->selected_custom_values; 
    }

    /**
    * (v3.4.3対応)画面にボタンを表示するかどうかの判定。デフォルトはtrue
    * 
    * @return bool true: 描写する false 描写しない
    */
    public function enableRender(){
        // 例1：選択しているデータのidが偶数の場合ボタンを表示する
        //return $this->custom_value->id % 2 === 0;

        // カスタム列の値「status」が「active」の場合にボタンを表示する
        // return $this->custom_value->getValue('status')  === 'active';

        return true;
    }
}
~~~
- namespaceは、`App\Plugins\(プラグイン名のパスカルケース)` としてください。[詳細はこちら](/ja/plugin_quickstart?id=プラグイン名のnamespace)

- enableRenderで`$this->custom_value`を使えるのは、データ詳細画面とデータ更新画面のボタンだけです。一覧画面と新規作成画面では値がないため、使う前に`isset($this->custom_value)`で確かめてください。

- プラグイン管理画面で登録したトリガーの条件に合致すると、プラグインが呼び出され、Plugin.php内のexecute関数が実行されます。  

- Pluginクラスは、クラスPluginButtonBaseを継承しています。  
PluginButtonBaseは、呼び出し元のカスタムテーブル$custom_table、テーブル値$custom_valueなどのプロパティを持っています。  
execute関数が呼び出された時点で、これらのプロパティに値が代入されます。  
プロパティの詳細については、[プラグインリファレンス](plugin_reference.md)をご参照ください。  

- (v3.4.3対応) 登録されているデータに応じてボタンの表示・非表示を制御する場合は、メソッド"enableRender"を実装します。  
ボタンを表示する場合はtrueを、非表示にする場合はfalseを返してください(デフォルトはtrueです)。


### zipに圧縮
上記2ファイルを最小構成として、zipに圧縮します。  
zipファイル名は、「(plugin_name).zip」にしてください。  
- PluginDemoButton.zip
    - config.json
    - Plugin.php
    - (その他、必要なPHPファイル、画像ファイルなど)



## 作成方法(独自ボタンを表示)

> この機能はv3.4.1から対応しています。

独自の形式で、ボタンを表示できます。以下の用途でご利用ください。  

- 複数のボタンを並べて表示する。
- ドロップダウン形式のボタンを表示する。
- 特定の条件を満たした場合のみ、ボタンを表示する。条件の判定は独自ロジックを使用する。

ここでは、「データ詳細画面で、そのデータの『前へ』『次へ』のボタンを表示する」サンプルを作成します。


### config.json作成
通常の作成方法と同様です。

``` json
{
    "plugin_name": "PluginCustomButton",
    "uuid": "6f0777c0-8e36-11ea-ab12-0800200c9a12",
    "plugin_view_name": "Plugin Custom Button",
    "description": "独自のプラグインボタンを追加するテストです。",
    "author": "(Your Name)",
    "version": "1.0.0",
    "plugin_type": "button",
    "event_triggers": "form_menubutton_show",
    "target_tables": "information"
}
```

### PHPファイル作成
- 以下のようなPHPファイルを作成します。名前は「Plugin.php」としてください。

~~~ php
<?php
namespace App\Plugins\PluginCustomButton;

use Exceedone\Exment\Services\Plugin\PluginButtonBase;
class Plugin extends PluginButtonBase
{
    /**
     * Plugin Trigger
     */
    public function execute()
    {
    }
    
    /**
     * デフォルトのボタン表示に代わり、独自のボタンを追加する処理
     *
     * @return void
     */
    public function render(){
        $buttons = [];

        // keys. true: 「次」、false：「前」
        $keys = [true, false];
        foreach($keys as $key){
            // 前後の値を取得
            $value = $this->getNextOrPrevId($key);
            
            // 値が存在すれば、ボタンを追加する
            if(!is_null($value)){
                $buttons[] = [
                    'href' => $value->getUrl(),
                    'target' => '_top',
                    ($key ? 'icon_right' : 'icon') => $key ? 'fa-arrow-right' : 'fa-arrow-left',
                    'label' => $value->getLabel(),
                ];
            }
        }

        // button.blade.phpでボタンを描写する
        return $this->pluginView('buttons', ['buttons' => $buttons]);
    }

    /**
     * 次もしくは前のデータを取得する
     *
     * @param boolean $isNext true: 次のデータ、false: 前のデータ
     * @return CustomValue
     */
    protected function getNextOrPrevId(bool $isNext){
        $query = $this->custom_table->getValueModel()->query();   
        $query->where('id', ($isNext ? '>' : '<'), $this->custom_value->id);

        $query->orderBy('id', ($isNext ? 'asc' : 'desc'));

        return $query->first();
    }
}
~~~

- namespace名、Pluginクラスの継承、命名といった基本的なルールは、通常のボタン作成時と同様です。

- プラグイン管理画面で登録したトリガーの条件に合致すると、プラグインが呼び出され、Plugin.php内の"render()"メソッドが実行されます。

- render()メソッド内で、resources/views内のviewを表示します。

### PHPファイル(blade)作成

~~~ php
@foreach($buttons as $button)
<div class="btn-group pull-right" style="margin-right: 5px">
    <a href="{{ array_get($button, 'href')}}" class="btn btn-sm {{ array_get($button, 'btn_class', 'btn-default') }}" title="{{ array_get($button, 'label')}}" target="{{ array_get($button, 'target', '_blank')}}">
        @if(array_has($button, 'icon'))
        <i class="fa {{ array_get($button, 'icon') }}"></i>
        &nbsp;
        @endif

        <span class="hidden-xs">{{ array_get($button, 'label')}}</span>

        @if(array_has($button, 'icon_right'))
        &nbsp;
        <i class="fa {{ array_get($button, 'icon_right') }}"></i>
        @endif
    </a>
</div>
@endforeach
~~~

### zipに圧縮
通常のボタンと同様に、zipに圧縮してアップロードします。


### サンプルプラグイン
[「次へ」「前へ」ボタンを表示(独自ボタン)](https://github.com/exment-git/plugin-sample/tree/main/button/PluginCustomButton)  





## 作成方法(ファイルダウンロード)

> この機能はv4.3.3から対応しています。

プラグインでファイルをダウンロードするサンプルです。  

ここでは、ユーザーがアバターを使用していない場合に表示されるユーザー画像をダウンロードします。


### config.json作成
通常の作成方法と同様です。

``` json
{
    "plugin_name": "TestPluginDownload",
    "uuid": "e9b18218-2cc6-acea-e5cf-36b88ced5a62",
    "plugin_view_name": "Plugin file download test",
    "description": "プラグインによって、ファイルをダウンロードするテストです。",
    "author": "Kajitori",
    "version": "1.0.0",
    "plugin_type": "button",
    "event_triggers": "form_menubutton_show",
    "target_tables": "information"
}
```

### PHPファイル作成
- 以下のようなPHPファイルを作成します。名前は「Plugin.php」としてください。

~~~ php
<?php
namespace App\Plugins\TestPluginDownload;

use Exceedone\Exment\Services\Plugin\PluginButtonBase;

class Plugin extends PluginButtonBase
{
    /**
     * Plugin Button
     */
    public function execute()
    {
        // base64文字列、Content-Type、ファイル名を配列で返却する
        $base_path = base_path('public/vendor/exment/images/user.png');
        $fileName = 'user.png';
        return [
            'fileBase64' => base64_encode(\File::get($base_path)),
            'fileContentType' => \File::mimeType($base_path),
            'fileName' => $fileName,
            
            // 任意：「ダウンロードが完了しました」メッセージを表示する
            'swaltext' => 'ダウンロードが完了しました',
        ];
    }
}
~~~

- namespace名、Pluginクラスの継承、命名といった基本的なルールは、通常のボタン作成時と同様です。

- execute関数の戻り値として、以下の値を配列で返します。
    - fileBase64 : ファイルのbase64文字列
    - fileContentType : ファイルのContent-Type
    - fileName : ダウンロード時のファイル名

### zipに圧縮
通常のボタンと同様に、zipに圧縮してアップロードします。


### サンプルプラグイン
[匿名ユーザー画像ダウンロード](https://github.com/exment-git/plugin-sample/tree/main/button/TestPluginDownload)  

