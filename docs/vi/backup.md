# Sao lưu / Khôi phục
Cách "sao lưu" (backup) để cất giữ dữ liệu của Exment, và cách "khôi phục" (restore) để đưa về như cũ bằng dữ liệu đã cất giữ.

| Việc muốn làm | Xem ở đâu |
|---|---|
| Sao lưu ngay bây giờ | Thực hiện sao lưu thủ công |
| Tự động sao lưu vào giờ đã định, ví dụ mỗi ngày | Thực hiện sao lưu tự động |
| Đưa về như cũ từ bản sao lưu | Khôi phục |
| Làm bằng lệnh | (Dành cho người dùng nâng cao) Sao lưu bằng lệnh, (Dành cho người dùng nâng cao) Khôi phục bằng lệnh |

<!-- mv:backup -->
**Xem video (59 giây)**  
Cách sao lưu, kiểm tra bản sao lưu và sao lưu tự động.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/backup_en.webp" width="1280" height="720" aria-label="Sao lưu / Khôi phục" style="max-width:100%;height:auto"><source src="/media/howto/backup_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="vi" label="Tiếng Việt" src="/docs/media/howto/backup_vi.vtt?v=b1" default></video>

<small>Giọng đọc: tiếng Anh, Kokoro (giọng tổng hợp), có phụ đề tiếng Việt. Dữ liệu và tên trên màn hình là giả định.</small>
<!-- /mv:backup -->

## Tổng quan
Sao lưu và khôi phục được dùng, ví dụ, trong những lúc sau.

- Sao lưu trước khi cập nhật dữ liệu lớn, để khi không suôn sẻ thì đưa về như cũ.
- Sao lưu mỗi ngày để phòng sự cố không lường trước.
- Chuyển toàn bộ dữ liệu từ môi trường hiện có sang môi trường khác. (Trước khi làm, xin nhất định kiểm tra hoạt động.)

Đối tượng sao lưu như sau.
- Cơ sở dữ liệu
- Tệp plugin
- Tệp đính kèm
- Tệp nhật ký
- Tệp cấu hình

![Cơ sở dữ liệu và các tệp được gom vào một tệp zip. Tải xuống và giữ thêm ở nơi khác. Khôi phục từ tệp zip](img/backup/fig-backup.webp)

Tệp zip sao lưu nằm ở `storage/app/backup/list` trên máy chủ. Hãy tải xuống và giữ thêm một bản ở nơi khác, phòng khi máy chủ hỏng. Khi khôi phục, chọn tệp zip trong danh sách hoặc tải tệp lên.

## Lưu ý
- Khi chuyển sang môi trường khác, tùy môi trường mà có thể không hoàn tất bình thường.  
Đặc biệt, khi chuyển sang hệ điều hành khác (Windows hay Linux), loại cơ sở dữ liệu khác (MySQL hay MariaDB), phiên bản cơ sở dữ liệu khác, vì nhiều nguyên nhân mà có thể không hoàn tất bình thường.  
Nhất định hãy kiểm tra từ trước.

- Về việc kiểm tra trước, chủ yếu khuyến nghị các việc sau.
    - Làm môi trường đích ở môi trường phát triển, v.v.
    - Thử chuyển ở giai đoạn mới chỉ tạo định nghĩa bảng.
    - Để loại cơ sở dữ liệu, phiên bản cơ sở dữ liệu giống nhau.

- <span class="red">Hiện tại, với SQLServer, sao lưu / khôi phục tự động chưa được hỗ trợ.  </span>
Xin hãy sao lưu / khôi phục thủ công theo các bước ở [Sao lưu / Khôi phục (SQL Server)](/vi/backup_sqlserver).

- Nếu dùng [Lưu trữ dữ liệu], các tệp lưu trữ (thư mục `storage/app/data_archive`) không nằm trong bản sao lưu này. Hãy chép riêng cả thư mục. Nếu lưu ở "Nơi lưu bản sao lưu (S3...)" thì đó là thư mục `data_archive` ở nơi đó.

## Màn hình
- Chọn "Cài đặt quản trị > Sao lưu" từ menu bên trái.  
Hoặc truy cập URL dưới đây.  
http(s)://(URL của Exment)/backup  
Khi đó, màn hình sao lưu sẽ được hiển thị.
![Màn hình sao lưu](../img/backup/backup1.png)

> ※ URL là theo thiết lập chuẩn không có "/admin" (site cài mới từ v7.2.1 trở đi). Nếu `ADMIN_ROUTE_PREFIX` trong `.env` có giá trị (site cài từ phiên bản trước là "admin"), hãy thêm giá trị đó sau URL của site (ví dụ: `http(s)://(URL của Exment)/admin/backup`). Chi tiết vui lòng xem [Thay đổi hoặc xóa "admin" trong URL](/vi/additional_prefix).

## Sao lưu
Có 2 cách sao lưu: "thủ công" và "tự động".

### Thực hiện sao lưu thủ công
Các bước sao lưu thủ công vào lúc bạn muốn.

- Nhấp nút [Sao lưu] ở phía trên bên phải trang.  
![Màn hình sao lưu](../img/backup/backup2.png)  

- Hộp thoại xác nhận hiển thị, hãy nhấp [Xác nhận] rồi chờ.  
**※ Sao lưu mất rất nhiều thời gian. Xin đừng thao tác gì và hãy chờ.**
![Màn hình sao lưu](../img/backup/backup3.png)  

- Khi hoàn tất, thông báo sẽ hiển thị.  
Trong danh sách bản sao lưu sẽ có tệp với ngày giờ tạo là ngày giờ đã thực hiện.
![Màn hình sao lưu](../img/backup/backup4.png)  
![Màn hình sao lưu](../img/backup/backup5.png)  

- Tệp sao lưu đã tạo có thể tải xuống.  
Hãy nhấp liên kết [Tải xuống] ở dòng của bản sao lưu.  
![Màn hình sao lưu](../img/backup/backup6.png)  

- Tên tệp của bản sao lưu đã tạo có thể đổi.  
Hãy nhấp liên kết [Sửa tên tệp] ở dòng của bản sao lưu.  
※ Không đặt được tên có chứa kana nửa cỡ (half-width), ký hiệu.
![Màn hình sao lưu](../img/backup/backup9.png)  
- Sau khi nhập tên tệp, hãy nhấp nút [Gửi].
![Màn hình sao lưu](../img/backup/backup10.png)  

- Khi hoàn tất, thông báo hiển thị và tên tệp trong danh sách bản sao lưu thay đổi.
![Màn hình sao lưu](../img/backup/backup11.png)  

![Màn hình sao lưu](../img/backup/backup12.png)  

### Thực hiện sao lưu tự động
Có thể tự động sao lưu vào giờ đã định.  
Nếu sao lưu định kỳ, khi lỡ cập nhật dữ liệu sai nhiều, v.v. cũng phục hồi được.  
**※ Cần thiết lập [lịch tác vụ](/vi/additional_task_schedule) từ trước.**

Ví dụ, đây là cách thiết lập để sao lưu vào "3 giờ đêm", "cách 1 ngày", "giữ 7 thế hệ bản sao lưu".  

- Ở "Cài đặt sao lưu", đặt lựa chọn "Sao lưu tự động" thành "YES".
![Màn hình sao lưu](../img/backup/backup7.png)  

- Đổi các thiết lập tùy chọn.
![Màn hình sao lưu](../img/backup/backup8.png)  

- Sau đó, nhấp nút [Lưu] ở phía dưới trang.  

<h3 id="backup_command"><a href="#/vi/backup?id=backup_command" data-id="backup_command" class="anchor"><span>(Dành cho người dùng nâng cao) Sao lưu bằng lệnh</span></a></h3>

Cũng có thể sao lưu bằng lệnh. Tại thư mục gốc của dự án, hãy chạy lệnh sau.

~~~
php artisan exment:backup
~~~

- Khi không chỉ định "--target=", tất cả các đối tượng (cơ sở dữ liệu, tệp plugin, tệp đính kèm, tệp nhật ký, tệp cấu hình) được sao lưu.
- Khi muốn giới hạn đối tượng, chỉ định ở "--target=" các khóa sau, phân cách bằng dấu phẩy.
    - database : cơ sở dữ liệu
    - plugin : tệp plugin
    - attachment : tệp đính kèm
    - log : tệp nhật ký
    - config : tệp cấu hình

~~~
# Ví dụ: khi chỉ sao lưu cơ sở dữ liệu và tệp đính kèm
php artisan exment:backup --target=database,attachment
~~~


<a id="check-backup-db"></a>

<h3 id="check_backup_db"><a href="#/vi/backup?id=check_backup_db" data-id="check_backup_db" class="anchor"><span>Kiểm tra bản sao lưu có cơ sở dữ liệu hay không</span></a></h3>

Ở các phiên bản đến 6.2.19, 7.0, 7.1 và đến 7.2.8, với một số tổ hợp giữa trình khách mysqldump và máy chủ cơ sở dữ liệu, bản sao lưu có thể được lưu mà không có cơ sở dữ liệu dù màn hình báo thành công (các tệp `.sql` có 0 byte). Ví dụ: công cụ trình khách MariaDB từ 11.4 với máy chủ MySQL 8 dùng chứng chỉ tự ký, hoặc với máy chủ MariaDB không có TLS. Điều tương tự xảy ra mỗi khi mysqldump thất bại. **Ở 6.2, 7.0, 7.1 và đến 7.2.8, khôi phục từ bản sao lưu như vậy sẽ làm trống các bảng như người dùng và thiết lập mà không báo lỗi.**

- Mở tệp zip của bản sao lưu và xem kích thước của các tệp `.sql` ở cấp trên cùng. **Nếu có tệp 0 byte hoặc nhỏ hơn 1 KB (chỉ có phần đầu), thì bản sao lưu đó không chứa đầy đủ cơ sở dữ liệu. Đừng khôi phục từ bản đó.**
- Hãy mở cả `table_definition.sql` bằng trình soạn thảo văn bản và xem dòng cuối có bắt đầu bằng `-- Dump completed` không. Nếu không, việc dump đã dừng giữa chừng: đừng khôi phục từ bản đó.
- Cập nhật lên 6.2.20 trở lên (với 6.2) hoặc 7.2.9 trở lên (với 7.2), tạo bản sao lưu mới và kiểm tra theo cách tương tự. Với 7.0 và 7.1, hãy kiểm tra mỗi khi sao lưu.
- Từ v7.2.9, khi mysqldump thất bại hoặc chỉ ghi ra tệp trống, việc sao lưu sẽ thất bại kèm lý do và gợi ý. Việc khôi phục kiểm tra mọi tệp và kết nối trước khi thay đổi cơ sở dữ liệu; nếu kiểm tra không đạt, nó dừng lại với thông báo rằng chưa khôi phục gì và cơ sở dữ liệu không thay đổi. Lỗi của sao lưu tự động được ghi vào log. Khôi phục từ tệp zip sao lưu trống (0 byte) cũng dừng lại như vậy (trước đây báo thành công nhưng không khôi phục gì). Tuy nhiên, tệp không phải 0 byte nhưng bị cắt giữa chừng thì không phải lúc nào cũng bị từ chối, kể cả từ v7.2.9. Với các bản sao lưu tạo bằng phiên bản cũ, hãy kiểm tra như trên trước khi khôi phục.
- Từ 6.2.24, 7.0.10 và 7.1.7, việc khôi phục cũng dừng trước khi thay đổi cơ sở dữ liệu khi tệp `.sql` trống, hoặc khi phát hiện tệp `.sql` chứa dữ liệu của các bảng bị cắt giữa chừng. Việc `table_definition.sql` bị cắt giữa chừng có thể không được phát hiện: hãy xem dòng cuối của tệp như đã nêu ở trên.
- Với sao lưu tự động, ở các phiên bản đến 6.2.19, 7.0, 7.1 và đến 7.2.8, lần chạy thất bại cũng được tính vào số bản lưu giữ lại. Nếu thất bại liên tiếp, các bản sao lưu đúng sẽ bị xóa dần từ bản cũ nhất. Thỉnh thoảng hãy kiểm tra cả các tệp zip của sao lưu tự động theo cách tương tự.
- Hãy chắc chắn nơi lưu bản sao lưu còn dung lượng trống, và so sánh kích thước tệp zip với ngày hôm trước. Nếu đột nhiên nhỏ đi, hãy xem bên trong.
- Từ 6.2.21, 7.2.10 và 7.3.0, các view của cơ sở dữ liệu không có trong bản sao lưu. Các view của Exment được tạo lại khi khôi phục. Nếu bạn tự tạo view, hãy lưu riêng một bản.

<a id="backup-db-rights"></a>

#### Quyền của người dùng cơ sở dữ liệu cần cho việc sao lưu
Người dùng được tạo bằng `GRANT ALL PRIVILEGES` như trong các bước ở [Máy chủ](/vi/server) là đủ quyền. Nếu bạn giới hạn quyền, ngoài `SELECT` còn cần `LOCK TABLES`; các phiên bản đến 6.2.20, 7.0.9, 7.1.6 và 7.2.9 dump cả view nên cần thêm `SHOW VIEW`. Nếu thiếu, `mysqldump` sẽ thất bại.

Với tư cách quản trị viên cơ sở dữ liệu, hãy cấp quyền như sau. Đổi tên cơ sở dữ liệu, người dùng và host (sau `@`: `localhost`, `%`, v.v.) thành tên mà trang đang dùng. Chạy `SELECT CURRENT_USER();` bằng người dùng của trang sẽ hiện người dùng và host. Nếu hiện `Can't find any matching row in the user table` hoặc `You are not allowed to create a user with GRANT` thì tên này chưa đúng.

~~~sql
GRANT SELECT, LOCK TABLES, SHOW VIEW ON exment_database.* TO 'exment_user'@'localhost';
~~~

<a id="mysqldump-mysql"></a>

#### Khi bạn tự dùng mysqldump (máy chủ MySQL)
Khi dùng `mysqldump` của MariaDB với máy chủ MySQL, dump kết thúc không báo lỗi nhưng **không nạp lại được vào MySQL**: nếu có cột dùng chỉ mục tìm kiếm, việc nạp dừng với `ERROR 3105`.

- Với máy chủ MySQL, hãy dùng **`mysqldump` của MySQL** hoặc **sao lưu của Exment** (`php artisan exment:backup`). Bản sao lưu tạo bằng Exment từ v7.2.9 khôi phục được bằng cả hai loại client.
- Nếu `mysqldump --version` hiện "MariaDB" thì đó là của MariaDB. Trên một số hệ điều hành như Debian, `mysqldump` được cài là của MariaDB.
- `mysqldump` trong image PHP của docker-exment cũng là của MariaDB. Hãy lấy dump của máy chủ MySQL bằng `mysqldump` trong container MySQL.
- Các trang dùng máy chủ cơ sở dữ liệu MariaDB không bị ảnh hưởng.

Với bản dump đã có, hãy xem hai dòng đầu: nếu dòng 1 hoặc dòng 2 có "MariaDB dump" thì là của MariaDB; nếu dòng 1 là "-- MySQL dump …" thì là của MySQL. Cũng hãy kiểm tra dòng cuối là "-- Dump completed on …".

~~~
head -2 exment.sql
~~~

Với trang dùng MySQL trên docker-exment, hãy lấy dump như sau trong thư mục docker-exment. Chạy trong terminal Linux (trên Windows: trong WSL).

~~~
# lấy dump
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 "$MYSQL_DATABASE"' > exment.sql

# khôi phục (dữ liệu hiện tại bị ghi đè và mất)
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot --default-character-set=utf8mb4 "$MYSQL_DATABASE"' < exment.sql
~~~

Các bảng được thêm sau khi lấy dump vẫn còn khi khôi phục.

<a id="mysqldump-mariadb"></a>

#### Khi bạn tự dùng mysqldump (máy chủ MariaDB)
Khi nạp dump của bảng có nhiều dòng vào máy chủ MariaDB, mức dùng CPU của cơ sở dữ liệu có thể vẫn cao dù đã nạp xong. Trên MariaDB 10.6, cơ sở dữ liệu còn có thể dùng hết bộ nhớ và dừng lại. Việc này xảy ra với bảng có cột dùng chỉ mục tìm kiếm. Đây là hoạt động của MariaDB, không phải lỗi của Exment.

- Khi lấy dump, **hãy thêm `--skip-add-locks`.** Khi chúng tôi kiểm tra trên MariaDB 10.6, 10.11 và 11.4, có tùy chọn này thì không xảy ra.
- Nếu không có `mysqldump`, hãy dùng `mariadb-dump`. Các tùy chọn giống nhau.
- Với chức năng sao lưu và khôi phục của Exment thì không xảy ra (đã kiểm tra trên MariaDB 10.6 và 10.11).
- Với máy chủ MySQL thì không cần tùy chọn này.

~~~
mysqldump -h (máy chủ) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --skip-add-locks --result-file=exment.sql exment_database
~~~

Với bản dump đã có, hãy bỏ các dòng khóa bảng trong khi nạp. Chạy trong terminal Linux. Tệp gốc không bị thay đổi và dữ liệu nạp vào vẫn giống như cũ (đã kiểm tra trên MariaDB 10.6, 10.11 và 11.4).

~~~
# khôi phục (dữ liệu hiện tại bị ghi đè và mất)
sed -e '/^LOCK TABLES `.*` WRITE;$/d' -e '/^UNLOCK TABLES;$/d' exment.sql | mariadb -h (máy chủ) -u root -p --default-character-set=utf8mb4 exment_database
~~~

<a id="mariadb-dump-memory"></a>

**Trên MariaDB 10.11.17 đến 10.11.19 và 11.4.11 đến 11.4.13, khi nạp dump, bộ nhớ của cơ sở dữ liệu có thể tăng liên tục cho đến khi cơ sở dữ liệu dừng lại.** Bộ nhớ vẫn tiếp tục tăng cả sau khi đã nạp xong.

- Chúng tôi khuyên dùng **10.11.20 trở lên với 10.11 và 11.4.14 trở lên với 11.4**. Khi kiểm tra trên 10.11.20 và 11.4.14, việc này không xảy ra.
- Nếu cần nạp dump trên các phiên bản nói trên, hãy lấy lại dump với cả `--skip-add-locks` và `--skip-disable-keys`. Khi kiểm tra trên 11.4.12, việc này không xảy ra (chạy trong terminal Linux).

~~~
mariadb-dump --single-transaction --skip-add-locks --skip-disable-keys (tên cơ sở dữ liệu) > exment.sql
~~~

- Khi đã xảy ra, khởi động lại cơ sở dữ liệu thì bộ nhớ ngừng tăng (đã kiểm tra trên 11.4.12). Trước khi nạp lại cùng bản dump đó, hãy làm một trong hai cách trên.
- Khi khôi phục bằng `php artisan exment:restore` thì không xảy ra (đã kiểm tra trên 11.4.12).

#### Truyền tùy chọn cho mysqldump và mysql
Khi cài đặt TLS của trình khách và máy chủ không khớp, bạn có thể thêm tùy chọn trong `.env` (từ v7.2.9).

~~~
# tùy chọn thêm vào mysqldump (sao lưu)
EXMENT_DB_DUMP_OPTIONS=--skip-ssl-verify-server-cert
# tùy chọn thêm vào mysql (khôi phục và kiểm tra kết nối trước đó)
EXMENT_DB_RESTORE_OPTIONS=--skip-ssl-verify-server-cert
~~~

- Trình khách MariaDB: `--skip-ssl-verify-server-cert` (hoặc ghi `skip-ssl-verify-server-cert` trong `[client]` của my.cnf)
- Trình khách MySQL: `--ssl-mode=DISABLED`, hoặc `--ssl-mode=VERIFY_CA --ssl-ca=...` với tệp CA
- Ghi xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).

#### MySQL 8 với local_infile là OFF
Trên MySQL 8, `local_infile` mặc định là OFF. Khi đó, việc khôi phục ở v7.2.8 trở về trước có thể làm trống các bảng giữa chừng: `LOAD DATA LOCAL INFILE` thất bại sau khi các bảng đã bị thay thế. **Trên máy chủ như vậy, đừng khôi phục bằng v7.2.8 trở về trước; hãy cập nhật lên v7.2.9 trước.**

Từ 6.2.24, 7.0.10, 7.1.7 và 7.2.9, việc khôi phục kiểm tra điều này trước khi thay đổi cơ sở dữ liệu và dừng lại kèm gợi ý nếu không đạt. Trước khi khôi phục, hãy bật `local_infile` trên máy chủ MySQL (ghi vào my.cnf của máy chủ như dưới đây rồi khởi động lại, hoặc chạy `SET GLOBAL local_infile=1;`).

~~~
[mysqld]
local_infile=1
~~~

- `LOAD DATA LOCAL INFILE` do Exment (PHP) gửi tới cơ sở dữ liệu, khi nạp dữ liệu của các bảng tùy chỉnh. Cần `local_infile=ON` trên máy chủ cơ sở dữ liệu và tùy chọn `PDO::MYSQL_ATTR_LOCAL_INFILE` của kết nối PHP. Phía PHP do Exment tự bật nên không cần cài đặt. Lệnh mysql (khi nạp định nghĩa bảng) không cần `--local-infile`.

#### Nếu bạn dùng docker-exment
Trong image PHP của docker-exment, `mysql` và `mysqldump` là trình khách MariaDB. docker-exment mới nhất đưa một tệp cài đặt vào image để trình khách này kết nối được với MySQL và MariaDB của stack. Hãy lấy docker-exment mới nhất (`git pull`) và build lại image PHP (ví dụ `docker compose build php`, rồi `docker compose up -d`). Xem [README của docker-exment](https://github.com/exceedone/docker-exment#the-mysql-and-mysqldump-clients-in-the-php-container).

## Khôi phục
Có 2 cách khôi phục (phục hồi) dữ liệu: "chọn từ danh sách bản sao lưu" và "tải lên".  

<span class="red bold">Khi khôi phục, dữ liệu hiện tại sẽ được thay bằng dữ liệu lúc sao lưu. Dữ liệu đã nhập hoặc thay đổi sau lần sao lưu đó sẽ bị mất.</span>

Trước khi khôi phục, hãy làm những việc sau.

1. **Sao lưu trạng thái hiện tại.** Nếu có trục trặc, bạn có thể khôi phục bản sao lưu này để trở về trạng thái hiện tại.  
Từ v7.3.0 trở đi, nếu để "Sao lưu dữ liệu hiện tại (khuyến nghị)" trên màn hình khôi phục ở YES, hệ thống sẽ tự động sao lưu trước khi khôi phục (tên tệp là "beforerestore" kèm ngày giờ). Với các phiên bản cũ hơn, hãy [sao lưu thủ công](/vi/backup?id=thực-hiện-sao-lưu-thủ-công) trước.
2. **Kiểm tra tên và ngày của tệp cần khôi phục.**

### Lưu ý khi khôi phục
- Khi phiên bản Exment lúc sao lưu khác với phiên bản Exment đang cài, sau khi khôi phục cần cập nhật cơ sở dữ liệu lên mới nhất.  
Ví dụ: 
    - Phiên bản lúc sao lưu: v1.1.6 
    - Phiên bản hiện tại: v1.2.0  
    → Cần cập nhật cơ sở dữ liệu lên mới nhất  
    
Trường hợp đó, sau khi khôi phục, hãy chạy lệnh sau.  

~~~
php artisan exment:update
~~~

- **Thông báo đang chờ (trang có dùng queue worker):** trước khi quay lại, hãy dừng worker và làm trống bảng `jobs`. Trước đó hãy xem trong bảng còn thông báo nào cần gửi không. Nếu để lại, sau khi quay lại worker sẽ chạy chúng và các email đang chờ sẽ được gửi đi.

    ~~~sql
    -- MySQL / MariaDB
    SELECT id, queue, FROM_UNIXTIME(created_at), LEFT(payload, 3000) FROM jobs;
    DELETE FROM jobs;
    ~~~

    `DELETE FROM jobs;` xóa không chỉ thông báo mà cả những việc khác đang chờ (sao lưu, cập nhật chỉ mục tìm kiếm...).

    Bản sao lưu cũng có thể chứa các thông báo đang chờ vào lúc sao lưu: hãy xem lại một lần nữa sau khi quay lại, trước khi chạy worker.

- Sau khi khôi phục, bạn sẽ tự động bị đăng xuất. Hãy đăng nhập bằng ID và mật khẩu của người dùng đã được sao lưu.  
- Sau khi khôi phục, hãy xem số lượng dữ liệu của các bảng chính và của người dùng có khớp với lúc sao lưu không. Nếu tệp dữ liệu (`.tsv`) của bảng tạo trên màn hình hoặc của người dùng bị cắt giữa chừng, một phần dữ liệu có thể không được khôi phục và có người không đăng nhập được, dù màn hình báo thành công.  

- Từ v7.3.3, "Tệp cấu hình" không chứa các bí mật của `.env` (khóa, mật khẩu, token `EXMENT_`...). Khi khôi phục sang máy chủ khác, hãy đặt chúng vào `.env` của máy chủ đó. Xem [Bảo vệ bí mật](/vi/secrets).

- Từ v4.1.0, trong khi đang khôi phục, hệ thống ở chế độ bảo trì.  
Khi khôi phục xong, chế độ bảo trì tự động được hủy. Nếu chẳng may vì lý do nào đó chế độ bảo trì không được hủy, hãy hủy chế độ bảo trì theo các bước ở [Hủy chế độ bảo trì](/vi/troubleshooting).

- Từ v7.3.3, khi khôi phục từ màn hình đã chạy đến cuối nhưng một số bước bị lỗi, thông báo của lần chạy đó (ví dụ: các bảng của Exment chưa đủ nên cần chạy `php artisan exment:update`) hoặc "Quá trình khôi phục đã chạy đến cuối, nhưng có bước bị lỗi. Hãy xem nhật ký (log) của lần chạy." sẽ hiển thị, và trang chi tiết của lần chạy đó sẽ mở ra. Hãy xử lý theo nội dung hiển thị.
- Các migration mà lần khôi phục đã chạy được ghi vào nhật ký của lần chạy đó (từ v7.3.3).

![Trang của lần khôi phục kết thúc có lỗi](img/backup/restore_ended_with_errors.png)


### Chọn từ danh sách bản sao lưu
Đây là cách chọn tệp cần khôi phục từ danh sách các bản sao lưu đã thực hiện trước đây để phục hồi dữ liệu.  

- Trong danh sách bản sao lưu, kiểm tra tên và ngày của tệp cần khôi phục, rồi nhấp [Khôi phục] ở dòng đó.  
![Màn hình sao lưu](../img/backup/restore1.png)  

- Màn hình xác nhận hiển thị. Hãy chắc chắn rằng dữ liệu hiện tại có thể được thay thế, rồi làm theo hướng dẫn trên màn hình.  
Từ v7.3.0 trở đi, "Nội dung sẽ bị thay thế" và "Sao lưu dữ liệu hiện tại (khuyến nghị)" sẽ hiển thị. Hãy kiểm tra nội dung, nhập `restore me` vào "Từ khóa" rồi gửi.
- Khi việc khôi phục bắt đầu, hãy chờ.  
**※ Khôi phục mất rất nhiều thời gian. Xin đừng thao tác gì và hãy chờ.**
![Màn hình sao lưu](../img/backup/restore2.png)  

- Khi thông báo hoàn tất hiển thị, môi trường đã trở về thời điểm sao lưu.  
Màn hình tự động chuyển đến trang đăng nhập.  
![Màn hình sao lưu](../img/backup/restore3.png)  

### Tải lên
Đây là cách tải bản sao lưu đang lưu ở máy mình (cục bộ) lên Exment để phục hồi dữ liệu.  
**※ Nếu dung lượng tệp tải lên quá lớn, có thể không hoàn tất bình thường.** Trường hợp đó, vui lòng xem [Trường hợp tệp quá lớn không thể tải lên](/vi/backup?id=trường-hợp-tệp-quá-lớn-không-thể-tải-lên) ở dưới.  

- Nhấp nút [Khôi phục] ở phía trên bên phải trang.  
![Màn hình sao lưu](../img/backup/restore4.png)  

- Hộp thoại tải tệp lên hiển thị, hãy chọn tệp sao lưu đã tải về máy. Kiểm tra tên và ngày của tệp rồi nhấp "Gửi".  
Từ v7.3.0 trở đi, trước khi nhấp "Gửi", hãy kiểm tra "Sao lưu dữ liệu hiện tại (khuyến nghị)" đang ở YES và nhập `restore me` vào "Từ khóa".  
![Màn hình sao lưu](../img/backup/restore5.png)  

- Sau khi nhấp nút "Gửi", hãy chờ.  
**※ Khôi phục mất rất nhiều thời gian. Xin đừng thao tác gì và hãy chờ.**

- Khi thông báo hoàn tất hiển thị, môi trường đã trở về thời điểm sao lưu.
![Màn hình sao lưu](../img/backup/restore6.png)  



### Trường hợp tệp quá lớn không thể tải lên
Khi khôi phục bằng "tải lên", nếu dung lượng tệp sao lưu quá lớn, việc khôi phục có thể thất bại.  
Khi đó, hãy khôi phục theo một trong hai cách sau.  


#### (1) Đổi giới hạn tải lên

- Hãy đổi kích thước giới hạn tải lên theo các bước ở [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini).

#### (2) Đặt tệp sao lưu trực tiếp lên máy chủ

- Đặt tệp sao lưu đã tải xuống vào đường dẫn sau của máy chủ.  

~~~
(thư mục gốc của dự án)/storage/app/backup/list
~~~

- Tải lại màn hình sao lưu.  

- Tệp sao lưu đã đặt được thêm vào danh sách bản sao lưu. Hãy khôi phục theo các bước ở "Chọn từ danh sách bản sao lưu" ở trên.


### Khôi phục bản sao lưu của phiên bản cũ (từ v7.3.3)
- Bản sao lưu tạo bằng phiên bản cũ (như v6.2) có thể khôi phục như vậy. Sau khi khôi phục, cơ sở dữ liệu được chuyển sang dạng của phiên bản này.
- Một số bản sao lưu của phiên bản cũ có phần định nghĩa bảng bị dừng giữa chừng (công cụ cơ sở dữ liệu dừng lại khi tạo bản sao lưu). Khi đó, bảng của các bảng tùy chỉnh được tạo lại từ thiết lập bảng có trong bản sao lưu rồi mới nạp dữ liệu; các cột chỉ mục cũng được tạo theo thiết lập của cột.
- Khi bản sao lưu đã được chuyển đổi, cuối cùng sẽ hiện "Bản sao lưu đã được chuyển đổi cho phù hợp với phiên bản này (n chỗ)". Những gì đã làm được ghi trong nhật ký của lần chạy.
- Bản sao lưu thật sự thiếu (ví dụ không có thiết lập bảng) vẫn dừng như trước, với thông báo "Chưa khôi phục gì: cơ sở dữ liệu không thay đổi."

### Khi không thành công, hãy gửi nhật ký của lần chạy
Khi sao lưu hoặc khôi phục không thành công, hãy gửi nhật ký của lần chạy đó khi liên hệ. Trong một tệp có những gì đã kiểm tra, đã chuyển đổi, và dừng ở đâu, vì sao. Nhật ký chỉ có tên bảng, tên cột và số lượng; không có giá trị của dữ liệu, mật khẩu hay nội dung .env.

- Trên màn hình (quản trị viên hệ thống): ở "Lịch sử chạy" của màn hình sao lưu, nhấn [Tải nhật ký] của lần chạy đó. Màn hình nhật ký chi tiết cũng có [Tải nhật ký].
- Trên máy chủ: nhật ký của từng lần chạy nằm ở `storage/app/backup-runs/` (`<số>.log`). Khi chạy bằng lệnh, cuối cùng dòng "Nhật ký: ..." cho biết vị trí.
- Để hiện nhật ký cả trên màn hình của lệnh, thêm `-v`.

```
php artisan exment:restore 20261202120000 -v
```

### Khi màn hình sao lưu hoặc lệnh hiển thị lỗi
Màn hình sao lưu hoặc lệnh có thể hiển thị thông báo như sau.

![Màn hình sao lưu](../img/backup/backup_error.png)  

Khi lỗi này xuất hiện, có thể máy chủ chưa được thiết lập những gì cần cho sao lưu / khôi phục.  
Vui lòng xem [Xử lý sự cố](/vi/troubleshooting) và đổi thiết lập máy chủ.


### Khi khởi tạo lại dữ liệu tùy chỉnh, v.v. sau khi khôi phục
Sau khi khôi phục, có thể làm mới (refresh) dữ liệu tùy chỉnh, v.v. của Exment đã lưu và tạo dữ liệu từ đầu.  
Chi tiết vui lòng xem [Làm mới dữ liệu tùy chỉnh](/vi/refresh_data).


### Khôi phục bản sao lưu của v6 lên v7
※ Dùng được từ v7.3.3.

Có thể khôi phục nguyên bản sao lưu lấy ở v6 lên máy chủ mới cài v7 (không cần khôi phục trên máy chủ v6 rồi nâng cấp lên v7).

1. Trên máy chủ v6, nâng Exment lên v6.2.20 trở lên rồi sao lưu (tất cả đối tượng).
2. Cài Exment v7.3.3 trở lên trên máy chủ mới và hoàn tất thiết lập ban đầu.
3. Tải tệp zip sao lưu lên màn hình sao lưu rồi khôi phục, hoặc đặt tệp zip vào `storage/app/backup/list` rồi chạy `php artisan exment:restore <tên tệp không có .zip>`.
4. Sau khi khôi phục sẽ tự động đăng xuất. Hãy đăng nhập bằng người dùng và mật khẩu của v6.

- **APP_KEY**: APP_KEY trong bản sao lưu được ghi vào .env của máy chủ mới khi khôi phục. Các giá trị mã hóa ở v6 vẫn đọc được. Không cần sao chép.
- **Cảnh báo "không khôi phục tệp cấu hình"**: v6 và v7 dùng phiên bản Laravel khác nhau nên tệp config không được khôi phục. Nếu đã sửa config, hãy sửa lại tương tự trên máy chủ mới.
- **Plugin**: tệp và dữ liệu được khôi phục. Ở v7, thư viện màn hình quản trị và namespace đã thay đổi: xem [Quy trình cập nhật v7.0.0](/update/v7_0_0) và kiểm tra plugin có chạy không.
- **v7.2.x trở về trước**: trên máy chủ tạo từ khung Laravel 12 (như tệp zip của exment.net), việc cập nhật cơ sở dữ liệu sau khi khôi phục có thể dừng vì bảng users đã tồn tại. Với v7.2.x trở về trước, hãy khôi phục trên máy chủ v6 trước rồi nâng cấp lên v7.

### Khi dùng SQL Server
Khi dùng SQLServer, hiện tại Exment chưa hỗ trợ sao lưu / khôi phục từ màn hình. Bạn cần làm thủ công.  
Chi tiết vui lòng xem [Sao lưu / Khôi phục (SQL Server)](/vi/backup_sqlserver).

<a id="restore-emoji-62"></a>

### Trước khi khôi phục trên 6.2 (emoji và chữ Hán như “𠮷”)
Ở phiên bản đến 6.2.23, nếu dữ liệu của bảng tùy chỉnh có emoji hoặc chữ Hán như “𠮷”, việc khôi phục có thể không đúng. Trên MySQL 8, việc khôi phục dừng với lỗi 1300 và các bảng tùy chỉnh bị trống. Trên MariaDB, các ký tự này có thể thành “????” mà không báo lỗi. Dữ liệu của bảng tùy chỉnh trong bản sao lưu vẫn đúng. Lỗi này không xảy ra từ 7.0 trở lên.

Lỗi này đã được sửa ở 6.2.24. Với 6.2.24, không cần dòng lệnh dưới đây.

Khi khôi phục trên phiên bản đến 6.2.23, trước khi khôi phục hãy chạy một lần dòng lệnh sau trong thư mục Exment.

Linux, Mac

~~~
sed -i.bak "s/CHARACTER SET 'UTF8'/CHARACTER SET 'utf8mb4'/" vendor/exceedone/exment/src/Database/MySqlConnection.php
~~~

Windows (chạy trong **Command Prompt**; không dùng được trong PowerShell)

~~~
php -r "$f='vendor/exceedone/exment/src/Database/MySqlConnection.php';$q=chr(39);file_put_contents($f,str_replace('CHARACTER SET '.$q.'UTF8'.$q,'CHARACTER SET '.$q.'utf8mb4'.$q,file_get_contents($f)));"
~~~

- Khi việc khôi phục dừng với lỗi 1300 và các bảng tùy chỉnh bị trống, bản sao lưu (zip) vẫn còn. Hãy chạy dòng lệnh trên rồi khôi phục lại cùng tệp zip đó: dữ liệu của các bảng tùy chỉnh sẽ trở lại (đã kiểm tra với 6.2 trên MySQL 8.4).
- Dữ liệu đã thành “????” không trở lại được. Nếu còn bản sao lưu gốc (zip), hãy chạy dòng lệnh trên rồi khôi phục lại. Dữ liệu hiện tại sẽ được thay bằng dữ liệu lúc sao lưu.
- Ở các bảng khác (thiết lập, v.v.), các ký tự này có thể đã mất khi tạo bản sao lưu.



<h3 id="restore_command"><a href="#/vi/backup?id=restore_command" data-id="restore_command" class="anchor"><span>(Dành cho người dùng nâng cao) Khôi phục bằng lệnh</span></a></h3>

Cũng có thể khôi phục bằng lệnh.

- Đặt tệp sao lưu đã tải xuống vào đường dẫn sau của máy chủ.  

~~~
(thư mục gốc của dự án)/storage/app/backup/list
~~~

- Tại thư mục gốc của dự án, hãy chạy lệnh sau.

~~~
php artisan exment:restore (tên tệp zip)
~~~

- Khi bỏ qua tên tệp zip, danh sách bản sao lưu sẽ hiển thị, hãy chọn tệp cần khôi phục.
- Trước khi chạy, thông báo xác nhận sẽ hiển thị. Khi muốn chạy mà không hiển thị thông báo xác nhận, hãy chỉ định "--yes".

~~~
# Ví dụ: khi khôi phục mà không hiển thị thông báo xác nhận
php artisan exment:restore (tên tệp zip) --yes
~~~

Từ v7.3.3, sau khi khôi phục, lệnh cũng in ra các lưu ý giống trên màn hình: đã bỏ qua tệp cấu hình của bản sao lưu, và định nghĩa bảng của bản sao lưu bị cắt ngắn (các bảng đó được giữ lại).

<h3 id="change_backup_target"><a href="#/vi/backup?id=change_backup_target" data-id="change_backup_target" class="anchor"><span>(Dành cho người dùng nâng cao) Thay đổi nơi lưu bản sao lưu</span></a></h3>

Thông thường, tệp sao lưu được đặt bên trong máy chủ Web.  
Cũng có thể đặt tệp sao lưu ở nơi khác. Nếu đặt ở nơi khác, dù máy chủ Web hỏng không khởi động được, vẫn có thể tải tệp sao lưu từ nơi đó xuống và phục hồi Exment.

※ Các bước thiết lập đã được chuyển sang [Thay đổi nơi lưu tệp](/vi/additional_file_saveplace).


### Những điều cần lưu ý
- Tùy máy chủ mà có thể không đổi được nơi lưu bản sao lưu.  
Đặc biệt với máy chủ thuê, **do thiết lập của công ty cung cấp, FTP, v.v. có thể bị hạn chế**. Mong bạn thông cảm.

### Khi hiển thị "Không đọc được view …" trước khi sao lưu
※Thông báo từ v7.3.3.

![Cảnh báo về view (nhật ký thực thi)](img/backup/view_unreadable.png)

Trên MySQL và MariaDB, view của cơ sở dữ liệu lưu người dùng đã tạo ra nó (DEFINER). Ở site đã chuyển sang máy chủ khác hoặc người dùng cơ sở dữ liệu khác, người dùng đó có thể không tồn tại và view không đọc được. Từ v7.3.3, các view được kiểm tra trước khi sao lưu, và view không đọc được sẽ hiển thị cảnh báo. Việc sao lưu vẫn tiếp tục mà không gồm view (từ v7.2.10, bản sao lưu không gồm view).

- **View của Exment** (`view_workflow_start`, `view_workflow_value_unions`): màn hình quy trình có thể không mở được. Chạy lệnh sau trên máy chủ để tạo lại view bằng người dùng cơ sở dữ liệu hiện tại.

~~~
php artisan exment:update
~~~

- **View khác**: nếu không cần, hãy xóa khỏi cơ sở dữ liệu.

Từ v7.3.3, view của Exment được tạo với `SQL SECURITY INVOKER` (chạy bằng quyền của người đọc), nên đọc được kể cả khi người dùng đã tạo ra nó không tồn tại. Các view hiện có được tạo lại khi chạy `php artisan exment:update` hoặc khi khôi phục.

### Khi hiển thị "Thiếu bảng nhật ký thực thi"
Nếu màn hình sao lưu hiển thị "Thiếu bảng nhật ký thực thi" (bảng backup_runs), cơ sở dữ liệu chưa ở dạng của phiên bản hiện tại. Hãy chạy `php artisan exment:update` trên máy chủ (từ v7.3.3, màn hình cũng hiển thị lệnh này).  
Sau khi chạy `php artisan exment:update` cho bản sao lưu của v6 đã khôi phục, các lần chạy trước đó vẫn hiển thị trong "Lịch sử chạy", và trang chi tiết vẫn mở được (từ v7.3.3).

![Khi thiếu bảng nhật ký thực thi](img/backup/no_runs_table.png)
