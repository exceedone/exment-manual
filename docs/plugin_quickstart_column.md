# Plugin (column type)

A plugin that adds **new column types** to the columns of tables (plugin type `column`): for example "Color", "Postal code" or a code of your company, offered under "Column type" of the column form.

Note: available **from Exment v7.4.0**.
Note: sample: the official plugin [Exment Plugin Column Color](https://github.com/exceedone/exment-plugins/tree/main/column-color)

## How it works
- The class of the plugin (`Plugin.php`) gives the column types it adds in `columnTypes()`.
- Each column type has its **column item class** (a subclass of `CustomItem`; usually of Exment's text column `CustomColumns\Text` or another one). How the value is shown, checked and searched is decided there.
- Exment reads the types of the active plugins when it first needs the column types.
- When the plugin is turned off or removed, its column types are no longer offered. **The values of its columns stay in the records.**

## How to make one

### config.json
~~~ json
{
    "plugin_name": "MyColumnColor",
    "uuid": "(a new UUID)",
    "plugin_view_name": "Color column",
    "description": "Adds a column type for a color (#RRGGBB).",
    "author": "(author)",
    "version": "1.0.0",
    "plugin_type": "column",
    "uri": "my_column_color"
}
~~~
- Set `plugin_type` to `column`.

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

| Item | Description |
| --- | --- |
| Key (`my_color`) | The name of the column type, saved in the data. Lower case letters, digits and `_`, 3–40 characters, starting with a letter. Not a column type of Exment. Start it with the name of your plugin so that it does not clash with another plugin |
| `class` | The column item class (a subclass of `CustomItem`) |
| `label` | The name shown: text, or one per language |
| `icon` | A Font Awesome class (`fa-…`); anything else is not shown |

### The column item class (ColorItem.php)
~~~ php
<?php
namespace App\Plugins\MyColumnColor;

use Exceedone\Exment\ColumnItems\CustomColumns\Text;

class ColorItem extends Text
{
    // how it is shown: upper case
    protected function _text($v)
    {
        return is_null($v) || $v === '' ? null : strtoupper(strval($v));
    }

    // what can be saved: #RRGGBB only
    protected function setValidates(&$validates)
    {
        parent::setValidates($validates);
        $validates[] = 'nullable';
        $validates[] = 'regex:/\A#[0-9A-Fa-f]{6}\z/';
    }
}
~~~
- Extending the text column (`Text`), it is saved, searched, sorted and given a search index as a text column.

## Rules for safety
- The name of a column type is shown as text (never as HTML).
- What a column shows is **escaped** as Exment's text columns are: a column type cannot show HTML as it is.
- When two plugins give the same key, the first one read is used. A key of Exment, a key not of the form above, or a class that is not a `CustomItem` is not registered (and is logged).

## Installing
Zip the inside of the plugin folder and upload it on the [Plugin](/plugin) page. The new type then appears under "Column type" of the column form of a table.

## Related
- [Plugin](/plugin)
- [Column](/column)
