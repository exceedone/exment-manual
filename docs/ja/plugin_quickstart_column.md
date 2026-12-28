# プラグイン（列の種類）
※Exment **v8.0.0 から**使えます。

カスタム列に、新しい「列の種類」を足すプラグインです。標準の列の種類（1 行テキスト・数値・日付・選択肢など）にない入力や表示を使いたいときに使います。たとえば「色（#rrggbb）を入れて、一覧に色の見本を出す」列を作れます。

## 使えるようにする
初めは使えません。「[機能の管理](/ja/feature)」で **「列の種類（プラグイン）」** を使うにすると、列の設定画面の「列の種類」に、プラグインの列の種類が出ます。

- オフのあいだは、列の種類の一覧に出ず、新しい列も作れません（URL に直接送っても作りません）。
- もう作った列は、オフにしてもそのまま使えます。

## 主な仕様
- 1 つのプラグインで、1 つの列の種類を足します。
- 列の種類の名前は `plugin_` ＋ プラグインの名前（スネークケース）です。例：プラグイン名 `ColorColumn` → `plugin_color_column`。
- 列の種類の一覧には、プラグインの表示名で出ます。アイコンは、クラスの定数 `ICON`（Font Awesome のクラス）です。
- 列の値は、標準の列と同じように保存され、検索・取り込み・書き出しでも使えます。

## 作成方法

### config.json
`plugin_type` を `column` にします。

```json
{
    "plugin_name": "ColorColumn",
    "plugin_view_name": "色",
    "explain": "色（#rrggbb）を入れる列です。一覧に色の見本を出します。",
    "uuid": "（新しい UUID）",
    "author": "（作った人）",
    "version": "1.0.0",
    "plugin_type": "column"
}
```

### Plugin.php
`Exceedone\Exment\Services\Plugin\PluginColumnBase` を継承します。何も書かないと、1 行テキストと同じ動きです。変えたいところだけ上書きします。

| 上書きするもの | 変わるところ |
|---|---|
| `getAdminFieldClass()` / `setAdminOptions(&$field)` | フォームの入力欄 |
| `text()` / `html()` | 一覧とデータの詳細画面の表示 |
| `setValidates(&$validates)` | 入力の確かめ（Laravel のバリデーションのルール） |
| `setCustomColumnOptionForm(&$form)` | 列の設定画面の、この列の種類の設定 |
| 定数 `ICON` | 列の種類の一覧のアイコン |

```php
<?php

namespace App\Plugins\ColorColumn;

use Exceedone\Exment\Services\Plugin\PluginColumnBase;

class Plugin extends PluginColumnBase
{
    public const ICON = 'fa-paint-brush';

    // #rrggbb だけを受けつける
    protected function setValidates(&$validates)
    {
        parent::setValidates($validates);
        $validates[] = 'regex:/\A#[0-9a-fA-F]{6}\z/';
    }

    // 一覧と詳細画面に、色の見本を出す
    public function html()
    {
        $value = strval($this->value());
        if (preg_match('/\A#[0-9a-fA-F]{6}\z/', $value) !== 1) {
            return esc_html($value);
        }
        return '<span style="display:inline-block;width:1em;height:1em;background:' . $value . '"></span> ' . esc_html($value);
    }
}
```

- `html()` で値を出すときは、`esc_html()` などで必ずエスケープしてください。
- 列の種類のクラスが `PluginColumnBase` を継承していないときは、その列の種類は使えません（ログに記録します）。

### アップロード
config.json と Plugin.php を zip にして、[プラグイン](/ja/plugin)の画面からアップロードします。「機能の管理」で「列の種類（プラグイン）」を使うにして、列の設定画面で列を作ります。

## 関連項目
- [プラグイン](/ja/plugin)
- [カスタム列の設定](/ja/column)
- [機能の管理](/ja/feature)
