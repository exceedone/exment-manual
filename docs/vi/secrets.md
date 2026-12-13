# Bảo vệ bí mật (mật khẩu, khóa, APP_KEY)
Cách Exment bảo vệ các "bí mật" như mật khẩu cơ sở dữ liệu và khóa dùng để mã hóa, và những việc người quản lý máy chủ cần làm.  
Trang này dành cho người quản lý máy chủ Exment.

※ Tính năng này dùng được từ Exment v7.3.2 trở lên.  
※ Không có mục nào ở đây được bật/tắt trong "[Quản lý tính năng](/vi/feature)". Nội dung của bản sao lưu thay đổi khi bạn cập nhật lên v7.3.2. Việc đọc bí mật từ dịch vụ và việc đổi APP_KEY chỉ hoạt động khi bạn cài đặt hoặc chạy lệnh.

| Việc muốn làm | Xem ở đâu |
|---|---|
| Biết bản sao lưu chứa gì | Sao lưu và bí mật |
| Khôi phục sang máy chủ khác | Khi khôi phục sang máy chủ khác |
| Để mật khẩu cơ sở dữ liệu... trong dịch vụ bí mật thay vì .env | Đọc bí mật của máy chủ từ dịch vụ |
| Đổi APP_KEY sang khóa mới | Đổi APP_KEY |
| Bạn làm plugin | [Bí mật của plugin và APP_KEY](/vi/plugin_app_key) |

## Sao lưu và bí mật
### Bí mật không được đưa vào bản sao lưu
"Tệp cấu hình" của [bản sao lưu](/vi/backup) chứa các cài đặt trong `.env` bắt đầu bằng `EXMENT_`, cùng `APP_KEY`, `APP_LOCALE` và `APP_TIMEZONE`.  
Từ v7.3.2, các bí mật trong số cài đặt `EXMENT_` không được đưa vào bản sao lưu. Đó là các tên kết thúc bằng:

| Phần cuối của tên | Ví dụ |
|---|---|
| `_KEYS`, `_API_KEY`, `_SECRET_KEY`, `_ACCESS_KEY`, `_PRIVATE_KEY`, `_SIGNING_KEY` | `EXMENT_LOG_INTEGRITY_KEYS` |
| `_SECRET`, `_SECRETS` | |
| `_PASSWORD`, `_PASS` | |
| `_TOKEN` | |
| `_CREDENTIAL`, `_CREDENTIALS` | |

- Tên chỉ kết thúc bằng `_KEY` (ví dụ `EXMENT_DATA_KEY_VAULT_KEY`) thường là *tên* của khóa, nên vẫn nằm trong bản sao lưu.
- Các cài đặt thông thường như `EXMENT_API_KEY_MAX_DAYS` cũng vẫn nằm trong bản sao lưu.
- Khóa của các cột mã hóa (`DATA_ENCRYPTION_KEYS`) đã không nằm trong bản sao lưu từ trước phiên bản này.
- Chỉ *tên* của các bí mật bị bỏ ra được ghi vào tệp `.env.left-out` trong bản sao lưu. Giá trị thì không.

### APP_KEY vẫn nằm trong bản sao lưu
Khi chọn "Tệp cấu hình", `APP_KEY` vẫn được đưa vào bản sao lưu như trước. Các giá trị như khóa xác thực 2 bước, bí mật SSO và LDAP, cột mật khẩu, liên kết chia sẻ được mã hóa bằng `APP_KEY`; thiếu nó, máy chủ khác không đọc được chúng.

- Ai có cả tệp zip sao lưu và cơ sở dữ liệu thì đọc được các giá trị mã hóa bằng `APP_KEY`. Hãy giữ bản sao lưu cẩn thận như cơ sở dữ liệu.
- Bản sao lưu còn chứa "dấu" của `APP_KEY` (12 ký tự đầu của SHA-256), không bao giờ chứa chính khóa. Khi khôi phục, dấu này dùng để kiểm tra `APP_KEY` có giống không.

### Cách truyền mật khẩu cơ sở dữ liệu
Khi sao lưu và khôi phục chạy `mysqldump` hoặc `mysql`, mật khẩu không được đặt trong đối số của lệnh. Mật khẩu được ghi vào một tệp tạm chỉ người dùng chạy PHP đọc được, và truyền bằng `--defaults-extra-file`. Tệp này bị xóa khi lệnh kết thúc (kể cả khi thất bại).  
Nếu không có mật khẩu thì không tạo tệp.

## Khi khôi phục sang máy chủ khác
Bí mật không nằm trong bản sao lưu, nên hãy tự đặt chúng vào `.env` của máy chủ được khôi phục.

1. Đặt các bí mật (khóa, mật khẩu, token `EXMENT_`...) vào `.env` của máy chủ được khôi phục.
2. [Khôi phục](/vi/backup?id=khôi-phục).
3. Xem các cảnh báo của lần khôi phục. Nếu có cảnh báo như dưới đây, hãy sửa `.env`.

| Cảnh báo | Việc cần làm |
|---|---|
| Có bí mật không nằm trong bản sao lưu và cũng không có trong .env của máy chủ này: (tên). ... | Đặt các bí mật có tên đó vào `.env`. Nếu không, các chức năng dùng chúng có thể không chạy |
| APP_KEY khác với APP_KEY của trang đã tạo bản sao lưu. ... | Đặt `APP_KEY` của trang đã tạo bản sao lưu vào `.env` |

- Lần khôi phục có một trong hai cảnh báo sẽ kết thúc là "Cảnh báo", không phải "Thành công". Khi khôi phục từ màn hình, màn hình cuối nói rõ rằng có thể một số giá trị không đọc được. Tên các bí mật còn thiếu và chi tiết khác xem trong lịch sử sao lưu và log sau khi đăng nhập.
- Một tên được xem là "có" khi `.env` có nó (kể cả dạng `export NAME=...`) hoặc khi nó có trong biến môi trường của máy chủ. Giá trị trống hoặc dòng đã comment được xem là "không có".
- Cảnh báo về `APP_KEY` cũng hiện với bản sao lưu không chọn "Tệp cấu hình".
- Bản sao lưu tạo trước v7.3.2 không có danh sách tên lẫn dấu của `APP_KEY`, nên không có cảnh báo.
- `SECRETS_VAULT_TOKEN` (xem "Đọc bí mật của máy chủ từ dịch vụ" bên dưới) không bắt đầu bằng `EXMENT_`. Nó không nằm trong bản sao lưu và cũng không có trong danh sách cảnh báo: hãy tự đặt nó trên máy chủ được khôi phục.

![Màn hình kết thúc khôi phục và dòng lịch sử, có cảnh báo (màn hình tiếng Nhật)](../ja/img/secrets/s01c_restore_done_screen.png)
![Màn hình kết thúc khôi phục và dòng lịch sử, có cảnh báo (màn hình tiếng Nhật)](../ja/img/secrets/s01a_restore_history_row.png)

## Đọc bí mật của máy chủ từ dịch vụ
Bí mật của máy chủ như mật khẩu cơ sở dữ liệu thường được ghi trong `.env`. Từ v7.3.2, bạn có thể để chúng trong một "dịch vụ bí mật", và Exment đọc từ đó khi khởi động. Các dịch vụ dùng được là AWS Secrets Manager và HashiCorp Vault.

- Ban đầu đọc từ `.env` (`EXMENT_SECRETS_PROVIDER=env`). Nếu không cài đặt thì không có gì thay đổi.
- Cài đặt được ghi trong `.env` của máy chủ (hoặc biến môi trường). Không cài đặt trên màn hình.

### Các bí mật đọc từ dịch vụ
Đặt giá trị vào bí mật của dịch vụ với các tên sau. Chỉ những tên tìm thấy mới được dùng thay cho giá trị trong `.env`.

| Tên | Dùng cho |
|---|---|
| `DB_PASSWORD` | Mật khẩu cơ sở dữ liệu |
| `MAIL_PASSWORD` | Mật khẩu thư (SMTP) |
| `REDIS_PASSWORD` | Mật khẩu Redis |
| `DATA_ENCRYPTION_KEYS` | Khóa của các cột mã hóa |
| `EXMENT_LOG_INTEGRITY_KEYS` | Khóa dùng để phát hiện log bị sửa |
| `AWS_SECRET_ACCESS_KEY` | Secret access key khi lưu trên S3 |

- Chỉ đọc các tên viết hoa (chữ, số và `_`) có giá trị là chuỗi hoặc số.
- Tên không có trong dịch vụ thì giữ giá trị của `.env`.
- Giá trị trống trong dịch vụ cũng giữ giá trị của `.env`.
- `APP_KEY` không được đọc từ dịch vụ.
- Để thêm tên khác, ghi vào `.env` theo dạng `EXMENT_SECRETS_MAP="NAME:setting.key,NAME2:setting.key2"`. Để dùng một tên cho hai cài đặt, ghi tên đó hai lần. Không cần sửa `config/exment.php`.

    ```
    EXMENT_SECRETS_MAP="SMS_TOKEN:services.sms.token"
    ```

    - Tên gồm chữ in hoa, số và `_`.
    - Khóa cài đặt có ít nhất một dấu `.`.
    - Không thể đặt các cài đặt của chính phần bí mật (`exment.secrets.*`) ở đây.
    - Với SaaS (dịch vụ mà bên vận hành quản lý máy chủ), đây là cài đặt của bên vận hành.

### Dùng AWS Secrets Manager
1. Tạo một bí mật trong Secrets Manager. Giá trị (SecretString) là JSON.

```json
{"DB_PASSWORD": "(mật khẩu cơ sở dữ liệu)", "MAIL_PASSWORD": "(mật khẩu thư)"}
```

2. Cài AWS SDK trên máy chủ.

```
composer require aws/aws-sdk-php
```

3. Cho role của máy chủ (IAM role) đọc được bí mật đó (`secretsmanager:GetSecretValue`). Không cần ghi access key vào `.env`.
4. Ghi vào `.env`:

```
EXMENT_SECRETS_PROVIDER=aws_secrets_manager
EXMENT_SECRETS_ID=(tên hoặc ARN của bí mật)
EXMENT_SECRETS_AWS_REGION=ap-northeast-1
```

- Khi `EXMENT_SECRETS_AWS_REGION` trống, dùng `AWS_DEFAULT_REGION`.

### Dùng HashiCorp Vault
1. Tạo bí mật trong KV (phiên bản 2) của Vault. Các khóa là các tên trong bảng trên.
2. Ghi vào `.env`:

```
EXMENT_SECRETS_PROVIDER=vault
EXMENT_SECRETS_VAULT_ADDR=https://(địa chỉ Vault):8200
EXMENT_SECRETS_VAULT_MOUNT=secret
EXMENT_SECRETS_VAULT_PATH=(đường dẫn bí mật, ví dụ exment/prod)
EXMENT_SECRETS_VAULT_NAMESPACE=
SECRETS_VAULT_TOKEN=(token của Vault)
```

- Nếu không ghi `EXMENT_SECRETS_VAULT_MOUNT` thì là `secret`.
- Chỉ ghi `EXMENT_SECRETS_VAULT_NAMESPACE` khi dùng namespace.
- `EXMENT_SECRETS_VAULT_ADDR` phải là `https`. `http` chỉ được dùng cho chính máy này (`127.0.0.1`, `::1`, `localhost`).
- Không đi theo chuyển hướng (redirect) từ Vault.
- Tên token `SECRETS_VAULT_TOKEN` không bắt đầu bằng `EXMENT_`, nên không bao giờ nằm trong bản sao lưu.

### Khi không đọc được, và tốc độ
- Khi không kết nối được dịch vụ, Exment chạy với giá trị trong `.env`. Nếu `.env` trống thì không dùng được cơ sở dữ liệu hoặc thư. Trong 60 giây sau đó, không hỏi lại dịch vụ.
- Giá trị đọc được chỉ giữ trong bộ nhớ. Khi có APCu, chúng còn được giữ trong APCu 300 giây (đổi bằng `EXMENT_SECRETS_CACHE_SECONDS`; 0 thì không giữ). Trong APCu, chúng được mã hóa bằng `APP_KEY`.
- Mục "Nơi lưu bí mật của máy chủ" trong [Kiểm tra bảo mật](/vi/security_check) cho biết hiện có đọc được không.

| Kết quả | Ý nghĩa |
|---|---|
| OK | Đọc được và có tên mà Exment dùng. Cũng OK khi đọc từ `.env` (mặc định) |
| Cảnh báo | Đọc được nhưng không có tên nào Exment dùng (`DB_PASSWORD`...) |
| NG | Không đọc được. Lý do được hiển thị |

!["Nơi lưu bí mật của máy chủ" trong kiểm tra bảo mật (màn hình tiếng Nhật)](../ja/img/secrets/s02_security_check_row.png)

### Cache cấu hình (config:cache)
Cache cấu hình tạo bằng `php artisan config:cache` không bao giờ chứa bí mật đọc từ dịch vụ.

- Trong khi `config:cache`, `optimize` hoặc `config:show` chạy, bí mật của dịch vụ không được áp dụng.
- Khi có cache cấu hình, bí mật của dịch vụ được áp dụng trong bộ nhớ mỗi lần Exment khởi động.

## APP_KEY khi cài đặt (từ v8.0.0)
- Khi cài đặt (trang thiết lập và `php artisan exment:install`), nếu `APP_KEY` trong `.env` trống hoặc là khóa có sẵn trong tệp zip tải về cũ, một `APP_KEY` mới được tạo. Trang đã cài đặt thì không bị thay đổi.
- Trên trang mà `APP_KEY` vẫn là khóa phát hành sẵn, quản trị viên hệ thống thấy cảnh báo trên bảng điều khiển và trong [Kiểm tra bảo mật](/vi/security_check), kèm các bước: sao lưu (`php artisan exment:backup`), rồi chạy `php artisan exment:app-key rotate` và `php artisan exment:app-key migrate`. Khi `php artisan exment:app-key status` không còn gì, chạy `php artisan exment:app-key forget-previous`. Mọi người đăng nhập lại. Xem "Đổi APP_KEY" bên dưới.

## Đổi APP_KEY
Khi người biết `APP_KEY` thay đổi, hoặc khi quy định yêu cầu đổi định kỳ, hãy đổi bằng `php artisan exment:app-key`.  
Nếu chỉ đổi `APP_KEY` bằng `php artisan key:generate`, các giá trị mã hóa bằng `APP_KEY` cũ sẽ không đọc được nữa. `exment:app-key` vẫn giữ cho `APP_KEY` cũ đọc được trong khi chuyển các giá trị sang khóa mới.

### Các lệnh
Chạy trong thư mục Exment.

| Lệnh | Việc làm |
|---|---|
| `php artisan exment:app-key status` | Với mỗi loại, số giá trị ở dạng hiện tại, cần chuyển, không đọc được và chuyển thất bại. Không thay đổi gì. Chỉ `exment:app-key` cũng như vậy |
| `php artisan exment:app-key migrate --dry-run` | Chỉ đếm các giá trị cần chuyển. Không thay đổi gì |
| `php artisan exment:app-key migrate` | Chuyển các giá trị sang khóa hiện tại. Cần bản sao lưu trong 7 ngày gần nhất |
| `php artisan exment:app-key migrate --seconds=600` | Dừng sau 600 giây. Lần chạy sau tiếp tục từ chỗ đã dừng (`0`, mặc định, là không giới hạn) |
| `php artisan exment:app-key rotate` | Tạo `APP_KEY` mới. `APP_KEY` cũ được đặt đầu tiên trong `APP_PREVIOUS_KEYS`. Cần bản sao lưu trong 7 ngày gần nhất |
| `php artisan exment:app-key forget-previous` | Xóa `APP_PREVIOUS_KEYS`. Chỉ chạy khi không còn cần khóa cũ. Cũng xóa các bản sao của `.env` trong `storage/app/exment/app_key/` |
| `php artisan exment:app-key rollback` | Đưa `APP_KEY` về khóa đầu tiên của `APP_PREVIOUS_KEYS` |

- `APP_PREVIOUS_KEYS` liệt kê các giá trị `APP_KEY` trước đây, cách nhau bằng dấu phẩy. Giá trị cũng được đọc bằng các khóa này.
- Trước khi `rotate`, `forget-previous` và `rollback` thay đổi `.env`, chúng giữ một bản sao trong `storage/app/exment/app_key/` (chỉ người dùng PHP đọc được, ngay từ khi tạo).
- Các bản sao chứa khóa cũ. Vì vậy khi `forget-previous` kết thúc, nó xóa mọi bản sao trong thư mục này.
- Khi `.env` thay đổi, cache cấu hình (`bootstrap/cache/config.php`) bị xóa. Với trang dùng cache, hãy chạy lại `php artisan config:cache` sau đó.

### Bản sao lưu trong 7 ngày gần nhất
Nếu không có bản sao lưu trong 7 ngày gần nhất, `migrate` và `rotate` dừng lại và không thay đổi gì ("No backup made in the last 7 days: make one first ..."). Nếu sai sót, có thể còn lại giá trị không khóa nào đọc được. Không có cách bỏ qua điều kiện này.  
Một trong hai loại sau được tính là bản sao lưu:

- Bản sao lưu của Exment (màn hình, lệnh hoặc tự động) đã thành công. Bản kết thúc với cảnh báo không được tính.
- Bản sao lưu do máy chủ tự tạo (ví dụ snapshot cơ sở dữ liệu). Quản trị viên máy chủ ghi thời điểm đã xác nhận bản sao lưu vào `EXMENT_APPKEY_EXTERNAL_BACKUP_CONFIRMED_AT` trong `.env` (ví dụ `2026-12-01 10:00`). Thời điểm cũ hơn 7 ngày, thời điểm trong tương lai hoặc giá trị không phải thời điểm thì không được tính.

```
php artisan exment:backup
```

### Các bước khuyến nghị
1. Tạo bản sao lưu (`php artisan exment:backup`).
2. Đổi `APP_KEY`.

```
php artisan exment:app-key rotate
```

3. Khởi động lại worker của hàng đợi. Nếu dùng cache cấu hình, khởi động lại cả PHP-FPM.

```
php artisan queue:restart
```

4. Xem số giá trị cần chuyển, rồi chuyển chúng. Nên bật [chế độ bảo trì](/vi/maintenance) trong khi chạy.

```
php artisan exment:maintenance on
php artisan exment:app-key migrate --dry-run
php artisan exment:app-key migrate
php artisan exment:maintenance off
```

5. Kiểm tra phần còn lại. Lặp lại bước 4 đến khi mọi "to move" là 0. Nếu "failed" khác 0, xem log và sửa nguyên nhân.

```
php artisan exment:app-key status
```

6. Bỏ các khóa cũ.

```
php artisan exment:app-key forget-previous
```

- Khi có nhiều máy chủ web, hoặc worker của hàng đợi chạy trên máy chủ khác, hãy làm cho `.env` giống nhau trên mọi máy chủ (cùng `APP_KEY` và `APP_PREVIOUS_KEYS`; [Dự phòng](/vi/redundant)). `rotate`, `forget-previous` và `rollback` nhắc điều này khi kết thúc.
- Nếu dùng [Meilisearch](/vi/additional_meilisearch), vẫn dùng tiếp được. Dấu chủ sở hữu của chỉ mục được tạo từ `APP_KEY`; dấu tạo bằng khóa trước (`APP_PREVIOUS_KEYS`) được xem là của Exment này và được tạo lại bằng khóa hiện tại (`migrate` cũng làm việc này).
- Nếu nhật ký lưu địa chỉ IP dưới dạng băm, cùng một địa chỉ IP sẽ cho giá trị khác nhau trước và sau khi đổi khóa (không thể đối chiếu bản ghi trước với bản ghi sau theo IP).

### Đọc kết quả status

```
php artisan exment:app-key status
```

| Cột | Ý nghĩa |
|---|---|
| kind | Loại giá trị |
| the way of now | Giá trị ở dạng hiện tại (không cần làm gì) |
| to move | Giá trị cần chuyển: giá trị ở dạng cũ, hoặc chỉ đọc được bằng `APP_KEY` cũ |
| not read | Giá trị không khóa nào đọc được. `migrate` giữ nguyên chúng |
| failed | Giá trị không chuyển được: đọc được bằng khóa cũ nhưng giá trị ghi lại không đọc ra giống như cũ, hoặc xử lý của plugin bị lỗi. Vẫn cần khóa cũ. Log cho biết plugin nào |

| Loại (kind) | Giá trị |
|---|---|
| `system` | Cài đặt hệ thống dạng mật khẩu |
| `auth2fa` | Khóa xác thực 2 bước |
| `login_settings` | Chứng chỉ và khóa bí mật của cài đặt đăng nhập (SAML) |
| `notify` | Bí mật Webhook và token Chatwork của thông báo |
| `sync` | Bí mật của các kết nối đồng bộ dữ liệu |
| `share_links` | Liên kết chia sẻ tệp |
| `failed_mails` | Thư không gửi được |
| `plugins` | Giá trị mã hóa trong cài đặt của plugin |
| `log_archives` | Các dòng mã hóa trong lưu trữ log |
| `plugin_tables` | Bí mật plugin giữ trong bảng riêng (theo những gì plugin cho biết) |

- Ở trang có khóa của các cột mã hóa (`DATA_ENCRYPTION_KEYS`), dạng hiện tại của bí mật là mã hóa bằng khóa của các cột. Ở trang không có, là `APP_KEY` hiện tại.
- `plugins` và `log_archives` giữ nguyên dạng và được mã hóa lại bằng `APP_KEY` hiện tại, vì plugin có thể tự `decrypt()` giá trị của mình.
- Plugin không cho biết bí mật riêng của mình được nêu tên trong "Plugins not checked". Khi còn plugin đó, không dùng được `forget-previous`. Nếu bạn làm plugin, xem [Bí mật của plugin và APP_KEY](/vi/plugin_app_key).

### Cách migrate hoạt động
- Đọc từng giá trị, mã hóa ở dạng hiện tại, đọc lại để so sánh, rồi mới lưu.
- Ghi lại đã làm đến đâu. Nếu dừng (`--seconds`, lỗi, tiến trình bị dừng), lần chạy sau tiếp tục từ đó. Khi xong hết, bản ghi bị xóa.
- Giá trị không đọc được được giữ nguyên và đếm.
- Giá trị chuyển thất bại (failed) không bị thay đổi và được đếm ở cột "failed (need the key before; see the log)" trong bảng của `migrate`. Hãy xem log, sửa nguyên nhân rồi chạy lại.
- Mỗi giá trị được đọc lại ngay trước khi lưu; giá trị bị sửa trong lúc đó không bị ghi đè. Nó sẽ được chuyển ở lần chạy sau.
- Nếu cuối cùng vẫn còn giá trị cần khóa cũ, lệnh báo "... value(s) still need a key APP_KEY had before: keep APP_PREVIOUS_KEYS ...".

### Khi forget-previous dừng
`forget-previous` dừng và không thay đổi gì trong các trường hợp sau. Không có cách bỏ qua.

| Thông báo | Việc cần làm |
|---|---|
| `APP_PREVIOUS_KEYS is empty: nothing to forget.` | Không có khóa nào để bỏ |
| `... value(s) failed to move (read with a key before only, or a plugin failed; see the log): they would be lost.` | Bỏ khóa cũ sẽ làm mất các giá trị đó. Xem log, sửa nguyên nhân và đưa "failed" của `status` về 0 |
| `... value(s) still need a key APP_KEY had before: run exment:app-key migrate first.` | Chạy `migrate` đến khi "to move" của `status` là 0 |
| `Plugins not checked (their own secrets are not known): ...` | Cập nhật các plugin được nêu tên, hoặc hỏi người làm plugin |

### Quay lại (rollback)

```
php artisan exment:app-key rollback
```

- `APP_KEY` quay về khóa đầu tiên của `APP_PREVIOUS_KEYS`. `APP_KEY` hiện tại được đặt đầu tiên trong `APP_PREVIOUS_KEYS`, nên giá trị ghi bằng khóa mới vẫn đọc được.
- Không dùng được khi `APP_PREVIOUS_KEYS` trống. Khi đó, hãy quay lại thủ công bằng các bản sao `.env` giữ trong `storage/app/exment/app_key/`. Sau `forget-previous`, các bản sao cũng đã bị xóa nên không quay lại được.
- Sau khi quay lại, hãy khởi động lại worker của hàng đợi... như bước 3.

### Trang mà PHP không ghi được .env
Ở trang mà PHP không ghi được `.env`, như một số dịch vụ đám mây, `rotate`, `forget-previous` và `rollback` dừng và không thay đổi gì (".env cannot be written by PHP here ..."). Quản trị viên máy chủ sửa `.env`.

1. Tạo khóa mới (`.env` không thay đổi).

```
php artisan key:generate --show
```

2. Sửa `.env` như sau:

```
APP_KEY=(khóa mới)
APP_PREVIOUS_KEYS=(APP_KEY cũ)
```

3. Sau đó làm tiếp từ bước 3 của "Các bước khuyến nghị". `migrate` và `status` vẫn chạy được khi PHP không ghi được `.env`.
4. Khi không còn cần khóa cũ ("to move" và "failed" của `status` là 0 và không hiện "Plugins not checked"), xóa `APP_PREVIOUS_KEYS` khỏi `.env`.

- Khi máy chủ tự tạo bản sao lưu, báo bằng `EXMENT_APPKEY_EXTERNAL_BACKUP_CONFIRMED_AT` (xem "Bản sao lưu trong 7 ngày gần nhất" ở trên).

## Các vấn đề thường gặp
| Vấn đề | Xem ở đâu |
|---|---|
| Sau khi khôi phục, xác thực 2 bước hoặc SSO không dùng được | `APP_KEY` khác. Đặt `APP_KEY` của trang đã tạo bản sao lưu vào `.env` |
| Sau khi khôi phục, một số chức năng không chạy | Đặt các bí mật có tên trong cảnh báo khôi phục vào `.env` |
| `migrate` hoặc `rotate` dừng với "No backup made in the last 7 days" | Tạo bản sao lưu rồi chạy lại |
| `forget-previous` dừng | "Khi forget-previous dừng" ở trên |
| Có thông báo không đọc được khóa xác thực 2 bước | Quản trị viên cho người dùng đó thiết lập lại xác thực 2 bước (màn hình đăng ký sẽ tạo khóa mới) |
| "Nơi lưu bí mật của máy chủ" là NG trong Kiểm tra bảo mật | Xem lý do, kiểm tra cài đặt `EXMENT_SECRETS_*` và kết nối đến dịch vụ |

## Trang tiếp theo
- [Sao lưu / Khôi phục](/vi/backup)
- [Kiểm tra bảo mật](/vi/security_check)
- [Bí mật của plugin và APP_KEY](/vi/plugin_app_key)
