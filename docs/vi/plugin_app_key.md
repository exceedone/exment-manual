# Bí mật của plugin và APP_KEY
Những việc một plugin giữ bí mật như mật khẩu hoặc token cần làm để có thể đổi `APP_KEY` (`php artisan exment:app-key`).  
Trang này dành cho người làm plugin. Về các bước đổi `APP_KEY`, xem [Bảo vệ bí mật](/vi/secrets?id=đổi-app_key).

※ Tính năng này dùng được từ Exment v7.3.2 trở lên.

## Mọi plugin làm một trong hai việc
Sau khi đổi `APP_KEY`, trước khi bỏ các khóa cũ (`APP_PREVIOUS_KEYS`), Exment kiểm tra xem mọi bí mật của plugin đã chuyển sang khóa mới chưa.  
Vì vậy plugin làm một trong hai việc sau:

| Plugin | Việc cần làm |
|---|---|
| Không giữ bí mật mã hóa trong bảng riêng... | Ghi `"app_key_secrets": "none"` vào `config.json` |
| Giữ bí mật mã hóa trong bảng riêng... | Có lớp `AppKeySecrets` để giao bí mật cho Exment |

- Plugin không làm việc nào là "chưa kiểm tra" (not checked). `php artisan exment:app-key status` nêu tên nó trong "Plugins not checked", và khi còn plugin đó thì không dùng được `forget-previous`.
- Bí mật trong cài đặt của plugin (cài đặt tạo bằng `setCustomOptionForm`, `plugins.options`) được Exment tự tìm và chuyển, kể cả giá trị lồng nhau. Nếu plugin chỉ giữ những giá trị đó thì `"none"` là đủ.

## Plugin không có bí mật
Thêm một dòng vào `config.json`.

```json
{
    "plugin_name": "MyPlugin",
    "plugin_view_name": "My Plugin",
    "uuid": "(ID 36 ký tự)",
    "plugin_type": "page",
    "app_key_secrets": "none"
}
```

## Plugin có bí mật (AppKeySecrets)
Đặt `AppKeySecrets.php` vào thư mục của plugin, với lớp `App\Plugins\(tên plugin)\AppKeySecrets`. Tên là `plugin_name` viết theo PascalCase.

- Lớp có phương thức static `appKeySecrets(\Closure $convert, bool $dryRun): array`.
- Lớp implement interface `Exceedone\Exment\Services\Encryption\AppKeyMigratable`. Plugin cũng chạy trên Exment trước v7.3.2 có thể chỉ có phương thức, không cần interface (các phiên bản trước không có interface này).

### Phương thức làm gì
1. Giao từng bí mật của mình cho `$convert`.
2. `$convert` trả về:

| Khóa | Ý nghĩa |
|---|---|
| `state` | `current` (giữ nguyên), `move` (cần chuyển), `unreadable` (không khóa nào đọc được), `failed` (đọc được bằng khóa cũ nhưng không chuyển được) |
| `new` | Với `move`, giá trị lưu thay thế. Ngoài ra là `null`, và luôn là `null` khi `$dryRun` là `true` |

3. Khi `$dryRun` là `false` và `state` là `move`, lưu `new`. Trước khi lưu, khóa dòng và đọc lại, chỉ lưu khi giá trị vẫn là giá trị đã giao cho `$convert`.
4. Trả về số lượng dạng `['current' => n, 'move' => n, 'unreadable' => n, 'failed' => n]`.

- Giá trị tạo bằng `encrypt()` hoặc `encryptString()` giữ nguyên dạng: `$convert` mã hóa lại bằng `APP_KEY` hiện tại. Vẫn đọc được bằng `decrypt()` hoặc `decryptString()`.
- Giá trị ở dạng của Exment (bắt đầu bằng `app:`, hoặc giá trị của khóa các cột mã hóa) được đưa về dạng hiện tại của Exment.
- Giá trị không phải bí mật là `current`.
- Với `status` và `migrate --dry-run`, `$dryRun` là `true`. Khi đó không lưu gì (và `$convert` không trả về giá trị để lưu).
- Giá trị `failed` không được lưu. Nó vẫn cần khóa cũ, nên khi còn giá trị `failed` thì không dùng được `forget-previous`.
- Nếu phương thức ném ngoại lệ, tên plugin được ghi vào log và được đếm là một `failed`.
- Kết quả hiện ở dòng `plugin_tables` của `status`.

### Ví dụ
Plugin giữ bí mật tạo bằng `encrypt()` trong cột `secret_enc` của bảng `my_plugin_hooks`:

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
            // khóa dòng, đọc lại, và chỉ lưu khi chưa thay đổi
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

## Đọc cài đặt mật khẩu bằng trydecrypt()
Ở v7.3.2, các trường mật khẩu trong cài đặt của plugin (`EncPassword`) vẫn được lưu bằng `encrypt()` như trước.

- Hãy đọc bằng `trydecrypt()`, không phải `decrypt()`. `trydecrypt()` đọc được cả dạng bí mật hiện tại lẫn dạng cũ. Nếu không đọc được, nó trả về `null`.
- Dự kiến ở phiên bản sau, các trường này sẽ được lưu bằng khóa của các cột mã hóa. Khi đó `decrypt()` sẽ không đọc được.

```php
$password = trydecrypt($this->plugin->getCustomOption('my_password'));
```

## Trang tiếp theo
- [Bảo vệ bí mật](/vi/secrets)
- [Tài liệu tham khảo plugin](/vi/plugin_reference)
