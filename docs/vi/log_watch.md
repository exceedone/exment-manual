# Giám sát nhật ký (cảnh báo, phát hiện giả mạo, đọc và ghi dữ liệu)
Ba tính năng không chỉ "lưu" nhật ký mà còn "giám sát" nhật ký.

- **Cảnh báo nhật ký**: tìm hoạt động đáng chú ý trong nhật ký và báo cho quản trị viên hệ thống.
- **Phát hiện giả mạo nhật ký**: phát hiện việc sửa hoặc xóa nhật ký bằng chuỗi hàm băm có khóa.
- **Danh sách đọc và ghi dữ liệu**: "ai đã làm gì với dữ liệu nào của bảng nào", mỗi dòng là một câu.

Trang này dành cho quản trị viên hệ thống và người quản lý máy chủ.

※ Tính năng này dùng được từ Exment v7.3.3 trở lên.  
※ "Cảnh báo nhật ký" và "Phát hiện giả mạo nhật ký" ban đầu tắt. Quản trị viên hệ thống bật chúng trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)". Cả hai chỉ dành cho quản trị viên hệ thống (không chọn "Người được sử dụng").  
※ Danh sách đọc và ghi dữ liệu không cần bật trong Quản lý tính năng.

Cách xem bản thân nhật ký, xem [Log](/vi/logs).

## Cảnh báo nhật ký
Mỗi giờ, hệ thống đọc nhật ký của 1 giờ trước. Khi tìm thấy một trong các điều sau, quản trị viên hệ thống được báo qua chuông (thông báo ở đầu màn hình) và email.

| Cảnh báo | Điều kiện (giá trị ban đầu) | Nhật ký được đọc |
|---|---|---|
| Xuất nhiều | Một người xuất từ 10 lần trở lên trong 1 giờ | Đọc và ghi dữ liệu |
| Đọc nhiều | Một người mở dữ liệu từ 500 lần trở lên trong 1 giờ | Đọc và ghi dữ liệu |
| Ban đêm | Có người đăng nhập hoặc xuất vào ban đêm (22 giờ đến 6 giờ) | Nhật ký đăng nhập, đọc và ghi dữ liệu |
| Thay đổi quyền hệ thống | Quyền "Hệ thống" của một nhóm vai trò bị thay đổi, hoặc thành viên của nhóm vai trò có quyền "Hệ thống" bị thay đổi | Lịch sử nhóm vai trò |
| Đăng nhập thất bại (mỗi người) | Một người đăng nhập thất bại từ 5 lần trở lên trong 1 giờ | Nhật ký đăng nhập |
| Đăng nhập thất bại (mỗi địa chỉ IP) | Đăng nhập từ một địa chỉ IP thất bại từ 20 lần trở lên trong 1 giờ | Nhật ký đăng nhập |
| Bị khóa | Đăng nhập bị khóa (dù chỉ 1 lần) | Nhật ký đăng nhập |

- Cảnh báo ban đêm không có số lần tối thiểu. Chỉ cần 1 lần đăng nhập hoặc xuất vào ban đêm là có 1 cảnh báo cho người đó.
- Một giờ có phải ban đêm hay không được quyết định theo thời điểm bắt đầu của giờ đó. Khi ban đêm là "22 đến 6", tức là từ khung 22 giờ đến khung 5 giờ.
- "Đọc nhiều" và "Xuất nhiều" đếm nhật ký đọc và ghi dữ liệu. "Đọc", "Danh sách" và "Xuất" chỉ được lưu khi "Nhật ký thao tác lưu gì" của Quản lý log là "Mọi yêu cầu (như trước)". Với "Chỉ các yêu cầu thay đổi dữ liệu", hai cảnh báo này không xuất hiện.
- Khi cùng một người mở lại cùng một dữ liệu trong thời gian ngắn (10 phút), nhật ký chỉ có 1 lần.
- Cảnh báo chỉ cho biết tên và mã người dùng, số lần, địa chỉ IP. Không có giá trị của dữ liệu. Địa chỉ IP được hiển thị theo thiết lập "Địa chỉ IP trong log" của Quản lý log (rút gọn hoặc băm nếu đã thiết lập như vậy).

### Bắt đầu sử dụng
1. Trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)", bật "Cảnh báo nhật ký", bật "Hiển thị" ở "Menu" và nhấn [Lưu].
2. Mở "Cài đặt: Hệ thống" > "Cảnh báo nhật ký" (xem "Mở màn hình" bên dưới).
3. Kiểm tra "Điều kiện cảnh báo", thay đổi nếu cần rồi nhấn [Lưu].
4. Để nhận email, hãy nhập địa chỉ email cho các quản trị viên hệ thống và hoàn tất [thiết lập gửi email](/vi/mailsend_setting).

### Mở màn hình
Chỉ quản trị viên hệ thống mở được màn hình cảnh báo. URL là `/log_alerts`.

> ※ URL này dành cho thiết lập chuẩn không có "/admin". Khi `ADMIN_ROUTE_PREFIX` trong `.env` có giá trị (các trang cài từ phiên bản cũ là "admin"), hãy thêm giá trị đó, ví dụ `/admin/log_alerts`. Xem [Thay đổi hoặc bỏ "admin" trong URL](/vi/additional_prefix).

- Mở từ "Cài đặt: Hệ thống" > "Cảnh báo nhật ký" trên menu. Ở các trang dùng từ phiên bản cũ, mục này nằm dưới "Cài đặt quản trị".
- Dòng menu hiện khi bật "Hiển thị" ở "Menu" của "Cảnh báo nhật ký" trong Quản lý tính năng và lưu.
- Cũng mở được bằng liên kết trong email cảnh báo.
- Khi "Cảnh báo nhật ký" đang tắt, không mở được.

Màn hình có hai phần: "Điều kiện cảnh báo" và "Lịch sử cảnh báo".

![Cảnh báo nhật ký (màn hình tiếng Nhật)](../ja/img/log_watch/l01_alerts_page.png)

### Điều kiện cảnh báo
| Mục | Ban đầu | Giá trị |
|---|---|---|
| Số lần xuất trong 1 giờ (mỗi người) | 10 | 0 đến 100000 |
| Số lần mở dữ liệu trong 1 giờ (mỗi người) | 500 | 0 đến 1000000 |
| Số lần đăng nhập thất bại trong 1 giờ (mỗi người) | 5 | 0 đến 10000 |
| Số lần đăng nhập thất bại trong 1 giờ (mỗi địa chỉ IP) | 20 | 0 đến 100000 |
| Ban đêm (giờ) | 22 đến 6 | 0 đến 23 (bắt đầu và kết thúc) |
| Coi thứ Bảy và Chủ nhật cũng là ban đêm | Tắt | Bật, tắt |
| Thời gian gộp cùng một cảnh báo (giờ) | 6 | 1 đến 168 |

- Điều kiện đặt là **0** sẽ không được dùng (cảnh báo đó không xuất hiện).
- Khi giờ bắt đầu và kết thúc của ban đêm giống nhau, không có cảnh báo ban đêm.
- Khi bật "Coi thứ Bảy và Chủ nhật cũng là ban đêm", cả ngày thứ Bảy và Chủ nhật được coi là ban đêm.
- "Thay đổi quyền hệ thống" và "Bị khóa" không có điều kiện để thay đổi. Luôn được kiểm tra.

![Điều kiện cảnh báo (màn hình tiếng Nhật)](../ja/img/log_watch/l02_conditions.png)

### Gộp cùng một cảnh báo
Cùng loại cảnh báo của cùng một người (hoặc cùng địa chỉ IP) chỉ được báo 1 lần trong "Thời gian gộp cùng một cảnh báo".

- Cảnh báo đã gộp vẫn có trong "Lịch sử cảnh báo", kèm "(đã gộp, không thông báo)".
- Trong thời gian đó, cảnh báo vẫn được báo khi số lần gấp 5 lần trở lên so với lần đã báo trước.
- "Thay đổi quyền hệ thống" và "Bị khóa" không bao giờ bị gộp. Luôn được báo mỗi lần.

### Cách báo
- **Chuông**: mỗi quản trị viên hệ thống nhận 1 thông báo cho mỗi cảnh báo. Tiêu đề là "Cảnh báo nhật ký". Khi một lần chạy có hơn 10 cảnh báo, phần còn lại được gộp thành 1 thông báo "và N mục khác (xem trên trang cảnh báo)".
- **Email**: mỗi lần chạy, mỗi quản trị viên hệ thống nhận 1 email. Một email có tối đa 10 cảnh báo; nếu nhiều hơn, sẽ ghi "và N mục khác (xem trên trang cảnh báo)". Email có liên kết đến màn hình cảnh báo.
- Người nhận là các quản trị viên hệ thống trong "Cài đặt hệ thống". Người không có địa chỉ email sẽ không nhận email.

Ví dụ một cảnh báo:

~~~
2027-01-21 23:00〜00:00 (ban đêm): Taro Yamada (t001) đã đăng nhập hoặc xuất (2 lần)
2027-01-22 10:00〜11:00: đăng nhập từ địa chỉ IP 192.0.2.10 thất bại 25 lần
~~~

### Mẫu email
Khi email cảnh báo đầu tiên được gửi, [mẫu thông báo](/vi/mail) "Cảnh báo nhật ký" (khóa `log_alerts`) được tạo. Có thể đổi tiêu đề và nội dung trên màn hình mẫu thông báo. Nội dung có thể dùng các biến sau.

| Biến | Nội dung |
|---|---|
| `${alerts}` | Danh sách cảnh báo (mỗi dòng 1 cảnh báo, tối đa 10) |
| `${page_url}` | URL của màn hình cảnh báo |

### Lịch sử cảnh báo
Phần dưới của màn hình hiện 300 cảnh báo mới nhất, mới nhất trước. Các cột là "Thời gian" và "Nội dung".

![Bản ghi cảnh báo (màn hình tiếng Nhật)](../ja/img/log_watch/l03_records.png)

Lịch sử cảnh báo được xóa theo thời hạn lưu nhật ký của "Quản lý log", cũ nhất trước. Loại là "Cảnh báo nhật ký". Ban đầu được lưu 365 ngày. Đổi số ngày bằng "Cảnh báo nhật ký: số ngày lưu" trong thiết lập của Quản lý log.

!["Cảnh báo nhật ký: số ngày lưu" trong quản lý nhật ký (màn hình tiếng Nhật)](../ja/img/log_watch/l10_alert_retention.png)

### Tác vụ theo lịch
| Tác vụ | Lệnh | Thời điểm |
|---|---|---|
| Nhật ký: cảnh báo (mỗi giờ) | `php artisan exment:log-alerts` | Mỗi giờ vào phút 5 |

- Cron của máy chủ (`php artisan schedule:run`) chạy tác vụ này. Tác vụ cũng hiện trên màn hình [Tác vụ theo lịch](/vi/scheduled_jobs).
- Khi "Cảnh báo nhật ký" đang tắt, tác vụ không làm gì.
- Những giờ tác vụ không chạy sẽ được đọc sau, nhưng chỉ tối đa 24 giờ gần nhất. Vì vậy, sau khi tắt lâu rồi bật lại, lần chạy đầu có thể gửi cảnh báo của 24 giờ cùng lúc.

## Phát hiện giả mạo nhật ký
Các dòng của bốn nhật ký sau được nối với nhau bằng hàm băm có khóa (HMAC-SHA256). Khi một dòng bị sửa hoặc bị xóa sau đó, chuỗi không còn khớp nên sẽ bị phát hiện.

- Nhật ký thao tác
- Nhật ký đăng nhập
- Lịch sử nhóm vai trò
- Đọc và ghi dữ liệu

Khóa và nơi gửi bản sao nhật ký được đặt trong cấu hình máy chủ (`.env`). Không màn hình nào đặt được, và không màn hình nào hiển thị chúng.

### Cách hoạt động
1. **Niêm phong**: mỗi 5 phút, các dòng chưa được nối sẽ được nối, theo từng nhật ký. Một dòng được lấy sau khi ghi 1 phút. Với mỗi dòng, hàm băm của nội dung và hàm băm của chuỗi đến dòng đó được lưu lại.
2. **Gửi bản sao**: mỗi dòng đã niêm phong cũng được gửi đến nơi máy chủ chỉ định (syslog, tệp).
3. **Kiểm tra**: mỗi đêm lúc 5:10, chuỗi được kiểm tra. Nút [Kiểm tra ngay] trên màn hình cũng kiểm tra.
4. **Báo**: khi phát hiện việc sửa hoặc xóa, quản trị viên hệ thống được báo qua chuông.

- Dòng đến muộn, như dòng ghi sau phản hồi hoặc do giao dịch kết thúc muộn, vẫn được niêm phong ở lần chạy sau nếu đến trong vòng 2 giờ.
- Mỗi lần chạy niêm phong tối đa 5.000 dòng cho mỗi nhật ký.

### Bắt đầu sử dụng
1. Tạo khóa. Chạy lệnh sau trên máy chủ. Lệnh in ra 1 dòng bắt đầu bằng `k1:`.

    ~~~
    php -r "echo 'k1:'.base64_encode(random_bytes(32));"
    ~~~

2. Ghi khóa vào `.env` ([Danh sách giá trị thiết lập](/vi/config)).

    ~~~
    EXMENT_LOG_INTEGRITY_KEYS="k1:(phần sau k1: mà bước 1 in ra)"
    ~~~

3. Ghi nơi gửi bản sao nhật ký vào `.env` (xem "Gửi bản sao nhật ký" bên dưới). Nên làm.
4. Chạy `php artisan config:cache` trong thư mục của Exment. Trước khi chạy, thay đổi sẽ không có hiệu lực. Xem chi tiết ở [Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi).
5. Trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)", bật "Phát hiện giả mạo nhật ký", bật "Hiển thị" ở "Menu" và nhấn [Lưu].
6. Mở "Cài đặt: Hệ thống" > "Phát hiện giả mạo nhật ký" và kiểm tra "Khóa" hiện "Có (1)".

<span class="red">※ Khóa là bí mật. Đừng cho ai xem, và đừng dán vào chat hay email.</span>

### Khóa (EXMENT_LOG_INTEGRITY_KEYS)
| Mục | Nội dung |
|---|---|
| Cách viết | `ID:khóa dạng base64`. Nhiều khóa thì phân cách bằng dấu phẩy |
| ID | Chữ, số, `_` và `-`, tối đa 32 ký tự |
| Độ dài khóa | Từ 32 byte trở lên sau khi giải mã base64 |
| Ban đầu | Trống (không có khóa) |

- Khóa **không phải APP_KEY**. Hãy tạo riêng.
- Khóa không nằm trong cơ sở dữ liệu hay bản sao lưu. Khóa không bao giờ hiện trên màn hình, không được ghi vào nhật ký, không được gửi kèm bản sao.
- Khóa viết sai dạng hoặc quá ngắn được coi như không có. Khi không có khóa nào, nhật ký không được nối, và màn hình hiện "Chưa có khóa."
- Nếu mất khóa, các dòng đã nối bằng khóa đó không kiểm tra được. Hãy giữ một bản sao của khóa ở nơi an toàn bên ngoài máy chủ.

#### Thay khóa
1. Tạo khóa mới và ghi nó **ở đầu**. Giữ khóa cũ ở phía sau.

    ~~~
    EXMENT_LOG_INTEGRITY_KEYS="k2:(khóa mới),k1:(khóa cũ)"
    ~~~

    Ghi xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).

2. Các dòng nối từ nay dùng khóa đầu tiên (k2). Các dòng đã nối trước đó được kiểm tra bằng khóa cũ (k1).

- Khóa nào đã nối dòng nào được ghi nhớ theo ID.
- Khi xóa khóa cũ, các dòng đã nối bằng khóa đó không kiểm tra được và được đếm vào "Cần khóa cũ". Chúng được đếm riêng với việc sửa, nhưng kết quả sẽ không là "Không có vấn đề". Hãy giữ khóa cũ cho đến khi các dòng đó bị xóa theo thời hạn lưu.

### Gửi bản sao nhật ký (EXMENT_LOG_FORWARD_*)
Mỗi dòng đã niêm phong cũng được gửi ra ngoài trang, đến nơi trang không sửa được. Dù cả nhật ký lẫn chuỗi bị sửa, bản sao vẫn cho thấy điều đó.

| Thiết lập | Nội dung | Ban đầu |
|---|---|---|
| `EXMENT_LOG_FORWARD_DRIVER` | `none` (không gửi), `syslog` hoặc `file` | `none` |
| `EXMENT_LOG_FORWARD_HOST` | Máy chủ syslog. Trống: syslog của máy chủ này | Trống |
| `EXMENT_LOG_FORWARD_PORT` | Cổng của máy chủ syslog | `514` |
| `EXMENT_LOG_FORWARD_PATH` | Đường dẫn tệp, khi dùng `file` | Trống |

Ví dụ (syslog của máy chủ này):

~~~
EXMENT_LOG_FORWARD_DRIVER=syslog
~~~

Ví dụ (máy chủ syslog):

~~~
EXMENT_LOG_FORWARD_DRIVER=syslog
EXMENT_LOG_FORWARD_HOST=syslog.example.com
EXMENT_LOG_FORWARD_PORT=514
~~~

Ví dụ (tệp):

~~~
EXMENT_LOG_FORWARD_DRIVER=file
EXMENT_LOG_FORWARD_PATH=/mnt/log-copy/exment-log.log
~~~

- Nơi gửi chỉ đặt được trên máy chủ. Nếu một màn hình đặt được, đó sẽ là cách gửi nhật ký đi bất cứ đâu.
- Màn hình chỉ hiện loại (Không gửi, syslog, Tệp), không hiện máy chủ hay đường dẫn.
- Mỗi dòng nhật ký là một dòng: bảng nhật ký, ID dòng, nội dung dòng và hàm băm của chuỗi. Nội dung là nhật ký như được lưu (giá trị đã bị ẩn bởi Quản lý log vẫn bị ẩn).
- Tệp của `file` được tạo sao cho chỉ chủ sở hữu đọc và ghi được (0600). Nên chọn nơi trang khó sửa, như một ổ đĩa khác hoặc nơi được mount.
- Gửi đến máy chủ syslog qua UDP: không mã hóa, dòng dài có thể bị cắt. Khi đi qua mạng bên ngoài, hãy gửi đến syslog của máy chủ này (để trống `EXMENT_LOG_FORWARD_HOST`) rồi gửi tiếp từ đó qua TLS.
- Giá trị khác `none`, `syslog`, `file` nghĩa là không gửi. `file` với đường dẫn trống cũng không gửi.
- Bản sao gửi thất bại không làm dừng việc niêm phong.

### Mở màn hình
Chỉ quản trị viên hệ thống mở được màn hình phát hiện giả mạo. URL là `/log_integrity` (khi `ADMIN_ROUTE_PREFIX` có giá trị, hãy thêm vào, ví dụ `/admin/log_integrity`).

- Mở từ "Cài đặt: Hệ thống" > "Phát hiện giả mạo nhật ký" trên menu. Ở các trang dùng từ phiên bản cũ, mục này nằm dưới "Cài đặt quản trị".
- Dòng menu hiện khi bật "Hiển thị" ở "Menu" của "Phát hiện giả mạo nhật ký" trong Quản lý tính năng và lưu.
- Khi "Phát hiện giả mạo nhật ký" đang tắt, không mở được.

Màn hình có ba phần: "Trạng thái", "Kết quả lần kiểm tra cuối" và "Điểm cắt".

![Phát hiện giả mạo nhật ký (màn hình tiếng Nhật)](../ja/img/log_watch/l04_integrity_page.png)

#### Trạng thái
| Mục | Hiển thị |
|---|---|
| Khóa | "Có (N)" hoặc "Không có". Bản thân khóa không bao giờ hiện |
| Nơi gửi bản sao nhật ký | "Không gửi", "syslog" hoặc "Tệp" |
| Lần kiểm tra cuối | Ngày giờ kiểm tra cuối, hoặc "Chưa kiểm tra" |

- Khi không gửi bản sao ("Không gửi"), có cảnh báo "Bản sao nhật ký không được gửi ra ngoài. ...".
- Với syslog, có ghi chú về UDP.
- Khi có khóa, nút [Kiểm tra ngay] được hiện. Nút này niêm phong các dòng chưa nối rồi kiểm tra.

![Trạng thái (màn hình tiếng Nhật)](../ja/img/log_watch/l05_status.png)

#### Kết quả lần kiểm tra cuối
Bên cạnh tiêu đề sẽ hiện một trong các mục sau.

| Hiển thị | Ý nghĩa |
|---|---|
| Không có vấn đề | Đã đọc hết và không tìm thấy gì |
| Đang dở (còn N; lần chạy sau sẽ tiếp tục) | Chưa đọc hết. Đến giờ chưa tìm thấy gì |
| Có dòng bị sửa hoặc bị xóa | Tìm thấy một mục trong bảng bên dưới |

- Mỗi lần chạy đọc tối đa 200.000 mục và dòng cho mỗi nhật ký. Lần chạy sau (đêm sau, hoặc [Kiểm tra ngay]) đọc tiếp từ đó.
- "Không có vấn đề" chỉ hiện khi đã đọc hết và không tìm thấy gì.

Bảng có các cột sau, mỗi nhật ký một dòng.

| Cột | Ý nghĩa |
|---|---|
| Nhật ký | Nhật ký thao tác, Nhật ký đăng nhập, Lịch sử nhóm vai trò, Đọc và ghi dữ liệu |
| Số dòng đã kiểm tra | Số đã kiểm tra |
| Bị sửa | Nội dung dòng không còn khớp với hàm băm đã lưu |
| Bị xóa | Chuỗi có dòng đó nhưng dòng không còn |
| Chuỗi bị sửa | Bản thân chuỗi không nối tiếp từ mục trước |
| Cần khóa cũ | Dòng được nối bằng khóa không còn được đặt |
| Dòng cũ chưa nối | Dòng ghi từ hơn 2 giờ trước, nằm trước điểm cuối của chuỗi mà chưa được nối: được thêm vào sau, hoặc ghi rất muộn. Dòng sau điểm cuối của chuỗi là "chưa niêm phong" và không được đếm |
| Dòng cuối bị xóa | Các dòng cuối bị xóa cùng với chuỗi |
| Còn lại | Số chưa đọc |
| ID các dòng tìm thấy (20 đầu tiên) | ID của các dòng tìm thấy |

- Trong lúc các dòng có sẵn đang được nối sau khi bắt đầu, các dòng chưa niêm phong không được đếm, nên việc kiểm tra không báo động.
- Chỉ số lượng và ID được lưu và hiển thị, không bao giờ có nội dung dòng.
- Khi tìm thấy vấn đề, quản trị viên hệ thống nhận chuông ("Đã phát hiện nhật ký bị sửa hoặc bị xóa"). Khi vấn đề vẫn còn, mỗi lần kiểm tra lại báo.

![Kết quả kiểm tra lần cuối (màn hình tiếng Nhật)](../ja/img/log_watch/l06_last_check.png)

#### Điểm cắt
Khi các dòng cũ bị xóa theo thời hạn lưu của Quản lý log, một "điểm cắt" được để lại ở đó. Việc kiểm tra tiếp tục từ điểm cắt, nên việc xóa theo thời hạn lưu không bị coi là xóa.

- Màn hình hiện tối đa 50 điểm cắt mới nhất, mới nhất trước. Các cột là "Thời điểm", "Nhật ký" và "Đã xóa đến ID này".
- Một điểm cắt không rõ nguồn gốc có thể là dấu hiệu ai đó đã xóa dòng cũ. Hãy so sánh với bản sao đã gửi ra ngoài máy chủ.
- Điểm cắt được để lại khi xóa theo thời hạn lưu của Quản lý log, hoặc khi tự động xóa nhật ký thao tác (kể cả `php artisan exment:log-clear`).
- Bản thân điểm cắt không bao giờ bị xóa.

![Điểm cắt (màn hình tiếng Nhật)](../ja/img/log_watch/l07_checkpoints.png)

### Phát hiện được gì, không phát hiện được gì
**Phát hiện được**

- Dòng bị sửa
- Dòng bị xóa
- Chuỗi bị sửa
- Các dòng cuối bị xóa (kể cả khi xóa cùng chuỗi: điểm cuối của chuỗi cũng được lưu trong cơ sở dữ liệu của dữ liệu)
- Dòng cũ được thêm vào sau (dòng có thời gian hơn 2 giờ trước)

**Không phát hiện được (giới hạn)**

- Một dòng được người có quyền ghi vào cơ sở dữ liệu nhật ký thêm vào **với thời gian hiện tại** trông như dòng thật. Nó được nối như các dòng khác. Chỉ bản sao gửi ra ngoài mới cho thấy.
- Người có thể sửa cơ sở dữ liệu nhật ký, cơ sở dữ liệu dữ liệu và máy chủ có thể xóa các dòng mới nhất cùng chuỗi và điểm cuối đã lưu. Nếu không gửi bản sao ra ngoài, việc này không bị phát hiện (màn hình cũng ghi như vậy).
- Người có cả cơ sở dữ liệu lẫn khóa của máy chủ có thể tạo lại chuỗi. Khi đó cũng chỉ có thể so sánh với bản sao.
- Dòng cũ bị xóa cùng với một điểm cắt giả trông như xóa theo thời hạn lưu. Hãy kiểm tra danh sách điểm cắt và bản sao.
- Tính năng này **phát hiện** việc sửa nhật ký. Nó không **ngăn** việc sửa.

### Tác vụ theo lịch
| Tác vụ | Lệnh | Thời điểm |
|---|---|---|
| Niêm phong nhật ký (nối các dòng mới) | `php artisan exment:log-seal` | Mỗi 5 phút |
| Kiểm tra giả mạo nhật ký | `php artisan exment:log-verify` | Mỗi ngày lúc 5:10 |

- 5:10 là sau khi Quản lý log xóa nhật ký cũ (mỗi ngày lúc 3:40).
- Khi "Phát hiện giả mạo nhật ký" đang tắt, hoặc khi chưa có khóa, các tác vụ không làm gì.
- `exment:log-verify` in kết quả của từng nhật ký. Khi tìm thấy sửa, xóa hoặc tương tự, lệnh kết thúc với mã thoát 1.

## Danh sách đọc và ghi dữ liệu
Nhật ký đọc và ghi dữ liệu được liệt kê, mới nhất trước, mỗi dòng là một câu.

Ví dụ:

~~~
Taro Yamada (t001) — Đã thay đổi — Sample Inc. (#12) của "Khách hàng"
~~~

### Mở màn hình
1. Mở "Cài đặt: Hệ thống" > "Quản lý log" (URL là `/log_management`).
2. Ở dòng "Đọc và ghi dữ liệu", nhấn "Xem danh sách" (URL là `/log_management/data_access`).

- Quản trị viên hệ thống và người thuộc nhóm vai trò có quyền "Kiểm toán" mở được.
- Không cần bật trong Quản lý tính năng.

!["Đọc và ghi dữ liệu" trong quản lý nhật ký (màn hình tiếng Nhật)](../ja/img/log_watch/l08_log_management_row.png)
![Danh sách đọc và ghi (màn hình tiếng Nhật)](../ja/img/log_watch/l09_data_access.png)

### Danh sách hiển thị gì
| Cột | Nội dung |
|---|---|
| Ngày giờ | Thời điểm đọc hoặc ghi |
| Việc đã làm | Câu "ai đã làm gì với dữ liệu nào của bảng nào". Địa chỉ IP ở bên dưới |
| Cách | Trang, API, MCP hoặc Hệ thống |
| (Liên kết) | "Mở dữ liệu", "Lịch sử của dữ liệu này" |

- Các loại: Đọc, Danh sách, Xuất, Đã tạo, Đã thay đổi, Đã xóa, Đã khôi phục, Đã xóa vĩnh viễn, Hiện giá trị đã mã hóa.
- Với "Hiện giá trị đã mã hóa", cột cũng được hiển thị.
- Tên dữ liệu là tên **hiện tại**. Dữ liệu trong thùng rác vẫn giữ tên. Dữ liệu đã xóa vĩnh viễn chỉ hiện ID (như #12).
- Việc đọc hoặc ghi không có người dùng, như tác vụ của hệ thống, hiện "Hệ thống".
- Địa chỉ IP được hiển thị theo thiết lập "Địa chỉ IP trong log" của Quản lý log.
- "Lịch sử của dữ liệu này" mở màn hình ai đã đọc và ai đã thay đổi dữ liệu đó.
- Mỗi trang 100 dòng. Di chuyển bằng "Trước" và "Sau".
- "Đọc", "Danh sách" và "Xuất" chỉ được lưu khi "Nhật ký thao tác lưu gì" của Quản lý log là "Mọi yêu cầu (như trước)".

### Lọc
| Mục | Nội dung |
|---|---|
| Từ, đến | `YYYY-MM-DD` hoặc `YYYY-MM-DD HH:MM`. Chỉ nhập ngày ở "đến" nghĩa là đến hết ngày đó |
| Người dùng (mã, tên) | Một phần của mã hoặc tên người dùng |
| Bảng | Tất cả bảng, hoặc một bảng |
| ID dữ liệu | Một số |
| Loại | Tất cả loại, hoặc một loại |
| Cách | Tất cả cách, hoặc Trang, API, MCP, Hệ thống |

### CSV
"CSV (kết quả tìm)" tải kết quả đã lọc về dưới dạng CSV.

- Tối đa 100.000 dòng mới nhất.
- UTF-8 có BOM, nên Excel mở được ngay.
- Các cột: Ngày giờ, Mã người dùng, Tên người dùng, Loại, Bảng, ID dữ liệu, Dữ liệu, Cột, Cách, Địa chỉ IP.
- Giá trị bắt đầu bằng `=`, `+`, `-` hoặc `@` được ghi dưới dạng văn bản, để bảng tính không đọc thành công thức.
- Bản thân việc tải về cũng được lưu trong nhật ký thao tác (ai, khi nào, điều kiện, bao nhiêu dòng).

## Giới hạn
- Chỉ quản trị viên hệ thống mở được màn hình cảnh báo và màn hình phát hiện giả mạo.
- Màn hình cảnh báo chỉ hiện 300 cảnh báo mới nhất.
- Cảnh báo chỉ đọc lại tối đa 24 giờ gần nhất.
- Khóa và nơi gửi bản sao của tính năng phát hiện giả mạo chỉ đặt được trong `.env` của máy chủ.
- Tính năng phát hiện giả mạo không ngăn việc sửa nhật ký. Nó chỉ phát hiện (xem "Không phát hiện được" ở trên).
- Gửi đến máy chủ syslog chỉ qua UDP (không mã hóa).
- CSV của danh sách đọc và ghi dữ liệu tối đa 100.000 dòng.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Không mở được màn hình cảnh báo hoặc phát hiện giả mạo | Tính năng đã bật trong Quản lý tính năng chưa. Đã đăng nhập bằng quản trị viên hệ thống chưa |
| Không thấy cảnh báo hoặc phát hiện giả mạo trên menu | "Hiển thị" ở "Menu" trong Quản lý tính năng đã bật chưa. Ở các trang dùng từ phiên bản cũ, chúng nằm dưới "Cài đặt quản trị". Cũng mở được bằng URL (`/log_alerts`, `/log_integrity`) |
| Không nhận được email cảnh báo | Quản trị viên hệ thống có địa chỉ email chưa. [Thiết lập gửi email](/vi/mailsend_setting). Chuông có đến không |
| Không có cảnh báo nào | Tác vụ theo lịch (cron) có chạy không. Có điều kiện nào đặt là 0 không |
| "Đọc nhiều" hoặc "Xuất nhiều" không bao giờ xuất hiện | "Nhật ký thao tác lưu gì" của Quản lý log có đang là "Chỉ các yêu cầu thay đổi dữ liệu" không |
| Cảnh báo của cùng một người chỉ đến 1 lần | Trong "Thời gian gộp cùng một cảnh báo", cảnh báo được gộp. Chúng vẫn có trong "Lịch sử cảnh báo" |
| Nhận nhiều cảnh báo ngay sau khi bật lại | Nhật ký trong thời gian tắt (tối đa 24 giờ gần nhất) được đọc cùng lúc |
| Hiện "Chưa có khóa." | `EXMENT_LOG_INTEGRITY_KEYS` trong `.env`: cách viết (`ID:base64`) và độ dài (từ 32 byte). Đã tạo lại bộ nhớ đệm cấu hình chưa |
| Mãi ở trạng thái "Đang dở" | Khi nhật ký nhiều, một lần chạy không đọc hết. Mỗi đêm đọc tiếp. [Kiểm tra ngay] cũng giúp tiến lên |
| Hiện "Cần khóa cũ" | Khi thay khóa, khóa cũ có bị xóa không. Hãy ghi lại khóa cũ phía sau khóa mới |
| Hiện "Bị xóa" nhưng bạn biết lý do | Dòng bị xóa bằng cách khác ngoài thời hạn lưu hoặc tự động xóa nhật ký thao tác (plugin batch, SQL...) không để lại điểm cắt, nên bị phát hiện là đã xóa |
| Hiện "Dòng cũ chưa nối" | Bên trong chuỗi có dòng được thêm vào sau hoặc ghi rất muộn. Trong lúc các dòng có sẵn đang được nối sau khi bắt đầu (5.000 dòng mỗi nhật ký mỗi 5 phút), các dòng chưa niêm phong không được đếm |
| Bản sao không đến | Giá trị `EXMENT_LOG_FORWARD_DRIVER`. Với `file`: đường dẫn và quyền ghi. Với máy chủ syslog: máy chủ, cổng, và UDP có đi qua được không |
| Không mở được danh sách đọc và ghi | Bạn là quản trị viên hệ thống, hoặc thuộc nhóm vai trò có quyền "Kiểm toán" |
| Danh sách không có "Đọc", "Danh sách", "Xuất" | "Nhật ký thao tác lưu gì" của Quản lý log có là "Mọi yêu cầu (như trước)" không |
| Dữ liệu chỉ hiện số như "#12" | Dữ liệu đó đã bị xóa vĩnh viễn |
| Phát hiện giả mạo hiện nhật ký thao tác là "Bị xóa" (xóa bằng plugin hoặc SQL) | Xóa theo thời hạn lưu của Quản lý nhật ký hoặc exment:log-clear sẽ để lại điểm cắt và không bị coi là "Bị xóa". Xóa trực tiếp bằng plugin (như tác vụ xóa nhật ký thao tác) hoặc SQL không để lại điểm cắt, nên hiện là "Bị xóa" |

## Liên quan
- [Log](/vi/logs)
- [Quản lý tính năng](/vi/feature)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
- [Mẫu thông báo](/vi/mail)
- [Thiết lập gửi email](/vi/mailsend_setting)
- [Nhóm vai trò / Thiết lập quyền](/vi/role_group)
- [Danh sách giá trị thiết lập của Exment](/vi/config)
- [Thay đổi hoặc bỏ "admin" trong URL](/vi/additional_prefix)
