# プラグイン(バリデーション)
カスタムデータの保存時と削除時に、独自のバリデーション(入力内容のチェック)を実行するプラグインです。
文字種や桁数のチェックは、カスタム列の設定で行えます。より複雑なチェックや項目間の関連チェックを行いたい場合に、このプラグインをおすすめします。

![バリデーション実装例](img/plugin/plugin_validate1.png)   

> 2つの値を単純に比較するバリデーションなら、[画面での設定](/ja/table?id=_2つの列を比較)もお試しください。

![2つの列を比較の設定例](img/table/compare1.png)    

## 作成方法

### config.json作成
- 以下のconfig.jsonファイルを作成します。  

~~~ json
{
    "plugin_name": "PluginDemoValidator",
    "uuid": "63d80590-4aad-11e9-b475-0800200c9a66",
    "plugin_view_name": "Plugin Validator",
    "description": "カスタムテーブルのバリデーションを行います。",
    "author": "(Your Name)",
    "version": "1.0.0",
    "target_tables": "test_table",
    "plugin_type": "validator"
}
~~~

- plugin_name : 半角英数で記入してください。
- uuid : プラグインを識別するための文字列です。32文字とハイフンを合わせた、合計36文字です。ほかのプラグインと重複しない値を指定してください。  
次のURLなどで生成できます。  
https://www.famkruithof.net/uuid/uuidgen
- plugin_type : validatorと記入してください。  
- (任意)target_tables : バリデーション対象のテーブル名を記入してください。  


### PHPファイル作成
- 以下のようなPHPファイルを作成します。名前は「Plugin.php」としてください。

~~~ php
<?php
namespace App\Plugins\PluginDemoValidator;

use Exceedone\Exment\Services\Plugin\PluginValidatorBase;
class Plugin extends PluginValidatorBase
{
    /**
     * Plugin Validator
     */
    public function validate()
    {
        ///// (v3.7.5より追加)バリデーションを呼び出した実行元の種類を取得する場合。特定の呼び出し方でのみバリデーションを実施する場合などにご利用ください
        \Log::debug($this->called_type);
        ///// $this->called_typeの種類
        // form : 画面
        // api : API
        // import : データインポート
        // null : それ以外(他のプラグインなど)

        // 入力値を取得する
        $xpos = array_get($this->input_value, 'xpos');
        $ypos = array_get($this->input_value, 'ypos');

        if (isset($xpos) && isset($ypos)) {
            if (intval($xpos) >= intval($ypos)) {
                // エラーメッセージを設定する（キー：列名、値：メッセージ）
                $this->messages['ypos'] = 'YにはXよりも大きな値を入力してください。';
                // 戻り値にfalse（エラー発生）を返す
                return false;
            }
        }

        // 戻り値にtrue（正常）を返す
        return true;
    }

    public function validateDestroy($custom_value)
    {
        // (v6.0.2より追加)falseを返した場合、データ削除せずに、'message'に設定したエラーメッセージを画面に表示します。
        if ($custom_value->getValue('priority') > 3) {
            return [
                'status'  => false,
                'message' =>  '重要度が高いデータは削除できません。',
            ];
        } else {
            // trueを返した場合、データ削除します。
            return [
                'status'  => true
            ];
        }
    }
}
~~~

- namespaceは、**App\Plugins\\(プラグイン名のパスカルケース)** としてください。[詳細はこちら](/ja/plugin_quickstart?id=プラグイン名のnamespace)

- **保存するとき**：プラグイン管理画面で設定した「対象テーブル」のデータを保存する直前に、プラグインが呼び出され、Plugin.php内のvalidate関数が実行されます。
    - validate関数がtrueを返した場合、処理はそのまま続行されます。
    - falseを返した場合、処理を中断して、プロパティ$messagesに設定したエラーメッセージを画面に表示します。$messagesが空のときは、falseを返しても保存されます。必ず1件以上のメッセージを設定してください。

- **削除するとき**：「対象テーブル」のデータを削除する直前に、プラグインが呼び出され、Plugin.php内のvalidateDestroy関数が実行されます。
    - validateDestroy関数で'status'がtrueの配列を返した場合、データが削除されます。
    - 'status'がfalseの配列を返した場合、処理を中断して、'message'に設定したエラーメッセージを画面に表示します。

- Pluginクラスは、クラスPluginValidatorBaseを継承しています。
PluginValidatorBaseは、次のプロパティなどを持っています。validate関数の中で、これらのプロパティを参照できます。
プロパティの詳細については、[プラグインリファレンス](/ja/plugin_reference.md)をご覧ください。
    - $custom_table：呼び出し元のカスタムテーブル
    - $original_value：変更前のカスタムデータ値
    - $input_value：画面の入力値

### zipに圧縮
上記2ファイルを最小構成として、zipに圧縮します。  
zipファイル名は、「(plugin_name).zip」にしてください。  
- PluginDemoValidator.zip
    - config.json
    - Plugin.php


### サンプルプラグイン
[お知らせ表示順チェック](https://github.com/exment-git/plugin-sample/tree/main/validation/PluginValidatorTest)  
- お知らせテーブルの表示順が100を超える場合はエラーにするサンプルです。  

