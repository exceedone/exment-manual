## プラグイン(API)
Exmentに、新しいAPIを追加するプラグインです。
[APIリファレンス](https://exment.net/reference/ja/webapi.html)にない機能を追加したいときにご利用ください。

## はじめに
ExmentのAPIプラグインは、PHPのフレームワーク[Laravel](https://readouble.com/laravel/12.x/ja/) を使用して開発します。  
APIの開発を行う場合には、特にLaravelの知識がある方が開発することをおすすめします。

## 作成方法

### サンプル
ここではサンプルとして、「カスタム列の名前から、カスタム列情報を取得する」APIを作成します。

- サンプルプラグインは[こちら](https://github.com/exment-git/plugin-sample/tree/main/api/PluginDemoAPI)  


### config.json作成
- 以下のconfig.jsonファイルを作成します。  

~~~ json

{
    "plugin_name": "PluginDemoAPI",
    "uuid": "50716af0-05d3-11ea-aaef-0800200c9a66",
    "plugin_view_name": "API Plugin Sample",
    "description": "列名からカスタム列情報を取得するサンプルAPIです。",
    "author": "Kajitori",
    "version": "1.0.0",
    "plugin_type": "api",
    "uri": "sampleapi",
    "route": [
        {
            "uri": "column",
            "method": [
                "get"
            ],
            "function": "column"
        }
    ]
}

~~~

- plugin_nameは、半角英数で記入してください。
- uuidは、プラグインを識別するための文字列です。32文字とハイフンで、合計36文字です。ほかのプラグインと重複しない値を指定してください。  
次のURLなどで生成できます。  
https://www.famkruithof.net/uuid/uuidgen
- plugin_typeは、apiと記入してください。  
- uriには、このプラグイン共通のエンドポイントを記入してください。後から、プラグイン管理画面で変更できます。
- routeには、処理ごとのエンドポイントとHTTPメソッド、Controller内でのメソッド名を一覧で定義します。
    - uri：ページ表示のためのuriです。実際のURLは、「http(s)://(ExmentのURL)/api/plugins/(プラグイン共通のエンドポイント)/(指定したuri)」になります。  
    - method：HTTPメソッドです。get,post,put,deleteで記入してください。
    - function：実行するController内のメソッド名です。
    - 例：プラグイン共通のエンドポイントを「sampleapi」、処理毎のuriが「column」、methodが「get」の場合、「http(s)://(ExmentのURL)/api/plugins/sampleapi/column（メソッド：GET）」。

> ※API の URL は、v8.0 のセットアップの画面で新しく入れたサイトの形です（`http(s)://(ExmentのURL)/api/plugins/sampleapi/column`）。v7.2.1 より前に入れたサイトは、画面と同じく `/admin` を足します（例：`http(s)://(ExmentのURL)/admin/api/plugins/sampleapi/column`）。v7.2.1〜v7.3 で入れたサイトは、このままです。アップデートしても URL は変わりません。詳しくは[URLに含む「admin」の変更・削除](/ja/additional_prefix)をご覧ください。

### Pluginファイル作成

#### メインロジック作成
以下のようなPHPファイルを作成します。ファイル名は「Plugin.php」としてください。

~~~ php
<?php

// (1)
namespace App\Plugins\PluginDemoAPI;

use Exceedone\Exment\Enums\ErrorCode;
use Exceedone\Exment\Enums\Permission;
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Services\Plugin\PluginApiBase;
use Validator;

class Plugin extends PluginApiBase
{
    /**
     * (2) column
     *
     * カラム名からカスタム列情報を取得するサンプルです
     *
     * @return mixed
     */
    public function column()
    {
        // リクエストパラメータをチェックします（tableとcolumnはそれぞれ必須）
        $validator = Validator::make(request()->all(), [
            'table' => 'required',
            'column' => 'required',
        ]);
        if ($validator->fails()) {
            return abortJson(400, [
                'errors' => $this->getErrorMessages($validator)
            ], ErrorCode::VALIDATION_ERROR());
        }

        // リクエストパラメータからテーブル名とカラム名を取得します
        $table_name = request()->get('table');
        $column_name = request()->get('column');

        // カスタムテーブル情報を取得します
        $custom_table = CustomTable::where('table_name', $table_name)->first();
        if (!isset($custom_table)) {
            return abort(400);
        }

        // (3) 権限があるかチェックします
        if (!$custom_table->hasPermission(Permission::AVAILABLE_ACCESS_CUSTOM_VALUE)) {
            return abortJson(403, trans('admin.deny'));
        }

        // カスタム列情報を取得します
        $column = $custom_table->custom_columns()->where('column_name', $column_name)->first();
        if (!isset($column)) {
            return abort(400);
        }

        return $column;
    }
}
~~~

- (1) namespaceは、**App\Plugins\\(プラグイン名のパスカルケース)** としてください。[詳細はこちら](/ja/plugin_quickstart?id=プラグイン名のnamespace)

また、クラス名は「Plugin」とし、PluginApiBaseを継承してください。

- (2) クラス内のpublicメソッド名は、config.jsonのfunctionに記載の名称になります。  

- (3) カスタムテーブル情報のメソッドhasPermissionを呼び出すと、現在のユーザーがそのテーブルの権限を持っているかをチェックできます。チェックできる権限は、次のとおりです。
    - AVAILABLE_ACCESS_CUSTOM_VALUE：アクセス権限
    - AVAILABLE_VIEW_CUSTOM_VALUE：参照権限
    - AVAILABLE_EDIT_CUSTOM_VALUE：編集権限
    - AVAILABLE_ALL_CUSTOM_VALUE：全データアクセス権限
    - AVAILABLE_ALL_EDIT_CUSTOM_VALUE：全データ編集権限


### zipに圧縮
上記2ファイルを最小構成として、zipに圧縮します。  
zipファイル名は、「(plugin_name).zip」にしてください。  
- PluginDemoAPI.zip
    - config.json
    - Plugin.php
    - (その他、必要なPHPファイル等)


### アクセス
次のURLで、APIにアクセスします。
http(s)://(ExmentのURL)/api/plugins/(プラグイン共通のエンドポイント)/(routeのuri)  

例：プラグイン共通のエンドポイントが"sampleapi"、routeのuriが"column"の場合  
http(s)://(ExmentのURL)/api/plugins/sampleapi/column


### その他
- プラグインで作成したAPIにアクセスするには、APIスコープを「plugin」にする必要があります。（トークン取得時に指定してください。）

- 特定のID値のデータを取得する場合など、URLでパラメータを指定したいときは、config.jsonのroute→uriに、以下のような記述を追加してください。「{id}」や「{table}」のように指定できます。

~~~ json

{
    "route": [
        {
            "uri": "tablecolumn/{table}/{column}",
            "method": [
                "get"
            ],
            "function": "tablecolumn"
        }
    ]
}

~~~

~~~ php

/**
    * カラム名からカスタム列情報を取得するサンプルです
    * ※URLでテーブル名とカラム名を指定しています
    * @return mixed
    */
public function tablecolumn($table, $column)
{
    // カスタムテーブル情報を取得します
    $custom_table = CustomTable::where('table_name', $table)->first();
    if (!isset($custom_table)) {
        return abort(400);
    }

    // 権限があるかチェックします
    if (!$custom_table->hasPermission(Permission::AVAILABLE_ACCESS_CUSTOM_VALUE)) {
        return abortJson(403, trans('admin.deny'));
    }

    // カスタム列情報を取得します
    $custom_column = $custom_table->custom_columns()->where('column_name', $column)->first();
    if (!isset($custom_column)) {
        return abort(400);
    }

    return $custom_column;
}

~~~

### サンプルプラグイン
[APIサンプル](https://github.com/exment-git/plugin-sample/tree/main/api/PluginDemoAPI)  
