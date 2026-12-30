# Nếu bạn đã dùng cách cài đặt dễ dàng: kiểm tra nơi đặt Exment
Nếu bạn đã cài Exment bằng cách cài đặt dễ dàng (exment-installer.php) từ 28/11/2026 đến 30/12/2026, vui lòng kiểm tra một điều.  
Tùy thiết lập của máy chủ, Exment (thư mục chứa chương trình, thiết lập và các tệp đính kèm) có thể đang nằm ở nơi mà web nhìn thấy được. Khi đó, người ngoài có thể đọc được mật khẩu của cơ sở dữ liệu và các tệp đính kèm trong dữ liệu.

Tệp exment-installer.php hiện nay (1.0.1 trở lên) đã sửa lỗi này.

## Ai cần kiểm tra
Bạn cần kiểm tra nếu cả hai điều sau đều đúng:

- Bạn đã cài Exment bằng cách cài đặt dễ dàng trong khoảng thời gian trên
- Thư mục công khai (thư mục chứa các tệp mà web nhìn thấy được) của tên miền (hoặc tên miền phụ) mở Exment là một thư mục **bên trong** `www` hoặc `public_html` (ví dụ `www/site`), hoặc máy chủ không cho ghi ra ngoài thư mục công khai

Nếu không chắc, bạn có thể xem ở phần "1. Xem nơi đặt Exment" bên dưới.  
Các trang cài theo hướng dẫn dùng SSH, Docker hoặc Linux không bị ảnh hưởng.

## 1. Xem nơi đặt Exment
1. Bằng FTP hoặc trình quản lý tệp của máy chủ, mở `index.php` trong thư mục công khai của Exment.
2. Xem dòng `$exmentApp = '…';` ở gần đầu tệp. `…` là nơi đặt Exment.
    - Dù dòng giải thích tiếng Anh ngay phía trên có ghi "outside" (bên ngoài), hãy căn cứ vào đường dẫn trong `'…'`.
    - Nếu không có dòng này, bạn đã mở nhầm tệp khác, hoặc Exment được cài bằng cách khác, không phải cách cài đặt dễ dàng.

**Nếu trong đường dẫn có dù chỉ một tên như `www` hoặc `public_html`, thì Exment nằm "bên trong".** Khi thư mục công khai của Exment là `www/site` và Exment nằm ở `www/exment`, đó cũng là "bên trong".

- Ở một số máy chủ, thư mục công khai có tên khác, như `htdocs`, `httpdocs` hoặc `web`.
- Khi Exment nằm trong thư mục có tệp `index.php` ở bước 1, đó cũng là "bên trong".
- Nếu đường dẫn bắt đầu bằng `/var/www/`, không tính chữ `www` đầu tiên đó. Nếu phía sau có tên như `html` hoặc `httpdocs`, đó là "bên trong".

| Đường dẫn của Exment | Việc cần làm |
|---|---|
| Không có tên thư mục công khai nào trong đường dẫn, ví dụ `/home/(tài khoản)/exment` | **Không có vấn đề. Bạn đã xong** |
| Có tên thư mục công khai trong đường dẫn, ví dụ `/home/(tài khoản)/www/exment` | Làm tiếp phần 2 |

## 2. Kiểm tra xem bên ngoài có nhìn thấy không
Mở địa chỉ sau bằng các tên miền khác mà bạn dùng trên cùng máy chủ. Hãy kiểm tra cả bằng tên miền được cấp khi ký hợp đồng (ví dụ `(ID máy chủ).xsrv.jp` ở Xserver, `(tài khoản).sakura.ne.jp` ở SAKURA internet). `exment` là phần nằm sau thư mục công khai trong đường dẫn mà bạn đã xem ở phần 1.

`https://(tên miền khác)/exment/composer.json`

Khi Exment nằm trong thư mục công khai của chính tên miền mở Exment (ví dụ: `www/site/exment-app`), hãy kiểm tra cả bằng tên miền đó. Ví dụ: `https://(tên miền của Exment)/exment-app/composer.json`

- **Hiện ra chuỗi chữ bắt đầu bằng `{`, hoặc bắt đầu tải xuống `composer.json`**: bên ngoài nhìn thấy được. Hãy làm cả phần 3 và phần 4.
- **Báo lỗi như 403 hoặc 404, hoặc hiện trang "không tìm thấy"**: không nhìn thấy từ tên miền đó. Hãy kiểm tra cả các tên miền khác. Dù không nhìn thấy, vẫn hãy chuyển thư mục như ở phần 3.

Nếu không nhìn thấy từ tên miền nào, phần 4 không bắt buộc. Nếu trước đây bạn từng dùng tên miền khác, hoặc nếu bạn lo lắng, hãy đổi mật khẩu và khóa.

<span class="red bold">Chỉ dùng `composer.json` để kiểm tra.</span> Nếu mở tệp khác, các giá trị bí mật có thể còn lại trong lịch sử của trình duyệt.

## 3. Chuyển Exment đến nơi web không nhìn thấy
Trong lúc làm, không thể dùng Exment. Hãy làm vào lúc không có ai sử dụng.

Nếu được, trước tiên hãy tạo [bản sao lưu](/vi/backup) và tải xuống. Bản sao lưu chứa dữ liệu quan trọng, nên hãy để ở nơi chỉ mình bạn xem được.

1. Dừng tác vụ theo lịch (cron) của Exment trong trang quản lý máy chủ. Nếu chưa cài đặt tác vụ này, hãy bỏ qua bước này.
2. Chuyển thư mục Exment **ra ngoài** thư mục công khai. Ví dụ: `/home/(tài khoản)/www/exment` → `/home/(tài khoản)/exment_site`. Nếu ở đó đã có thư mục cùng tên, hãy dùng tên khác. Hãy dùng chức năng "đổi tên" hoặc "di chuyển" của phần mềm FTP, đừng tải xuống rồi tải lên lại (có thể thiếu các tệp ẩn). Nếu máy chủ cũng không cho chuyển ra ngoài bằng FTP, hãy [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).
3. Trong thư mục đã chuyển, mở `bootstrap/cache` và xóa các tệp có đuôi `.php` (chúng sẽ được tạo lại tự động).
4. Trong `index.php` đã mở ở phần 1, sửa `$exmentApp = '…';` thành nơi mới rồi lưu. Ví dụ: `$exmentApp = '/home/(tài khoản)/exment_site';`. Giữ nguyên dấu `'` và dấu `;`.
5. Sửa cả đường dẫn ghi trong tác vụ theo lịch (cron) thành nơi mới, rồi cho chạy lại. Nếu chưa cài đặt tác vụ này, hãy bỏ qua bước này.
6. Mở Exment, kiểm tra xem có đăng nhập được và mở được tệp đính kèm trong dữ liệu không.
7. Mở lại địa chỉ ở phần 2 và kiểm tra xem có báo lỗi không.

<span class="red bold">Dù không chạy được, đừng chuyển thư mục về chỗ cũ.</span> Web sẽ lại nhìn thấy thư mục đó. Hãy [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).

## 4. Đổi mật khẩu và khóa
Nếu ở phần 2 bên ngoài nhìn thấy được, hãy đổi, dù không biết có ai đã đọc hay chưa. Hãy làm xong phần 3 trước.

| Thứ cần đổi | Cách đổi |
|---|---|
| Mật khẩu của cơ sở dữ liệu | Đổi trong trang quản lý máy chủ, rồi đặt ngay cùng giá trị cho `DB_PASSWORD` trong `.env` |
| Mật khẩu khác trong thiết lập của Exment (email, v.v.) | Đổi ở từng dịch vụ, rồi đặt cùng giá trị trong thiết lập của Exment. Với email, đổi ở màn hình [Thiết lập gửi email](/vi/mailsend_setting). Nếu mật khẩu được ghi trong `.env`, hãy đổi `MAIL_PASSWORD` |
| Khóa dùng để mã hóa (`APP_KEY` trong `.env`) | Với Exment 7.3.3 trở lên, đổi bằng SSH. <span class="red bold">Đừng tự sửa giá trị của khóa bằng tay.</span> Các giá trị đã lưu sẽ không đọc được nữa |

`.env` là tệp thiết lập của Exment, nằm trong thư mục đã chuyển ở phần 3. Mở tệp bằng FTP, sửa phần sau `DB_PASSWORD=`, v.v. thành giá trị mới rồi lưu. Nếu không thấy tệp, hãy đặt phần mềm FTP hiển thị các tệp ẩn. Khi xong, hãy xóa tệp `.env` đã tải xuống máy tính của bạn.

Mật khẩu của cơ sở dữ liệu và của email có thể đổi mà không cần SSH. Để đổi khóa dùng để mã hóa thì cần SSH. Nếu không dùng được SSH, hãy để nguyên khóa và [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).

Các bước chi tiết có ở [When a secret may have leaked](/secret_leak) (tiếng Anh).

Các bản sao lưu (zip) còn lại trong thư mục Exment cũng chứa dữ liệu và thiết lập. Nếu bên ngoài đã nhìn thấy được, hãy kiểm tra cả trong nhật ký truy cập xem có lượt truy cập nào vào tệp `.zip` không. Nếu có, hoặc nếu không còn nhật ký nên không biết được, hãy [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).

Nếu máy chủ còn lưu nhật ký truy cập (ghi lại những địa chỉ đã được mở), hãy tìm các dòng có địa chỉ bắt đầu bằng `/exment/` (tên đã xem ở phần 1) và kết quả "200" (nghĩa là đã đọc được). Nếu có dòng nào ngoài lần bạn tự kiểm tra `composer.json`, hãy coi như các tệp đã bị đọc và làm theo các bước ở trên.

Nếu thấy các bước khó, hãy [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).

## Trang tiếp theo
- [When a secret may have leaked](/secret_leak) (tiếng Anh)
- [Cài đặt dễ dàng (máy chủ thuê)](/vi/install_rental_easy)
