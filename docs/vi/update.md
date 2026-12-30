# Cập nhật
Cách đưa Exment lên phiên bản mới hơn.  
Về những thay đổi của từng phiên bản, vui lòng xem [release note](/release_note).

<!-- mv:update -->
**Xem video (69 giây)**  
Thứ tự cập nhật: sao lưu trước, cuối cùng kiểm tra phiên bản và số dữ liệu.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/update_en.webp" width="1280" height="720" aria-label="Cập nhật" style="max-width:100%;height:auto"><source src="/media/howto/update_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="vi" label="Tiếng Việt" src="/docs/media/howto/update_vi.vtt?v=b1" default></video>

<small>Giọng đọc: tiếng Anh, Kokoro (giọng tổng hợp), có phụ đề tiếng Việt. Dữ liệu và tên trên màn hình là giả định.</small>
<!-- /mv:update -->

## Các bước
1. **Kiểm tra phiên bản hiện tại**
2. **Sao lưu**
3. **Cập nhật** (cách làm tùy theo phiên bản hiện tại)
4. **Kiểm tra sau khi cập nhật** (kiểm tra cả phiên bản mới của plugin chính thức đi kèm)

## 1. Kiểm tra phiên bản hiện tại
- Trên màn hình: "System Setting" → "System version information" → "Current version"
- Trong tệp: `version` của `exceedone/exment` trong `composer.lock`

## 2. Sao lưu
Hãy sao lưu dữ liệu trước khi cập nhật. Chi tiết vui lòng xem [Sao lưu](/vi/backup).

- Đăng nhập Exment bằng tài khoản quản trị, mở "Admin Setting" → "Backup" ở menu bên trái.
- Bấm nút [Backup] ở góc trên bên phải. Bản sao lưu dữ liệu và tệp đính kèm sẽ được tạo.
- Bấm vào tệp sao lưu và tải về.
- Mở tệp zip đã tải về và xem dung lượng của các tệp có tên kết thúc bằng `.sql`. Nếu có tệp 0 byte thì bản sao lưu chưa đầy đủ: hãy sao lưu lại trước khi cập nhật. Chi tiết: [cách kiểm tra bản sao lưu](/vi/backup?id=check_backup_db).
- Ghi lại số lượng dữ liệu của các bảng chính để so sánh sau khi cập nhật.
- Hãy sao chép cả `composer.json` và `composer.lock` ra ngoài thư mục Exment. Chúng cần thiết khi [trở về phiên bản trước khi cập nhật](/vi/update?id=go-back).

Lưu ý: batch cập nhật ở dưới sẽ tự sao lưu.

Lưu ý: nếu bạn tự lấy dump của máy chủ MySQL bằng `mysqldump`, trước hết hãy đọc [Khi bạn tự dùng mysqldump](/vi/backup?id=mysqldump-mysql).

## 3. Cập nhật
### Dùng cách nào
Tùy theo phiên bản hiện tại và phiên bản muốn nâng lên.

| Phiên bản hiện tại | Việc cần làm |
|---|---|
| **v7.x** (lên bản v7 mới hơn) | "[Cập nhật thông thường](/vi/update?id=Cập-nhật-thông-thường)" ở dưới. <span class="red bold">Nhưng từ v7.2.x lên v7.3.0 trở lên: xem [Cập nhật lên v7.3](/vi/update/v7_3_0)</span> (tùy theo composer.json, chỉ `composer update` thì có thể vẫn ở v7.2) |
| **v6.x trở xuống** | Trước tiên làm theo "[Nâng từ phiên bản cũ](/vi/update?id=Nâng-từ-phiên-bản-cũ)" ở dưới |

- Khi nâng từ v7.0.x lên v7.1.0 trở lên, <span class="red bold">thiết kế màn hình sẽ chuyển thành "Modern".</span> Để quay lại giao diện cũ, hãy chọn "Classic" ở [Screen design](/vi/system_setting?id=screen-design-thiết-kế-màn-hình) trong thiết lập hệ thống.

### Cập nhật thông thường
Có 3 cách. Cả 3 đều làm cùng các việc (sao lưu → lấy chương trình mới → cập nhật cơ sở dữ liệu).

| Cách | Phù hợp với |
|---|---|
| **A. Batch cập nhật (khuyến nghị)** | Muốn chỉ chạy một tệp trên máy chủ |
| **B. Bằng lệnh** | Muốn tự chạy từng bước |
| **C. Cập nhật tự động** | Muốn tự động lên bản mới mỗi ngày ([cập nhật tự động](/vi/update_auto)) |

**Trang đang ở v7.3.10 / v7.2.14 trở về trước**: lần đầu tiên có thể cần một bước riêng (với cách cập nhật thường lệ, phiên bản có thể không tăng mà không báo lỗi, hoặc `composer update` dừng lại trên Composer 2.9 trở lên). Hãy xem [Updating Exment](/update_vs_upgrade) (tiếng Anh).

#### A. Batch cập nhật (khuyến nghị)
**(1) Tải batch (chỉ lần đầu)**

Đặt vào thư mục đã cài Exment (thư mục gốc của dự án).

| Máy chủ | Việc cần làm |
|---|---|
| Windows | Tải [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) và đặt vào thư mục |
| Linux | Các lệnh ở dưới (`ExmentUpdateLinux.sh`) |
| Xserver | Các lệnh ở dưới (`ExmentUpdateLinuxXserver.sh`) |
| Sakura Internet | Các lệnh ở dưới (`ExmentUpdateLinuxSakura.sh`) |
| Mac | Tải [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh), đặt vào thư mục rồi chạy `chmod 775 ExmentUpdateLinux.sh` |

Với Linux, Xserver và Sakura Internet, chạy các lệnh sau trong thư mục (chỉ 2 dòng của máy chủ bạn dùng).

~~~
# Linux
wget https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
chmod 775 ExmentUpdateLinux.sh

# Xserver
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh
chmod 775 ExmentUpdateLinuxXserver.sh

# Sakura Internet
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh
chmod 775 ExmentUpdateLinuxSakura.sh
~~~

Lưu ý: nếu batch của bạn được tải trước ngày 13/04/2021, hãy thay bằng bản mới.

**(2) Chạy batch**

Chạy trong thư mục.

~~~
# Linux / Mac
sh ExmentUpdateLinux.sh

# Xserver
sh ExmentUpdateLinuxXserver.sh

# Sakura Internet
sh ExmentUpdateLinuxSakura.sh

# Windows
ExmentUpdateWindows.bat
~~~

Batch lần lượt làm các việc sau.

- Sao lưu dữ liệu
- Lấy chương trình mới và thay vào
- Cập nhật cơ sở dữ liệu

**Kiểm tra bản sao lưu (batch có dòng 2 là `v1.4.2` trở lên):** trước khi cập nhật, batch xem bên trong bản sao lưu vừa tạo. Nếu tệp của cơ sở dữ liệu trống, bị cắt giữa chừng, hoặc thiếu bảng cần thiết, batch dừng lại trước khi thay đổi bất cứ điều gì. Trang vẫn như cũ. Batch không đọc mọi tệp đến cuối, nên có thể không nhận ra tệp `.sql` ngoài 5 bảng chính bị cắt giữa chừng. Các mục dưới đây cũng nói về batch `v1.4.2` trở lên.

- Trên Windows, chỉ dùng tệp có dòng 2 là `v1.4.2` trở lên. Nếu còn tệp `v1.4.0`, hãy thay bằng tệp mới.
- Khi batch đã dừng, đừng khôi phục từ bản sao lưu đó. Hãy xử lý nguyên nhân hiện trên màn hình (trong log, khi chạy tự động) rồi chạy lại.
- Thường gặp nhất là người dùng cơ sở dữ liệu thiếu quyền: xem [các quyền cần thiết và lệnh cấp quyền](/vi/backup?id=backup-db-rights).
- Nếu không cấp quyền được (ví dụ trên máy chủ thuê), hãy sao lưu cơ sở dữ liệu bằng cách khác như phpMyAdmin, rồi cập nhật theo "B. Bằng lệnh" ở dưới.
- Nếu bản sao lưu được đặt trên S3, FTP hoặc SFTP, batch không xem được bên trong: batch hiện một dòng thông báo rồi tiếp tục cập nhật. Hãy tự kiểm tra theo [cách kiểm tra bản sao lưu](/vi/backup?id=check_backup_db).
- Batch cập nhật Exment 6.2, 7.0, 7.1, 7.2 và 7.3, mỗi bản trong dòng của nó. Với phiên bản khác (bản phát triển, v.v.) hoặc khi không biết phiên bản, batch dừng trước khi cập nhật.
- Không thể chạy hai batch cùng lúc trong cùng một thư mục (bản cho Linux, Mac, Xserver, Sakura). Khi đang chạy, trong thư mục Exment có thư mục `exment-update.lock`; khi kết thúc nó được xóa. Nếu batch bị buộc dừng (ví dụ máy chủ ngừng), thư mục này còn lại. Nếu nó cũ hơn 12 giờ, lần chạy sau hiện một dòng thông báo rồi tiếp tục cập nhật. Trước đó, batch chỉ hiện "Another run of this script is going on …" mà không làm gì. Nếu muốn chạy ngay, hãy chắc chắn không có batch nào đang chạy, chạy `rm -r exment-update.lock` trong thư mục Exment, rồi chạy lại batch. Batch cho Windows cũng không chạy hai lần cùng lúc; dù bị buộc dừng cũng không còn lại gì cần xóa.
- Khi việc cập nhật bị ngắt giữa chừng và Exment không khởi động được, hãy chạy lại batch: những việc cần làm sẽ được hiện ra (bản cho Linux, Xserver, Sakura đưa về các gói trước đó, bản cho Windows cài lại các gói mới). Hãy làm theo rồi chạy batch thêm một lần. Trang vốn không có `composer.lock` không trở về phiên bản trước; lần chạy tiếp theo sẽ hoàn tất việc cập nhật.
- Khi `composer update` trước đó bị ngắt giữa chừng và phiên bản trong `composer.lock` khác dòng với Exment đang cài, batch dừng trước khi cập nhật và hiện cách tiếp tục. Hãy làm theo rồi chạy lại batch.
- Không dùng được ở trang dùng SQL Server: chức năng sao lưu của Exment không hoạt động ở đó nên batch luôn dừng trước khi cập nhật. Hãy [sao lưu SQL Server](/vi/backup_sqlserver) rồi cập nhật theo "B. Bằng lệnh" ở dưới.
- v1.4.2 chưa được kiểm tra trên máy chủ thật của Xserver và Sakura Internet.
- Khi việc cập nhật cơ sở dữ liệu bị dừng và không khắc phục được, hãy xem [Trở về phiên bản trước khi cập nhật](/vi/update?id=go-back).

#### B. Bằng lệnh
Trước tiên hãy làm "2. Sao lưu" ở trên.  
Sau đó chạy các lệnh sau trong thư mục.

~~~
cd (thư mục gốc của dự án)
composer update
php artisan exment:update
~~~

**Để cập nhật mà vẫn ở dòng 7.2, 7.1 hoặc 7.0, và để nâng từ 7.0 hoặc 7.1 lên 7.2**, hãy chạy bốn dòng sau thay cho các lệnh ở trên (để nâng lên 7.2, giữ nguyên `~7.2.0`; để ở lại 7.1 ghi `~7.1.0`, để ở lại 7.0 ghi `~7.0.0`). Tùy theo composer.json, chỉ riêng `composer update` cũng có thể đưa trang lên dòng mới hơn như 7.3.

~~~
composer require --no-update "exceedone/exment:~7.2.0"
composer config audit.ignore PKSA-2q83-1815-s24b
composer update
php artisan exment:update
~~~

- Dòng thứ hai ghi lại danh sách từ đầu: các mã bạn tự thêm trong config → audit → ignore sẽ mất. Nếu có, hãy ghi tất cả các mã trong một lệnh, cách nhau bằng dấu cách.
- Trang mà composer.json vẫn còn `aacotroneo/laravel-saml2`: hãy dùng các lệnh trong [ghi chú phát hành](/release_note) (7.1 và 7.0, tiếng Anh) hoặc trong [Updating Exment](/update_vs_upgrade) (7.2, tiếng Anh).
- Trên trang chạy thật (APP_ENV=production) với Exment 7.1 hoặc 7.0, `php artisan exment:update` hỏi "Are you sure you want to run this command?". Lựa chọn ban đầu là No: hãy nhấn y, thấy hiện "● Yes" rồi mới nhấn Enter. Nếu chỉ nhấn Enter, sẽ hiện "Command cancelled." và cơ sở dữ liệu không được cập nhật: khi đó hãy chạy lại. Khi không có terminal (ví dụ cron), lệnh không hỏi mà hiện "Command cancelled." và cơ sở dữ liệu không được cập nhật (mã kết thúc là 0). Khi đó, hãy chạy tiếp `php artisan migrate --force`.

**Trang đang ở 6.2** chạy ba dòng sau. Không thêm `-W`, và không dùng `composer update` mà không ghi tên gói.

~~~
composer require --no-update "exceedone/exment:~6.2.24"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- Trang mà composer.json vẫn còn `aacotroneo/laravel-saml2`: hãy dùng các bước dành cho các trang đó trong [ghi chú phát hành](/release_note) của phiên bản 6.2 mới nhất (tiếng Anh).
- Trên trang chạy thật (APP_ENV=production) với Exment 6.2, `php artisan exment:update` hỏi "Are you sure you want to run this command?". Lựa chọn ban đầu là No: hãy nhấn y, thấy hiện "● Yes" rồi mới nhấn Enter. Nếu chỉ nhấn Enter, sẽ hiện "Command cancelled." và cơ sở dữ liệu không được cập nhật: khi đó hãy chạy lại. Khi không có terminal (ví dụ cron), lệnh không hỏi mà hiện "Command cancelled." và cơ sở dữ liệu không được cập nhật (mã kết thúc là 0). Khi đó, hãy chạy tiếp `php artisan migrate --force`.

Trong mọi trường hợp, cuối cùng hãy kiểm tra hai điều: `php artisan migrate:status` không còn Pending (chỉ xem phiên bản thì không biết cơ sở dữ liệu đã được cập nhật hay chưa), và phiên bản do `composer show exceedone/exment` hiển thị. Nếu chưa phải là bản mới nhất của dòng đang dùng, hãy xem [ghi chú phát hành](/release_note) (tiếng Anh) của phiên bản đó.

- Ngay sau khi phát hành, có thể chưa tìm thấy phiên bản mới nhất. Hãy chờ 10–20 phút rồi chạy lại.
- (Trang 7.0–7.3) Nếu `composer update` dừng với "security advisories", hãy xem config → audit → ignore trong composer.json. Nếu không có gì, chạy `composer config audit.ignore PKSA-2q83-1815-s24b` rồi cập nhật lại. Nếu đã có mã, hãy thêm mã này vào danh sách để các mã cũ không mất (đây là thông báo về tcpdf; trang từ zip chính thức đã có sẵn). Khi bị dừng, trang vẫn ở phiên bản cũ. Trang từ 7.3.12 trở đi có thể chạy luôn `php artisan exment:update`, lệnh này sẽ sửa và cập nhật.
- (Trang 7.2, 7.3) Nếu lệnh dừng với "security advisories" và có tên `robrichards/xmlseclibs`, hãy chạy `composer update exceedone/exment -o`, rồi chạy tiếp `php artisan exment:update --no-composer`. Chỉ Exment được cập nhật; các gói khác giữ nguyên phiên bản hiện tại. Khi bị dừng, trang vẫn ở phiên bản cũ. Không thêm thông báo này vào danh sách bỏ qua. Khi dùng `--no-composer`, màn hình hiển thị những điểm cần sửa và các lệnh để chạy bằng tay (`composer require …`, `composer update -W`); hiện tại đừng chạy các lệnh đó.
- Trên site production (`APP_ENV=production`), sẽ có câu hỏi xác nhận trước khi thay đổi cơ sở dữ liệu. Ở nơi không có terminal (script, cron, CI), hãy dùng `php artisan exment:update --force`. Ở 6.2, 7.0 và 7.1 không dùng được `--force`: hãy chạy `php artisan exment:update`, rồi chạy `php artisan migrate --force`.

**Với máy chủ thuê (Xserver, v.v.)**

- Trên Xserver, hãy chạy `composer update --ignore-platform-reqs` thay cho `composer update`, vì Xserver mặc định không có extension Sodium của PHP (nếu thật sự cần cài, hãy liên hệ bộ phận hỗ trợ của Xserver).
- Trên Sakura Internet, hãy chạy `nice -n 20 composer update --ignore-platform-req=ext-sodium` thay cho `composer update`, vì PHP của máy chủ thuê Sakura không có extension sodium. Batch cập nhật và cập nhật tự động cũng có thể dừng vì lý do này. Khi bị dừng, hãy cập nhật bằng các lệnh ở mục này (B).
- `php` khi dùng SSH có thể khác phiên bản với PHP đã chọn trên màn hình quản lý máy chủ. Hãy kiểm tra bằng `php --version`. Nếu khác, hãy liên kết `~/bin/php` tới phiên bản đó, hoặc chạy bằng đường dẫn đầy đủ như `/usr/bin/php8.3 artisan exment:update` ([máy chủ thuê](/vi/install_rental)).

#### C. Cập nhật tự động
Mỗi ngày kiểm tra xem có phiên bản mới không, nếu có thì chạy batch cập nhật. Cách cài đặt vui lòng xem [cập nhật tự động](/vi/update_auto).

- Cập nhật tự động chỉ lên được trong phạm vi của cập nhật thông thường. **Không vượt qua phiên bản major, ví dụ từ v6 lên v7**. Xem "[Số phiên bản và phạm vi cập nhật](/vi/update?id=Số-phiên-bản-và-phạm-vi-cập-nhật)" ở dưới.

#### D. Thay bằng zip (khi không dùng được lệnh composer)
Trang cài từ zip: trước tiên hãy sao lưu, rồi làm như sau (zip của dòng phiên bản hiện tại; trang 6.2 dùng zip 6.2 mới nhất; hãy chọn tệp ở hàng của dòng phiên bản đang dùng trên [trang tải về](https://exment.net/download/)).

<span class="red bold">Không giải nén đè lên thư mục hiện tại, cũng không giải nén bên cạnh nó (tệp `.env` trong zip sẽ thay thiết lập cơ sở dữ liệu và `APP_KEY`; thư mục trong zip tên là `exment`, nên giải nén bên cạnh cũng sẽ ghi đè).</span>

1. Giải nén zip vào một thư mục khác, ví dụ `/tmp`.
2. Đưa trang hiện tại vào chế độ bảo trì:

    ```
    php artisan down --render="errors::503"
    ```

3. Xóa `storage` trong thư mục mới, rồi sao chép `storage`, `.env`, `app/Exment`, `app/Admin` (nếu có) hiện tại và các tệp của `public`, `config` mà bạn đã thêm hoặc sửa vào đó (cùng chủ sở hữu và quyền). Xóa `bootstrap/cache/*.php` của thư mục mới (giữ lại thư mục).
4. Đổi tên các thư mục (ví dụ: thư mục hiện tại thành `exment_old`, thư mục mới thành `exment`; giữ lại thư mục cũ).
5. Trong thư mục mới, chạy các lệnh sau; chỉ chạy `up` sau khi `migrate:status` không còn Pending:

    ```
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- Khi quay lại thư mục cũ, cũng hãy chạy `php artisan up` ở đó.
- Trang đã thêm gói bằng composer (SAML, LDAP, S3...) hãy cập nhật theo các bước composer.

### Nâng từ phiên bản cũ
Ở các mốc phiên bản sau có các bước làm thủ công. Batch cập nhật và cập nhật tự động không vượt qua được.  
Vui lòng xem trang của mọi mốc nằm giữa phiên bản hiện tại và phiên bản mới nhất.

| Mốc phiên bản | Trang hướng dẫn |
|---|---|
| v3.x trở xuống → v4.0.x | [Cập nhật lên v4.0](/update/v4_0) |
| v4.3.x trở xuống → v4.4.x trở lên | [Cập nhật lên v4.4](/update/v4_4) |
| v4.4.x trở xuống → v5.0.0 trở lên | [Cập nhật lên v5.0](/update/v5_0_php8) |
| v5.0.x trở xuống → v6.0.0 trở lên | [Cập nhật lên v6.0](/update/v6_0_php8) |
| <span class="red bold">v6.x trở xuống → v7.0.0 trở lên</span> | <span class="red bold">[Cập nhật lên v7.0](/update/v7_0_0)</span> (phiên bản Laravel và namespace của thư viện màn hình quản trị thay đổi) |
| <span class="red bold">v7.2.x trở xuống → v7.3.0 trở lên</span> | <span class="red bold">[Cập nhật lên v7.3](/vi/update/v7_3_0)</span> (thư viện màn hình quản trị lên 2.x: tùy theo composer.json, chỉ `composer update` thì có thể vẫn ở v7.2) |

- Mỗi phiên bản được sửa lỗi đến khi nào, vui lòng xem [thời hạn hỗ trợ](/vi/support_policy).

## 4. Kiểm tra sau khi cập nhật
- Nhấn **Ctrl+F5** trên trình duyệt để tải lại màn hình.
- Kiểm tra ở "System Setting" → "System version information" xem đã là phiên bản mới chưa.
- Xem số lượng dữ liệu của các bảng chính có giống trước khi cập nhật không.
- Mở một vài dữ liệu và kiểm tra giá trị cùng tệp đính kèm có hiển thị không. Hãy thử mỗi màn hình thường dùng một lần (danh sách, tạo mới, lưu, in chứng từ, v.v.).
- Chạy `php artisan migrate:status` trên máy chủ và kiểm tra không còn mục "Pending". Nếu còn, hãy chạy lại `php artisan exment:update`.
- Nếu xảy ra lỗi, vui lòng xem [Xử lý sự cố](/vi/troubleshooting).
- Sau khi cập nhật, hãy kiểm tra phiên bản mới của plugin chính thức đi kèm trong "Quản lý tính năng" (xem "[Cập nhật và plugin chính thức đi kèm](/vi/update?id=cập-nhật-và-plugin-chính-thức-đi-kèm)" bên dưới).

<a id="go-back"></a>

### Trở về phiên bản trước khi cập nhật
Trước hết hãy khắc phục nguyên nhân hiện trên màn hình hoặc trong log rồi cập nhật lại. Chỉ khi không khắc phục được, hãy trở về phiên bản trước khi cập nhật theo các bước sau (ví dụ cho trang cài bằng composer; trên Windows hãy làm tương tự bằng Explorer, v.v.).

<span class="red bold">Dữ liệu nhập hoặc sửa sau khi sao lưu sẽ mất.</span> Hãy xuất trước những gì cần thiết.

**Trước khi trở về, hãy xem ngày giờ của bản sao lưu.** Khi batch cập nhật dừng hai lần liên tiếp, các bước hiện trên màn hình dùng bản sao lưu tạo trước lần cập nhật đầu tiên. Nếu trang vẫn được sử dụng sau lần đầu, dữ liệu nhập trong khoảng đó sẽ mất. Đừng xóa bản sao lưu mới hơn được tạo ở đầu lần thứ hai (trong `storage/app/backup/list`). Nếu đã nhập dữ liệu sau lần đầu, hãy hỏi quản trị viên của trang hoặc công ty đã cài đặt trước khi trở về.

Cần có: `composer.json` và `composer.lock` trước khi cập nhật, và tệp zip sao lưu trước khi cập nhật (trong `storage/app/backup/list`). Hãy [kiểm tra bên trong tệp zip](/vi/backup?id=check_backup_db) trước. Ở trang mà batch cập nhật `v1.4.2` trở lên dừng khi cập nhật cơ sở dữ liệu, hai tệp trước khi cập nhật còn trong thư mục Exment với tên `composer.json.before-update` và `composer.lock.before-update`.

1. Dừng cron, queue worker và cập nhật tự động.
2. Chạy các lệnh sau trong thư mục Exment. **Khôi phục chương trình trước, cơ sở dữ liệu sau** (nếu làm ngược lại, cơ sở dữ liệu sẽ lại chuyển sang dạng mới). Ghi tên tệp zip không có `.zip`.

~~~
mv vendor vendor.failed
cp (thư mục chứa bản sao)/composer.json composer.json
cp (thư mục chứa bản sao)/composer.lock composer.lock
composer install --no-plugins
php artisan exment:restore (tên tệp zip) --yes
php artisan exment:update
~~~

- Trên Xserver, hãy thêm cả `--ignore-platform-reqs` vào `composer install`.
- Trên Sakura Internet, hãy thêm cả `--ignore-platform-req=ext-sodium` vào `composer install`.
- **Khi trở về phiên bản 6.2:** sau `composer install` và trước khi khôi phục, hãy chạy một dòng lệnh ở [Trước khi khôi phục trên 6.2](/vi/backup?id=restore-emoji-62).
- Dòng cuối `php artisan exment:update`: trên trang chính thức (APP_ENV=production), khi được hỏi hãy trả lời yes. Đừng bỏ qua: tệp màn hình của phiên bản mới sẽ còn lại và các trang sau khi đăng nhập có thể báo lỗi (500).
- Trong khi đang trở về (từ `composer install` đến `exment:update` cuối cùng), các trang có thể báo lỗi (500). Khi chạy xong tất cả các dòng thì trang mở được.
- Nếu sau khi trở về mà màn hình đăng nhập vẫn báo lỗi (500), có thể các tệp màn hình do phiên bản mới tạo ra vẫn còn. `php artisan view:clear` hiển thị "cleared successfully" cả khi không xóa được. Trên Linux, khi người dùng gõ lệnh khác với người dùng của máy chủ web, hãy chạy `sudo -u www-data find storage/framework/views -maxdepth 1 -type f -name '*.php' -delete` trong thư mục Exment (thay `www-data` bằng tên người dùng của máy chủ web, ví dụ có thể là `apache` hoặc `nginx`). Lệnh này chỉ xóa các tệp màn hình; chúng được tạo lại khi mở trang.
- Khi trong các dòng lệnh để trở về mà batch cập nhật hiển thị có `php artisan view:clear`, hãy gõ đến dòng đó, kể cả khi `composer install` trước đó kết thúc với lỗi. Sau đó, khắc phục nguyên nhân gây lỗi và gõ lại dòng `composer install` hiển thị trên màn hình.
- Với Composer cũ (ví dụ 2.5), `composer install` có thể dừng với lỗi "TypeError". Khi đó, hãy chạy lại đúng dòng đó một lần nữa, rồi làm tiếp các dòng sau.
- Khi phiên bản trở về là 7.2.16 trở lên (dòng 7.2) hoặc 7.3.12 trở lên (dòng 7.3), hãy viết dòng cuối là `php artisan exment:update --no-composer`. Nếu không, composer sẽ lại nâng lên phiên bản mới. Cách này đã được kiểm tra với dòng 7.2, trên Linux và Windows.
- Với MySQL 8, khi trở về 6.2, 7.0, 7.1 hoặc phiên bản đến 7.2.8, hãy bật `local_infile` trên máy chủ MySQL trước khi khôi phục ([Sao lưu](/vi/backup)). Nếu vẫn tắt, bảng có thể bị trống.
- Với trang dùng queue worker và `.env` có `QUEUE_CONNECTION=database`: dừng worker trước `exment:restore`; sau khi khôi phục và trước khi chạy lại worker, hãy chạy `php artisan queue:clear database --queue=default --force`. Lệnh này giúp email và webhook đang chờ lúc sao lưu không bị gửi lại lần nữa. Các việc đang chờ khác và những gì chưa được gửi cũng bị xóa.
- Kiểm tra có đăng nhập được không và phiên bản bằng `composer show exceedone/exment`, rồi chạy lại những gì đã dừng. Sau đó có thể xóa thư mục `vendor.failed`.
- Nếu không có bản sao `composer.lock`, cách chỉ định số phiên bản bằng `composer require` có thể bị từ chối với phiên bản cũ có cảnh báo bảo mật. Nếu có bản sao lưu cả thư mục, hãy trở về bản đó.
- Sau khi nâng cấp sang dòng khác (ví dụ 7.2 → 7.3), hãy xem phần trở về phiên bản cũ ở trang của phiên bản đó. Không dùng `php artisan migrate:rollback`.

## Cập nhật và plugin chính thức đi kèm
Từ Exment v7.2.1, các plugin chính thức miễn phí (quản lý dự án, Bộ phận hỗ trợ, Groupware) được đi kèm Exment (gói exceedone/exment-plugins-release).

`composer update` và `php artisan exment:update` (cả batch cập nhật và cập nhật tự động) mang đến plugin đi kèm mới cùng với Exment mới. **Nhưng plugin trang web đang dùng không tự chuyển.** Plugin có dữ liệu và thiết lập, nên quản trị viên hệ thống quyết định khi nào chuyển.

Vì vậy, sau khi cập nhật, trang web có hai loại:

| | Nằm ở đâu | Khi nào thay đổi |
| --- | --- | --- |
| Plugin đang dùng | Thư mục plugin của trang web và cơ sở dữ liệu | Khi quản trị viên hệ thống chuyển trong "Quản lý tính năng" |
| Plugin đi kèm | Trong gói của Exment (exceedone/exment-plugins-release) | Khi cập nhật Exment |

### Cách chuyển
1. Mở "[Quản lý tính năng](/vi/feature?id=plugin-chính-thức-miễn-phí-đi-kèm-exment)". Các plugin đi kèm hiện trong mục "Plugin chính thức miễn phí (đi kèm Exment)".
2. Khi có phiên bản mới, sẽ hiện "Có phiên bản mới ...". Bấm "Cập nhật lên phiên bản này" để chuyển. Thiết lập, menu và quyền được giữ lại.
3. Phiên bản trước khi chuyển vẫn còn. Nếu có gì không chạy, hãy quay lại bằng "Quay lại phiên bản trước (...)".

- Chỉ hiện các plugin chính thức đã kiểm tra được chữ ký của Exceed One.
- Khi phiên bản mới có bản sửa lỗi bảo mật, quản trị viên hệ thống được báo một lần: bằng thông báo ở trang chủ và ở chuông (và bằng email ở trang gửi được email). Xem [Thông báo bản sửa lỗi bảo mật](/vi/feature?id=thông-báo-bản-sửa-lỗi-bảo-mật).
- Plugin chưa từng bấm "Dùng" sẽ không được cài khi cập nhật.
- Ở trang mà đơn vị vận hành đổi phiên bản (như Exment SaaS), không có nút; đơn vị vận hành sẽ chuyển.

### Khi phiên bản đi kèm mới đến
- Exment 7.2.x dùng gói exceedone/exment-plugins-release trong phạm vi `~7.2.0`. Vì vậy `composer update` mang đến plugin đi kèm mới nhất của 7.2.x **ngay cả khi Exment không có phiên bản mới** (ví dụ, ExmentPM 1.7.24 đến cùng gói 7.2.22).
- Khi đến, plugin đang dùng không thay đổi. Chỉ chuyển khi quản trị viên hệ thống bấm "Cập nhật lên phiên bản này" trong "Quản lý tính năng".
- File zip tải từ exment.net chứa plugin đi kèm của ngày tạo zip. Zip chỉ được tạo lại khi có phiên bản Exment mới. Trang web cài từ zip cũng nhận plugin đi kèm mới hơn ở lần `composer update` tiếp theo.
- Exment 7.3 nhận cùng plugin đi kèm như 7.2 (plugin chính thức chạy được trên cả hai; Exment 7.3 dùng gói trong phạm vi `^7.2`).

## Số phiên bản và phạm vi cập nhật
Số phiên bản của Exment là "major . minor . patch" (ví dụ v7.1.0). Số nào tăng sẽ quyết định cách cập nhật.

| Loại | Ví dụ | Nội dung | Cách cập nhật |
|---|---|---|---|
| Patch | v7.0.2 → v7.0.3 | Chỉ sửa lỗi và lỗ hổng bảo mật | Cập nhật thông thường |
| Minor | v7.0.x → v7.1.0 | Có chức năng mới; màn hình có thể thay đổi một chút | Cập nhật thông thường. Hãy đọc [release note](/release_note) trước |
| Major | v6.x → v7.0 | Yêu cầu về Laravel, PHP và cấu trúc chương trình thay đổi lớn | **Không lên được bằng cập nhật thông thường**. Hãy làm theo "Nâng từ phiên bản cũ" |

### Vì sao phiên bản major không tự động lên
- Batch cập nhật và cập nhật tự động dùng `composer update`. Lệnh này cài phiên bản mới nhất trong phạm vi ghi ở `composer.json`.
- Ví dụ, với `"exceedone/exment": "^7.0"` thì là bản v7.x mới nhất, không lên v8. Với `"^6.2"` thì là bản v6.x mới nhất, dù v7 đã ra.
- Nếu vẫn dùng v6 và để cập nhật tự động chạy, nó sẽ thấy "có phiên bản mới hơn (v7)" và chạy batch cập nhật mỗi ngày (phiên bản vẫn là v6.x mới nhất). Hãy nâng lên v7, hoặc tắt cập nhật tự động cho đến khi nâng.

## Khác
- Cài bản phát triển, quay về phiên bản cũ, hoặc tạm thời thay chương trình: [bản phát triển và phiên bản cũ](/vi/update_tmp)
