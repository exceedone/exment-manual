# Giới hạn truy cập theo quốc gia
Exment xem quốc gia của địa chỉ IP và chỉ cho phép truy cập từ các quốc gia bạn chọn. Ví dụ, bạn có thể chỉ cho dùng trang từ Nhật Bản.  
Trang này dành cho quản trị viên hệ thống của Exment và quản trị viên máy chủ.

※ Tính năng này dùng được từ Exment v7.3.3 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Giới hạn truy cập theo quốc gia" trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)". Sau đó, chọn quốc gia trên màn hình được mô tả ở trang này và bật lên.

## Cách hoạt động
- Exment tra quốc gia của địa chỉ IP truy cập, và chặn nếu quốc gia đó không được phép.
- Dữ liệu quốc gia được tạo từ bảng phân bổ địa chỉ IP mà các tổ chức đăng ký Internet khu vực (APNIC, ARIN, RIPE NCC, LACNIC, AFRINIC) công bố mỗi ngày. Không cần khóa, tài khoản hay giấy phép.
- Quốc gia là "quốc gia được cấp địa chỉ IP đó", không phải nơi người dùng đang ở. Xem [Điều cần lưu ý](/vi/country_filter?id=điều-cần-lưu-ý).
- Quốc gia được kiểm tra sau [Bộ lọc IP](/vi/additional_ip_filter). Khi dùng cả hai, chỉ truy cập qua được cả hai mới được cho qua.
- Quốc gia được kiểm tra trước khi đăng nhập.

### Ai được cho qua
Được quyết định theo thứ tự sau.

1. Không chặn gì khi:
   - "Dùng giới hạn truy cập theo quốc gia" đang tắt;
   - tính năng đang "không sử dụng" trong Quản lý tính năng;
   - `.env` của máy chủ có `EXMENT_COUNTRY_FILTER_DISABLED=true`;
   - chưa có dữ liệu quốc gia (không ai bị chặn chỉ vì thiếu dữ liệu).
2. IP nằm trong "Địa chỉ IP luôn cho phép, bất kể quốc gia" được cho qua.
3. IP của quốc gia được phép được cho qua.
4. IP không rõ quốc gia được cho qua nếu "Cho phép cả địa chỉ IP không rõ quốc gia" đang bật (ban đầu là bật).
5. Các trường hợp còn lại bị chặn.

※ Khi có lỗi trong lúc kiểm tra quốc gia, yêu cầu vẫn được cho qua (giới hạn IP và đăng nhập vẫn hoạt động).

## Mở màn hình
Chỉ quản trị viên hệ thống mở được màn hình này.

1. Bật "Giới hạn truy cập theo quốc gia" trong [Quản lý tính năng](/vi/feature), bật "Hiển thị" của "Menu" rồi lưu.
2. Đăng nhập bằng quản trị viên hệ thống và mở "Cài đặt: Hệ thống" > "Giới hạn truy cập theo quốc gia" trên menu (trang dùng từ phiên bản cũ thì nằm trong "Cài đặt quản trị"; URL là `/admin/country_filter`).

- Khi chưa bật "Giới hạn truy cập theo quốc gia", mở URL cũng không dùng được.
- Người không phải quản trị viên hệ thống sẽ nhận lỗi 403.

Màn hình gồm "Trạng thái hiện tại" ở trên và "Cài đặt" ở dưới.

!["Giới hạn truy cập theo quốc gia" trong Quản lý tính năng (màn hình tiếng Nhật)](../ja/img/country_filter/c01_feature_row.png)
![Màn hình giới hạn truy cập theo quốc gia (màn hình tiếng Nhật)](../ja/img/country_filter/c02_page.png)

## Trạng thái hiện tại
| Mục | Nội dung |
| --- | --- |
| Giới hạn | "Đang chặn" hoặc "Không chặn". Dù đang bật, khi chưa có dữ liệu hoặc máy chủ đã tắt thì vẫn hiện "Không chặn" |
| Địa chỉ IP của bạn | Địa chỉ IP của người đang xem và quốc gia của nó. Khi không rõ quốc gia sẽ hiện "Không rõ quốc gia" |
| Dữ liệu quốc gia (dải IPv4 / IPv6) | Thời điểm tạo dữ liệu và số dải IPv4, IPv6. Khi không tải lại được nhiều lần liên tiếp, số lần cũng được hiện |
| Số lượt chặn hôm nay | Số yêu cầu đã chặn hôm nay. Chỉ có con số; địa chỉ IP bị chặn không được lưu |

Nhấn [Tải lại ngay] để tải lại dữ liệu quốc gia ngay.

![Trạng thái hiện tại (màn hình tiếng Nhật)](../ja/img/country_filter/c03_status.png)

## Chuẩn bị dữ liệu quốc gia
Khi chưa có dữ liệu, danh sách quốc gia trống và không chặn gì cả. Hãy tải dữ liệu trước.

1. Trong [Thiết lập hệ thống](/vi/system_setting) ở "Cài đặt: Hệ thống", chọn "YES" cho "Cho phép giao tiếp với máy chủ bên ngoài".
2. Trên màn hình "Giới hạn truy cập theo quốc gia", nhấn [Tải lại ngay].
3. Khi hiện "Đã tải lại dữ liệu quốc gia" là xong.

- Máy chủ cần kết nối được đến trang của 5 tổ chức đăng ký.
- Việc tải mất một ít thời gian (tải 5 bảng).
- Cũng có thể tải trên máy chủ: `php artisan exment:country-filter --update`
- Dữ liệu được lưu ở `storage/app/exment/geoip` (`countries.bin` và `countries.json`).

### Tải lại mỗi ngày
- Trong khi bật "Giới hạn truy cập theo quốc gia", dữ liệu được tải lại mỗi ngày lúc 2:40 ("Tải lại dữ liệu quốc gia" trong [Tác vụ theo lịch](/vi/scheduled_jobs); `php artisan exment:geoip-update`). Cron cần đang chạy.
- Chỉ khi đủ cả 5 bảng và mỗi bảng khớp với tệp `.md5` mà tổ chức đăng ký công bố, dữ liệu mới mới được dùng. Nếu thiếu, hệ thống tiếp tục dùng dữ liệu trước đó.
- Khi không tải lại được 3 lần liên tiếp, quản trị viên hệ thống nhận thông báo chuông "Không tải lại được dữ liệu quốc gia".
- Không tải lại (kể cả nút [Tải lại ngay]) khi "Cho phép giao tiếp với máy chủ bên ngoài" là "NO", hoặc khi `.env` có `EXMENT_GEOIP_AUTO_UPDATE=false`.

## Cài đặt
1. Nhập phần "Cài đặt" trên màn hình.
2. Nhấn [Lưu].

| Mục | Nội dung |
| --- | --- |
| Dùng giới hạn truy cập theo quốc gia | Khi bật, bắt đầu chặn. Khi bật, hãy chọn ít nhất một quốc gia |
| Quốc gia được phép | Các quốc gia được cho qua. Giữ Ctrl (trên Mac là ⌘) khi chọn để chọn nhiều mục. Danh sách là các quốc gia có trong dữ liệu |
| Cho phép cả địa chỉ IP không rõ quốc gia | Có cho qua IP không có trong bảng phân bổ không. Ban đầu là bật |
| Địa chỉ IP luôn cho phép, bất kể quốc gia | Các IP luôn được cho qua, bất kể quốc gia. Mỗi dòng một địa chỉ (cũng có thể ngăn bằng dấu phẩy). Địa chỉ IP hoặc dải (`192.0.2.0/24`, `2001:db8::/32`, v.v.). Ban đầu đã có các mạng nội bộ (xem bên dưới) |
| Phạm vi chặn | "Tất cả: màn hình, đăng nhập và API" (ban đầu), "Màn hình và đăng nhập", "Chỉ đăng nhập", "Chỉ API" |
| Nơi áp dụng | "Chặn bằng Exment (Laravel)" (ban đầu) hoặc "Ghi cả vào .htaccess của Apache" ([Ghi cả vào .htaccess của Apache](/vi/country_filter?id=ghi-cả-vào-htaccess-của-apache)) |

- Ban đầu, "Địa chỉ IP luôn cho phép, bất kể quốc gia" có các dải sau. Nếu trang không ở sau proxy hoặc bộ cân bằng tải thì có thể xóa.
  - `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `127.0.0.0/8`, `::1`, `fc00::/7`
- Ghi IP cố định của công ty hoặc chi nhánh vào đây để tránh bị chặn khỏi hệ thống.
- Tên quốc gia hiện theo ngôn ngữ của màn hình (trên máy chủ mà PHP không có intl, hiện bằng mã 2 chữ như `JP`).

![Cài đặt (màn hình tiếng Nhật)](../ja/img/country_filter/c04_settings.png)

## Để không tự chặn mình
Khi lưu, Exment kiểm tra xem cài đặt có chặn địa chỉ IP của chính người lưu không.

- Nếu có, cài đặt không được lưu và hiện "Với cài đặt này, địa chỉ IP của bạn (..., quốc gia) sẽ bị chặn. ...".
- Hãy thêm quốc gia, hoặc nhập IP của mình vào "Địa chỉ IP luôn cho phép, bất kể quốc gia", rồi lưu lại.
- Nếu vẫn muốn lưu, đánh dấu vào ô "Tôi biết địa chỉ IP của mình sẽ bị chặn và vẫn muốn lưu" vừa hiện ra, rồi lưu.

※ Việc kiểm tra này chỉ làm khi "Phạm vi chặn" là "Tất cả: màn hình, đăng nhập và API" hoặc "Màn hình và đăng nhập". Không kiểm tra với "Chỉ đăng nhập" và "Chỉ API".  
※ Không kiểm tra khi chưa có dữ liệu quốc gia (khi đó không chặn gì).

![Khi địa chỉ IP của bạn bị chặn (màn hình tiếng Nhật)](../ja/img/country_filter/c05a_self_blocked_error.png)
![Khi địa chỉ IP của bạn bị chặn (màn hình tiếng Nhật)](../ja/img/country_filter/c05b_confirm_self.png)

## Khi bị chặn khỏi hệ thống
Nếu cài đặt sai làm cả quản trị viên hệ thống cũng không vào được, hãy tắt giới hạn trên máy chủ. Làm một trong hai cách.

- Chạy lệnh sau trên máy chủ. "Dùng giới hạn truy cập theo quốc gia" sẽ tắt, và các dòng đã ghi trong `.htaccess` cũng bị xóa.

~~~
php artisan exment:country-filter --disable
~~~

- Ghi giá trị sau vào `.env` của máy chủ. Cách này có tác dụng cả khi không kết nối được cơ sở dữ liệu.

~~~
EXMENT_COUNTRY_FILTER_DISABLED=true
~~~

- Chạy `php artisan config:cache` trong thư mục của Exment. Trước khi chạy, thay đổi sẽ không có hiệu lực. Xem chi tiết ở [Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi).
- Trong khi `.env` đang tắt, màn hình hiện "Giới hạn truy cập theo quốc gia đang tắt do cài đặt máy chủ (EXMENT_COUNTRY_FILTER_DISABLED)." Sau khi sửa xong cài đặt, hãy xóa dòng đó khỏi `.env` và chạy lại `php artisan config:cache`.
- Nếu đã dùng "Ghi cả vào .htaccess của Apache", Apache chặn trước PHP nên chỉ sửa `.env` thì chưa vào lại được ngay. Sau khi ghi `.env`, hãy chạy `php artisan exment:country-filter` để xóa ngay các dòng trong `.htaccess`. Chạy `--disable` cũng xóa. Bạn cũng có thể tự xóa các dòng từ "# BEGIN Exment Country Filter" đến "# END Exment Country Filter" trong `public/.htaccess`.

## Khi ở sau proxy hoặc bộ cân bằng tải
Quốc gia được tra từ địa chỉ IP mà Exment (Laravel) nhìn thấy. Trang ở sau proxy hoặc bộ cân bằng tải cần các thiết lập sau.

- Ghi IP của proxy hoặc bộ cân bằng tải phía trước vào `ADMIN_TRUST_PROXY_IPS` trong `.env` ([Thiết lập khi dùng reverse proxy](/vi/additional_reverse_proxy)).
- Địa chỉ IP gốc trong header `X-Forwarded-For` chỉ được dùng khi yêu cầu đến từ proxy được tin. `X-Forwarded-For` từ nơi khác bị bỏ qua, nên người truy cập không thể giả làm IP của quốc gia khác.
- Có thể đổi header dùng bằng `ADMIN_TRUST_PROXY_HEADERS` ([Thiết lập khi dùng reverse proxy](/vi/additional_reverse_proxy)).

~~~
ADMIN_TRUST_PROXY_IPS=192.0.2.10,192.0.2.11
~~~

Màn hình có thể hiện các thông báo sau.

| Thông báo | Ý nghĩa và việc cần làm |
| --- | --- |
| Máy chủ đang tin mọi proxy (ADMIN_TRUST_PROXY_IPS là "*"). ... | Ai cũng có thể ghi `X-Forwarded-For`, nên không thể tin vào giới hạn truy cập theo quốc gia. Chỉ ghi IP của proxy vào `ADMIN_TRUST_PROXY_IPS`. Với cài đặt này, "Địa chỉ IP luôn cho phép, bất kể quốc gia" được đối chiếu với chính IP của kết nối (giả làm IP nội bộ cũng không qua được) |
| Địa chỉ IP của bạn (...) thuộc mạng nội bộ. ... | Ở sau proxy mà không có `ADMIN_TRUST_PROXY_IPS`, mọi người đều hiện là IP của proxy và không có gì bị chặn theo quốc gia. Nếu dải nội bộ nằm trong "Địa chỉ IP luôn cho phép, bất kể quốc gia" thì mọi người đều qua. Hãy ghi `ADMIN_TRUST_PROXY_IPS` |

## Ghi cả vào .htaccess của Apache
Khi chọn "Ghi cả vào .htaccess của Apache" ở "Nơi áp dụng", các dải IP được phép được ghi thành `Require ip` trong `public/.htaccess` của Apache. Apache chặn trước khi PHP chạy nên máy chủ không bị tốn tải. Exment (Laravel) vẫn kiểm tra thêm.

### Nên dùng cách nào
| | Chặn bằng Exment (Laravel) | Ghi cả vào .htaccess của Apache |
| --- | --- | --- |
| Máy chủ | Bất kỳ (Apache, nginx, v.v.) | Chỉ Apache. Không chọn được trên máy chủ khác |
| Phạm vi chặn | Chọn được 1 trong 4 | Chỉ "Tất cả: màn hình, đăng nhập và API" |
| IP không rõ quốc gia | Chọn cho qua hay không | Chỉ khi "Cho phép cả địa chỉ IP không rõ quốc gia" đang tắt |
| Số quốc gia | Bao nhiêu cũng được | Tối đa 5.000 dải (xem "Giới hạn") |
| Tải của máy chủ | Yêu cầu bị chặn vẫn đến PHP | Yêu cầu bị chặn không đến PHP |

- Hãy bắt đầu với "Chặn bằng Exment (Laravel)". Nếu có nhiều yêu cầu bị chặn làm máy chủ nặng và máy chủ là Apache, hãy cân nhắc "Ghi cả vào .htaccess".
- Khi không đúng các điều kiện trên, các dòng trong `.htaccess` bị xóa và chỉ Exment chặn. Màn hình hiện "Chỉ có thể ghi vào .htaccess khi "Phạm vi chặn" là ... và "Cho phép cả địa chỉ IP không rõ quốc gia" đang tắt. ...".

### Nội dung được ghi
- Chỉ phần giữa "# BEGIN Exment Country Filter" và "# END Exment Country Filter" ở đầu `public/.htaccess` được ghi lại. Các dòng khác không bị đổi.
- Ghi các dải của quốc gia được phép và "Địa chỉ IP luôn cho phép, bất kể quốc gia".
- Tệp trước khi ghi được lưu ở `storage/app/exment/country_filter/htaccess.backup`.
- Sau khi ghi, Exment mở màn hình đăng nhập của trang một lần. Nếu nhận lỗi 500 hoặc không có phản hồi, tệp được khôi phục (ví dụ khi `AllowOverride` của Apache không cho phép `Require`).
- Sau lần tải lại hằng ngày, các dòng được so với cài đặt và ghi lại nếu khác (khi bị sửa tay, hoặc bị mất khi cập nhật Exment). Nếu không có gì thay đổi thì không ghi.
- Có thể đổi tệp được ghi bằng `EXMENT_COUNTRY_FILTER_HTACCESS_PATH` trong `.env`.

Bên dưới "Nơi áp dụng", màn hình hiện "Lần ghi gần nhất: thời điểm (... dòng)" và kết quả.

| Kết quả | Ý nghĩa |
| --- | --- |
| đã ghi | Đã ghi vào `.htaccess` |
| đã gỡ bỏ | Đã xóa các dòng khỏi `.htaccess` |
| không có thay đổi | Giống với nội dung đã ghi |
| không thể ghi vào .htaccess (Exment sẽ chặn) | Không có quyền ghi tệp |
| máy chủ không chấp nhận Require trong .htaccess nên đã khôi phục lại (...) | Sau khi ghi, trang trả về 500 hoặc không phản hồi. Hãy kiểm tra `AllowOverride` |
| Dải IP của các quốc gia được phép quá nhiều (..., tối đa ...). ... | Vượt giới hạn nên không ghi; Exment sẽ chặn |

![Nơi áp dụng và lần ghi cuối (màn hình tiếng Nhật)](../ja/img/country_filter/c06_target_last.png)

### Giới hạn
- Apache đọc `.htaccess` ở mỗi yêu cầu, tệp lớn sẽ làm chậm. Tối đa ghi 5.000 dải (đổi bằng `EXMENT_COUNTRY_FILTER_HTACCESS_MAX` trong `.env`).
- Chỉ Nhật Bản thì nằm trong giới hạn. Chọn nhiều quốc gia lớn (ví dụ Nhật Bản, Việt Nam và Mỹ) sẽ vượt giới hạn. Khi đó không ghi gì và Exment chặn.

### Apache ở sau bộ cân bằng tải
Khi ở sau bộ cân bằng tải, Apache cần thiết lập `mod_remoteip`. Nếu không, Apache chỉ thấy IP của bộ cân bằng tải.

Ví dụ như sau (cách nạp module khác nhau tùy máy chủ; ghi dải địa chỉ IP của bộ cân bằng tải vào `RemoteIPInternalProxy`):

```apache
LoadModule remoteip_module modules/mod_remoteip.so
RemoteIPHeader X-Forwarded-For
# địa chỉ của bộ cân bằng tải (ví dụ: hãy ghi của bạn)
RemoteIPInternalProxy 10.0.0.0/8
```

- Với proxy không dùng địa chỉ nội bộ, hãy dùng `RemoteIPTrustedProxy`.
- Sau khi ghi, hãy nạp lại Apache.

## Màn hình khi bị chặn
- Với màn hình và đăng nhập, hiện màn hình 403 giống bộ lọc IP với "Địa chỉ IP không được phép."
- Với API, trả về 403 và JSON có mã lỗi `301` (địa chỉ IP không được phép).
- Khi `.htaccess` chặn, hiện màn hình 403 của Apache.

![Màn hình khi truy cập bị chặn (màn hình tiếng Nhật)](../ja/img/country_filter/c07b_stopped_exment.png)

## Lệnh và .env
### Lệnh
| Lệnh | Việc làm |
| --- | --- |
| `php artisan exment:country-filter` | Hiện trạng thái (bật hay tắt, có đang chặn không, quốc gia, IP không rõ quốc gia, phạm vi chặn, dữ liệu). Khi `EXMENT_COUNTRY_FILTER_DISABLED=true`, xóa các dòng trong `.htaccess` |
| `php artisan exment:country-filter --disable` | Tắt "Dùng giới hạn truy cập theo quốc gia" và xóa các dòng trong `.htaccess` |
| `php artisan exment:country-filter --update` | Tải lại dữ liệu quốc gia ngay |
| `php artisan exment:geoip-update` | Tải lại hằng ngày (tự chạy mỗi ngày lúc 2:40) |

### .env
| Khóa | Mặc định | Vai trò |
| --- | --- | --- |
| `EXMENT_COUNTRY_FILTER_DISABLED` | `false` | `true` tắt giới hạn truy cập theo quốc gia bất kể cài đặt trên màn hình (khi bị chặn khỏi hệ thống) |
| `EXMENT_GEOIP_DATA_PATH` | không có (`storage/app/exment/geoip`) | Thư mục lưu dữ liệu quốc gia. Dùng khi nhiều trang trên một máy chủ dùng chung dữ liệu |
| `EXMENT_GEOIP_AUTO_UPDATE` | `true` | `false`: trang này không tải dữ liệu (dữ liệu được tải ở nơi khác vào cùng thư mục) |
| `EXMENT_COUNTRY_FILTER_HTACCESS_PATH` | không có (`public/.htaccess`) | Tệp `.htaccess` được ghi |
| `EXMENT_COUNTRY_FILTER_HTACCESS_MAX` | `5000` | Số dải tối đa ghi vào `.htaccess` |

※ Sau khi đổi `.env`, hãy chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).

## Điều cần lưu ý
- **Quốc gia là nơi được cấp địa chỉ IP.** Không phải để tìm nơi người dùng đang ở. IP của dịch vụ đám mây tính theo quốc gia đã đăng ký.
- **Truy cập qua VPN hoặc proxy tính theo quốc gia của IP lối ra.** Ở nước ngoài mà dùng VPN đặt tại Nhật Bản thì vẫn được tính là Nhật Bản. Ở Nhật Bản mà đi qua đám mây hoặc VPN ở nước ngoài thì sẽ bị chặn.
- Bảng phân bổ thỉnh thoảng thay đổi. Dữ liệu được tải lại mỗi ngày, nhưng ngay sau khi thay đổi có thể vẫn là dữ liệu cũ.
- IP không có trong bảng phân bổ theo cài đặt "Cho phép cả địa chỉ IP không rõ quốc gia".
- Quốc gia của một IP được ghi nhớ trong một ngày.
- Địa chỉ IP bị chặn không được lưu. "Số lượt chặn hôm nay" chỉ là con số.
- Khi chuyển tính năng sang "không sử dụng" trong Quản lý tính năng, các dòng đã ghi trong `.htaccess` sẽ bị xóa vào lần tiếp theo có người mở màn hình Exment (hoặc khi chạy tác vụ hằng ngày, hay `php artisan exment:country-filter`).

## Các vấn đề thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Vẫn là "Không chặn" | "Dùng giới hạn truy cập theo quốc gia" đã bật chưa? Đã có dữ liệu chưa? `.env` có `EXMENT_COUNTRY_FILTER_DISABLED=true` không? |
| Danh sách quốc gia trống | Chưa có dữ liệu. Hãy nhấn [Tải lại ngay] |
| Hiện "Không tải lại được dữ liệu quốc gia" | "Cho phép giao tiếp với máy chủ bên ngoài" có là "YES" không? Máy chủ có kết nối ra ngoài được không? Có `EXMENT_GEOIP_AUTO_UPDATE=false` không? |
| Truy cập từ quốc gia khác vẫn qua được | "Địa chỉ IP của bạn" có phải là IP nội bộ không (ở sau proxy thì cần `ADMIN_TRUST_PROXY_IPS`)? "Địa chỉ IP luôn cho phép, bất kể quốc gia" có dải quá rộng không? |
| Chính mình bị chặn | Tắt trên máy chủ theo [Khi bị chặn khỏi hệ thống](/vi/country_filter?id=khi-bị-chặn-khỏi-hệ-thống) |
| Không chọn được "Ghi cả vào .htaccess của Apache" | Máy chủ không phải Apache. Exment (Laravel) sẽ chặn |
| Không ghi vào `.htaccess` | "Phạm vi chặn" có là tất cả không? "Cho phép cả địa chỉ IP không rõ quốc gia" đã tắt chưa? Số dải có vượt giới hạn không? Xem kết quả ở "Lần ghi gần nhất" |
| Ghi vào .htaccess rồi bị khôi phục | Kiểm tra `AllowOverride` của Apache có cho phép `Require` trong `.htaccess` không |
| Ở sau bộ cân bằng tải, dùng .htaccess thì ai cũng bị chặn hoặc ai cũng qua | Apache đã thiết lập `mod_remoteip` chưa? |

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Bộ lọc IP](/vi/additional_ip_filter)
- [Thiết lập khi dùng reverse proxy](/vi/additional_reverse_proxy)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
- [Thiết lập hệ thống](/vi/system_setting)
