# Plugin (column type)
Note: available **from Exment v8.0.0**.

A plugin that adds a new "column type" to the custom columns. Use it when you need an input or a display that the standard column types (one-line text, number, date, select and so on) do not have. For example, a column where you enter a color (#rrggbb) and the list shows a sample of the color.

## Turning it on
It is off at first. Turn on **"Column types (plugins)"** in [Feature management](/feature); the column types of the plugins then appear under "Column type" on the column settings page.

- While it is off, they are not in the list of column types, and no new column of them is made (not even when the URL is called directly).
- Columns already made keep working while it is off.

## Main points
- One plugin adds one column type.
- The name of the column type is `plugin_` + the name of the plugin in snake case. Example: the plugin `ColorColumn` → `plugin_color_column`.
- The list of column types shows the display name of the plugin. The icon is the class constant `ICON` (a Font Awesome class).
- The values are saved as those of the standard columns, and work in the search, the import and the export.

## How to make one

### config.json
Set `plugin_type` to `column`.

```json
{
    "plugin_name": "ColorColumn",
    "plugin_view_name": "Color",
    "explain": "A column for a color (#rrggbb). The list shows a sample of the color.",
    "uuid": "(a new UUID)",
    "author": "(the author)",
    "version": "1.0.0",
    "plugin_type": "column"
}
```

### Plugin.php
Extend `Exceedone\Exment\Services\Plugin\PluginColumnBase`. With nothing written, it works as a one-line text. Override only what you want to change.

| What to override | What changes |
|---|---|
| `getAdminFieldClass()` / `setAdminOptions(&$field)` | The input of the form |
| `text()` / `html()` | The display in the list and on the page of a record |
| `setValidates(&$validates)` | The checks of the input (Laravel validation rules) |
| `setCustomColumnOptionForm(&$form)` | The settings of this column type on the column settings page |
| The constant `ICON` | The icon in the list of column types |

```php
<?php

namespace App\Plugins\ColorColumn;

use Exceedone\Exment\Services\Plugin\PluginColumnBase;

class Plugin extends PluginColumnBase
{
    public const ICON = 'fa-paint-brush';

    // only #rrggbb
    protected function setValidates(&$validates)
    {
        parent::setValidates($validates);
        $validates[] = 'regex:/\A#[0-9a-fA-F]{6}\z/';
    }

    // a sample of the color in the list and on the page of a record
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

- Always escape a value you put out in `html()`, with `esc_html()` or the like.
- When the class of the column type does not extend `PluginColumnBase`, the column type cannot be used (it is written to the log).

### Upload
Zip config.json and Plugin.php and upload the zip on the [Plugin](/plugin) page. Turn on "Column types (plugins)" in "Feature management" and make the column on the column settings page.

## Related
- [Plugin](/plugin)
- [Custom column settings](/column)
- [Feature management](/feature)
