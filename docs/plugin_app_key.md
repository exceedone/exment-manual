# Plugin secrets and APP_KEY
What a plugin that keeps secrets such as passwords or tokens does so that `APP_KEY` can be changed (`php artisan exment:app-key`).  
This page is for the people who make plugins. For the steps of changing `APP_KEY`, see [Protecting secrets](/secrets?id=changing-app_key).

Note: This feature is available in Exment v7.3.2 or later.

## Every plugin does one of two things
After `APP_KEY` is changed, and before the old keys (`APP_PREVIOUS_KEYS`) are forgotten, Exment checks that every secret of the plugins has moved to the new key.  
So a plugin does one of these:

| Plugin | What it does |
|---|---|
| Keeps no encrypted secret in its own tables or the like | Writes `"app_key_secrets": "none"` in `config.json` |
| Keeps encrypted secrets in its own tables or the like | Has an `AppKeySecrets` class that hands them to Exment |

- A plugin that does neither is "not checked". `php artisan exment:app-key status` names it under "Plugins not checked", and `forget-previous` cannot be used while it is there.
- Secrets in the settings of a plugin (the settings made with `setCustomOptionForm`, `plugins.options`) are found and moved by Exment itself, nested values too. If that is all your plugin keeps, `"none"` is enough.

## A plugin with no secrets
Add one line to `config.json`.

```json
{
    "plugin_name": "MyPlugin",
    "plugin_view_name": "My Plugin",
    "uuid": "(an ID of 36 characters)",
    "plugin_type": "page",
    "app_key_secrets": "none"
}
```

## A plugin with secrets (AppKeySecrets)
Put `AppKeySecrets.php` in the plugin's folder, with the class `App\Plugins\(plugin name)\AppKeySecrets`. The name is `plugin_name` in PascalCase.

- It has a static method `appKeySecrets(\Closure $convert, bool $dryRun): array`.
- It implements the interface `Exceedone\Exment\Services\Encryption\AppKeyMigratable`. A plugin that also runs on an Exment before v7.3.2 may have the method alone, without the interface (earlier versions do not have the interface).

### What the method does
1. It hands each of its secrets to `$convert`.
2. `$convert` returns:

| Key | Meaning |
|---|---|
| `state` | `current` (fine as it is), `move` (to move), `unreadable` (no key reads it), `failed` (read with an old key, but could not be moved) |
| `new` | For `move`, the value to save instead. `null` otherwise, and always `null` when `$dryRun` is `true` |

3. When `$dryRun` is `false` and `state` is `move`, it saves `new`. Before saving, it locks the row and reads it again, and saves only when the value is still the one it gave to `$convert`.
4. It returns the counts as `['current' => n, 'move' => n, 'unreadable' => n, 'failed' => n]`.

- Values made with `encrypt()` or `encryptString()` keep their form: `$convert` encrypts them again with the current `APP_KEY`. They are still read with `decrypt()` or `decryptString()`.
- Values in Exment's forms (values starting with `app:`, or values of the keys of the encrypted columns) are put in Exment's current form.
- A value that is not a secret is `current`.
- For `status` and `migrate --dry-run`, `$dryRun` is `true`. Nothing is saved then (and `$convert` gives no value to save).
- A `failed` value is not saved. It still needs the old key, so `forget-previous` cannot be used while any value is `failed`.
- If the method throws, the plugin's name is written to the log and it counts as one `failed`.
- The result is shown in the `plugin_tables` row of `status`.

### Example
A plugin that keeps secrets made with `encrypt()` in the column `secret_enc` of its table `my_plugin_hooks`:

```php
<?php

namespace App\Plugins\MyPlugin;

use Exceedone\Exment\Services\Encryption\AppKeyMigratable;
use Illuminate\Support\Facades\DB;

class AppKeySecrets implements AppKeyMigratable
{
    public static function appKeySecrets(\Closure $convert, bool $dryRun): array
    {
        $counts = ['current' => 0, 'move' => 0, 'unreadable' => 0, 'failed' => 0];

        $rows = DB::table('my_plugin_hooks')->whereNotNull('secret_enc')->get(['id', 'secret_enc']);
        foreach ($rows as $row) {
            $result = $convert($row->secret_enc);
            $counts[$result['state']]++;

            if ($dryRun || $result['state'] !== 'move') {
                continue;
            }
            // lock the row, read it again, and save only when it has not changed
            DB::transaction(function () use ($row, $result) {
                $now = DB::table('my_plugin_hooks')->where('id', $row->id)->lockForUpdate()->value('secret_enc');
                if ($now === $row->secret_enc) {
                    DB::table('my_plugin_hooks')->where('id', $row->id)->update(['secret_enc' => $result['new']]);
                }
            });
        }

        return $counts;
    }
}
```

## Read password settings with trydecrypt()
The password fields of a plugin's settings (`EncPassword`) are still saved with `encrypt()` in v7.3.2.

- Read them with `trydecrypt()`, not `decrypt()`. `trydecrypt()` reads both the current forms of secrets and the earlier form. It returns `null` when it cannot read the value.
- A later version is planned to save these fields with the keys of the encrypted columns. `decrypt()` would not read them then.

```php
$password = trydecrypt($this->plugin->getCustomOption('my_password'));
```

## Next pages
- [Protecting secrets](/secrets)
- [Plugin reference](/plugin_reference)
