# プラグイン（列の種類）

テーブルの列に、**新しい列の種類**を足すプラグインです（プラグインの種類 `column`）。たとえば「色」「郵便番号」「社内のコード」など、Exment にない入力の形を、列の設定の「列の種類」から選べるようにします。

※Exment **v7.4.0 から**使えます。
※見本：公式プラグイン [Exment Plugin Column Color（色の列）](https://github.com/exceedone/exment-plugins/tree/main/column-color)

## しくみ
- プラグインのクラス（`Plugin.php`）が、足す列の種類を `columnTypes()` で返します。
- 列の種類ごとに、**列の部品のクラス**（`CustomItem` の子。ふつうは Exment の文字の列 `CustomColumns\Text` などを継承）を作ります。値の見せ方・入力の確かめ・検索などは、このクラスで決めます。
- Exment は、列の種類を最初に使うときに、有効なプラグインの種類を読みます。
- プラグインを無効にする・削除すると、その列の種類は選べなくなります。**その種類の列の値は、データに残ります**。

## 作成方法

### config.json
~~~ json
{
    "plugin_name": "MyColumnColor",
    "uuid": "（新しい UUID）",
    "plugin_view_name": "色の列",
    "description": "色（#RRGGBB）を入れる列の種類を足します。",
    "author": "（作者）",
    "version": "1.0.0",
    "plugin_type": "column",
    "uri": "my_column_color"
}
~~~
- `plugin_type` は `column` にします。

### Plugin.php
~~~ php
<?php
namespace App\Plugins\MyColumnColor;

use Exceedone\Exment\Services\Plugin\PluginColumnBase;

class Plugin extends PluginColumnBase
{
    public function columnTypes(): array
    {
        return [
            'my_color' => [
                'class' => ColorItem::class,
                'label' => ['ja' => '色', 'en' => 'Color'],
                'icon' => 'fa-paint-brush',
            ],
        ];
    }
}
~~~

| 項目 | 内容 |
| --- | --- |
| キー（`my_color`） | 列の種類の名前です。データに保存されます。小文字の英字・数字・`_` で 3〜40 文字、英字で始めます。Exment の列の種類と同じ名前は使えません。ほかのプラグインとぶつからないように、プラグインの名前で始めてください |
| `class` | 列の部品のクラス（`CustomItem` の子） |
| `label` | 列の種類の表示名。文字か、言語ごとの配列 |
| `icon` | Font Awesome のクラス（`fa-…`）。形が違うときは出しません |

### 列の部品のクラス（ColorItem.php）
~~~ php
<?php
namespace App\Plugins\MyColumnColor;

use Exceedone\Exment\ColumnItems\CustomColumns\Text;

class ColorItem extends Text
{
    // 見せ方：大文字にする
    protected function _text($v)
    {
        return is_null($v) || $v === '' ? null : strtoupper(strval($v));
    }

    // 入力の確かめ：#RRGGBB だけ
    protected function setValidates(&$validates)
    {
        parent::setValidates($validates);
        $validates[] = 'nullable';
        $validates[] = 'regex:/\A#[0-9A-Fa-f]{6}\z/';
    }
}
~~~
- 文字の列（`Text`）を継承すると、保存・検索・並べ替え・検索インデックスは文字の列と同じに動きます。

## 安全のための決まり
- 列の種類の表示名は、文字として扱います（HTML にはなりません）。
- 列の値の表示は、Exment の文字の列と同じく**エスケープ**されます。列の種類のクラスから HTML をそのまま出すことはできません。
- 同じキーが 2 つあるときは、先に読んだほうを使います。Exment の列の種類と同じキー・決まりに合わないキー・`CustomItem` の子でないクラスは、登録されません（ログに残ります）。

## 入れる
プラグインのフォルダーの中身を zip にして、[プラグイン](/ja/plugin)の画面でアップロードします。そのあと、テーブルの列の設定の「列の種類」に、足した種類が出ます。

## 関連
- [プラグイン](/ja/plugin)
- [列の設定](/ja/column)
