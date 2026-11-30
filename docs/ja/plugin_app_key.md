# プラグインの秘密と APP_KEY
プラグインがパスワードやトークンなどの秘密を持つときに、`APP_KEY` の入れかえ（`php artisan exment:app-key`）に合わせてすることを説明します。  
このページは、プラグインを作る人のためのページです。入れかえの手順は、[秘密の守り方](/ja/secrets?id=app_key-を入れかえる)を見てください。

※この機能は、Exment v7.3.1 以降で使えます。

## どのプラグインも、どちらかをします
`APP_KEY` を入れかえたあと、前の鍵（`APP_PREVIOUS_KEYS`）を消す前に、Exment はプラグインの秘密が全部新しい鍵に移ったかを確かめます。  
そのため、プラグインは次のどちらかをします。

| プラグイン | すること |
|---|---|
| 自分のテーブルなどに、暗号にした秘密を置かない | `config.json` に `"app_key_secrets": "none"` を書く |
| 自分のテーブルなどに、暗号にした秘密を置く | `AppKeySecrets` クラスを作り、秘密を Exment に渡す |

- どちらもしないプラグインは「確かめていない（not checked）」になります。`php artisan exment:app-key status` で「Plugins not checked」に名前が出て、そのプラグインがあるあいだは `forget-previous` を使えません。
- プラグインの設定（`setCustomOptionForm` で作る設定。`plugins.options`）の秘密は、Exment が自分で見つけて移します。中に入れ子にした値も見ます。そのためだけなら、`"none"` でかまいません。

## 秘密を置かないプラグイン
`config.json` に 1 行足します。

```json
{
    "plugin_name": "MyPlugin",
    "plugin_view_name": "My Plugin",
    "uuid": "(36 文字の ID)",
    "plugin_type": "page",
    "app_key_secrets": "none"
}
```

## 秘密を置くプラグイン（AppKeySecrets）
プラグインのフォルダーに `AppKeySecrets.php` を置き、クラス `App\Plugins\(プラグインの名前)\AppKeySecrets` を作ります。名前は、`plugin_name` のパスカルケースです。

- static のメソッド `appKeySecrets(\Closure $convert, bool $dryRun): array` を作ります。
- インターフェース `Exceedone\Exment\Services\Encryption\AppKeyMigratable` を付けます。v7.3.1 より前の Exment でも動かすプラグインは、インターフェースを付けずに、メソッドだけでもかまいません（前の版には、このインターフェースがありません）。

### メソッドですること
1. 自分の秘密を 1 つずつ `$convert` に渡します。
2. `$convert` は、次の形で返します。

| キー | 意味 |
|---|---|
| `state` | `current`（今のままでよい）・`move`（移す）・`unreadable`（どの鍵でも読めない）・`failed`（前の鍵では読めたが、移せなかった） |
| `new` | `move` のときの、代わりに保存する値。ほかのときと、`$dryRun` が `true` のときは `null` |

3. `$dryRun` が `false` で、`state` が `move` のときは、`new` を保存します。保存の前に行をロックして読みなおし、値が `$convert` に渡したときのままのときだけ保存します。
4. 数を `['current' => 数, 'move' => 数, 'unreadable' => 数, 'failed' => 数]` で返します。

- `encrypt()`・`encryptString()` で作った値は、`$convert` が形を変えずに、今の `APP_KEY` で暗号にしなおします。`decrypt()`・`decryptString()` で今までどおり読めます。
- Exment の形の値（`app:` で始まる値や、暗号化した列の鍵の値）は、Exment の今の形にします。
- 秘密でない値は `current` になります。
- `status` と `migrate --dry-run` では `$dryRun` が `true` です。このときは何も保存しません（`$convert` も保存する値を返しません）。
- `failed` の値は保存しません。前の鍵が要るので、`failed` が 1 つでもあるあいだは `forget-previous` を使えません。
- メソッドで例外が出ると、ログにプラグインの名前を書き、`failed` 1 つと数えます。
- 結果は、`status` の `plugin_tables` の行に出ます。

### 例
テーブル `my_plugin_hooks` の列 `secret_enc` に、`encrypt()` で秘密を置いているプラグインの例です。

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
            // 行をロックして読みなおし、変わっていないときだけ保存する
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

## パスワードの設定は trydecrypt() で読む
プラグインの設定のパスワードの欄（`EncPassword`）は、v7.3.1 では、今までどおり `encrypt()` で保存します。

- 読むときは、`decrypt()` でなく `trydecrypt()` を使ってください。`trydecrypt()` は、今の形の秘密も、前の形も読めます。読めないときは `null` を返します。
- 後の版で、この欄を暗号化した列の鍵で保存する予定です。そうなると、`decrypt()` では読めません。

```php
$password = trydecrypt($this->plugin->getCustomOption('my_password'));
```

## 次のページ
- [秘密の守り方](/ja/secrets)
- [プラグインリファレンス](/ja/plugin_reference)
