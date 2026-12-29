# プラグイン(インポート)
カスタムデータへのインポート処理を、独自に実装するプラグインです。
既存システムで出力したファイルなどをExmentに取り込む場合におすすめです。

![インポート実装例](img/plugin/plugin_import2.png)   


## 作成方法
「見積書（Excel）を契約テーブルと契約明細テーブルにインポートする」プラグインを例に、作成手順を説明します。

- 見積書のヘッダ部分には契約テーブルの情報、明細部分には契約明細テーブルの情報が書かれているものとします。
- 前提として、PHP、フレームワーク[Laravel](https://readouble.com/laravel/12.x/ja/documentation.html)、PHPでExcelを操作するためのライブラリ[PhpSpreadsheet](https://github.com/PHPOffice/PhpSpreadsheet)の知識が必要です。

### config.json作成
- 以下のconfig.jsonファイルを作成します。  

~~~ json
{
    "uuid": "3f6b1c0e-7a52-4d0b-9c4e-5d2a8e61f7b4",
    "plugin_name": "PluginImportContract",
    "plugin_view_name": "契約データのインポート",
    "description": "契約データを独自ロジックでインポートします。",
    "author":  "Kajitori",
    "version": "1.0.0",
    "plugin_type": "import",
    "target_tables": "contract",
    "label": "契約インポート",
    "icon": "fa-files-o"
}
~~~

- plugin_name : プラグイン名です。半角英数で記入してください。
- uuid : プラグインを識別するための文字列です。32文字とハイフンを合わせた、合計36文字です。ほかのプラグインと重複しない値を指定してください。  
次のURLなどで生成できます。  
https://www.famkruithof.net/uuid/uuidgen
- plugin_type : importと記入してください。  
- target_tables : インポート対象のテーブル名を記入してください。  

※target_tablesは後から画面で変更できます。複数指定した場合は、それぞれのテーブルのインポートダイアログにプラグインの選択欄が表示されます。  


### PHPファイル作成
- 以下のようなPHPファイルを作成します。名前は「Plugin.php」としてください。

~~~ php
<?php
namespace App\Plugins\PluginImportContract;

use Exceedone\Exment\Services\Plugin\PluginImportBase;
use PhpOffice\PhpSpreadsheet\IOFactory;

class Plugin extends PluginImportBase{
    /**
     * execute
     */
    public function execute() {
        $path = $this->file->getRealPath();

        $reader = $this->createReader();
        $spreadsheet = $reader->load($path);

        // Sheet1のB4セルの内容で契約テーブルを読み込みます
        $sheet = $spreadsheet->getSheetByName('Sheet1');
        $client_name = getCellValue('B4', $sheet, true);
        $client = getModelName('client')::where('value->client_name', $client_name)->first();
        if (!isset($client)) {
            return ['result' => false, 'toastr' => '顧客が見つかりません：' . $client_name];
        }

        // Sheet1のヘッダ部分に記載された情報で契約データを編集します
        // statusには固定値:1を設定します
        $contract = [
            'value->contract_code' => getCellValue('B3', $sheet, true),
            'value->client' => $client->id,
            'value->status' => '1',
            'value->contract_date' => getCellValue('D4', $sheet, true),
        ];
        // 契約テーブルにレコードを追加します
        $record = getModelName('contract')::create($contract);

        // Sheet1の7行目～15行目に記載された明細情報を元に契約明細データを出力します
        for ($i = 7; $i <= 15; $i++) {
            // A列から製品バージョンコードを取得します
            $product_version_code = getCellValue("A$i", $sheet, true);
            // 製品バージョンコードが設定されていない時は次の行にスキップします
            if (!isset($product_version_code)) break;
            // 製品バージョンコードで、製品バージョンテーブルを読み込みます
            $product_version = getModelName('product_version')
                ::where('value->product_version_code', $product_version_code)->first();
            // 製品バージョンテーブルが取得できなかった場合は次の行にスキップします
            if (!isset($product_version)) continue;
            // 明細行と製品バージョンテーブルから契約明細データを編集します
            $contract_detail = [
                'parent_id' => $record->id,
                'parent_type' => 'contract',
                'value->product_version_id' => $product_version->id,
                'value->fixed_price' => getCellValue("B$i", $sheet, true),
                'value->num' => getCellValue("C$i", $sheet, true),
                'value->zeinuki_price' => getCellValue("D$i", $sheet, true),
            ];
            // 契約明細テーブルにレコードを追加します
            getModelName('contract_detail')::create($contract_detail);
        }

        return true;
    }

    /**
     * create reader
     */
    protected function createReader()
    {
        return IOFactory::createReader('Xlsx');
    }
    
}
~~~
- namespaceは、**App\Plugins\\(プラグイン名のパスカルケース)** としてください。[詳細はこちら](/ja/plugin_quickstart?id=プラグイン名のnamespace)

- Pluginクラスは、クラスPluginImportBaseを継承する必要があります。  

### zipに圧縮
上記2ファイルを最小構成として、zipに圧縮します。  
- PluginImportContract.zip
    - config.json
    - Plugin.php


### アップロード
プラグインをアップロードします。  
※アップロード方法は、[プラグイン](/ja/plugin)をご参照ください。  


### インポートの実行方法
1. プラグイン管理画面で設定した対象テーブル（target_tables）の画面で、インポートダイアログを開きます。インポートプラグインの選択欄が表示されます。
2. 登録したプラグインを選択して、「送信」ボタンをクリックします。Plugin.phpのexecute関数の内容で、インポート処理が実行されます。
![インポートダイアログ](img/plugin/plugin_import1.png)  


### サンプルプラグイン
※このサンプルプラグインを使用するには、テンプレート設定で「製品販売会社用テンプレート」を追加してください。
[契約データのインポートプラグイン](https://github.com/exment-git/plugin-sample/tree/main/import/PluginImportContract)  
[契約データの取込ファイル](https://exment.net/downloads/sample/plugin/PluginImportContract/contract_sample.xlsx)  

