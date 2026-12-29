# Nếu bạn đã dùng cách cài đặt dễ dàng: kiểm tra nơi đặt Exment
Nếu bạn đã cài Exment bằng cách cài đặt dễ dàng (exment-installer.php) từ 28/11/2026 đến 30/12/2026, vui lòng kiểm tra một điều.  
Tùy thiết lập của máy chủ, Exment có thể đang nằm trong thư mục mà web nhìn thấy được. Khi đó, người ngoài có thể đọc được mật khẩu của cơ sở dữ liệu và các tệp đính kèm trong dữ liệu.

Tệp exment-installer.php hiện nay (1.0.1 trở lên) đã sửa lỗi này.

## Ai cần kiểm tra
Bạn cần kiểm tra nếu cả hai điều sau đều đúng:

- Bạn đã cài Exment bằng cách cài đặt dễ dàng trong khoảng thời gian trên
- Thư mục công khai của tên miền (hoặc tên miền phụ) mở Exment là một thư mục **bên trong** `www` hoặc `public_html` (ví dụ `www/site`), hoặc máy chủ không cho ghi ra ngoài thư mục công khai

Nếu không chắc, bạn có thể xem ở phần "1. Xem nơi đặt Exment" bên dưới.  
Các trang cài theo hướng dẫn dùng SSH, Docker hoặc Linux không bị ảnh hưởng.

## 1. Xem nơi đặt Exment
1. Bằng FTP hoặc trình quản lý tệp của máy chủ, mở `index.php` trong thư mục công khai của Exment.
2. Xem dòng `$exmentApp = '…';` ở gần đầu tệp. `…` là nơi đặt Exment.

| Nơi đặt Exment | Việc cần làm |
|---|---|
| Bên ngoài thư mục công khai (`www`, `public_html`, v.v.), ví dụ `/home/(tài khoản)/exment` | **Không có vấn đề. Bạn đã xong** |
| Bên trong thư mục công khai, ví dụ `/home/(tài khoản)/www/exment` | Làm tiếp phần 2 |

Ở một số máy chủ, thư mục công khai có tên khác, như `htdocs`, `httpdocs` hoặc `web`.

## 2. Kiểm tra xem bên ngoài có nhìn thấy không
Mở địa chỉ sau bằng một tên miền khác trên cùng máy chủ (ví dụ tên miền có từ đầu của tài khoản). `exment` là phần nằm sau thư mục công khai trong nơi đặt mà bạn đã xem ở phần 1.

`https://(tên miền khác)/exment/composer.json`

Khi Exment nằm trong thư mục công khai của chính tên miền mở Exment (ví dụ: `www/site/exment-app`), hãy kiểm tra cả bằng tên miền đó. Ví dụ: `https://(tên miền của Exment)/exment-app/composer.json`

- **Hiện ra nhiều chữ**: bên ngoài nhìn thấy được. Hãy làm cả phần 3 và phần 4.
- **Báo lỗi như 403 hoặc 404**: không nhìn thấy từ tên miền đó. Hãy kiểm tra cả các tên miền khác. Dù không nhìn thấy, vẫn hãy chuyển thư mục như ở phần 3.

<span class="red bold">Chỉ dùng `composer.json` để kiểm tra.</span> Nếu mở tệp khác, các giá trị bí mật có thể còn lại trong lịch sử của trình duyệt.

## 3. Chuyển Exment đến nơi web không nhìn thấy
Trong lúc làm, không thể dùng Exment. Hãy làm vào lúc không có ai sử dụng.

1. Dừng tác vụ theo lịch (cron) của Exment trong trang quản lý máy chủ.
2. Chuyển thư mục Exment **ra ngoài** thư mục công khai. Ví dụ: `/home/(tài khoản)/www/exment` → `/home/(tài khoản)/exment_site`. Nếu ở đó đã có thư mục cùng tên, hãy dùng tên khác. Hãy dùng chức năng "đổi tên" hoặc "di chuyển" của phần mềm FTP, đừng tải xuống rồi tải lên lại (có thể thiếu các tệp ẩn). Nếu máy chủ cũng không cho chuyển ra ngoài bằng FTP, hãy [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).
3. Trong thư mục đã chuyển, mở `bootstrap/cache` và xóa các tệp có đuôi `.php` (chúng sẽ được tạo lại tự động).
4. Trong `index.php` ở phần 1, sửa `$exmentApp = '…';` thành nơi mới rồi lưu.
5. Sửa cả đường dẫn ghi trong tác vụ theo lịch (cron) thành nơi mới, rồi cho chạy lại.
6. Mở Exment, kiểm tra xem có đăng nhập được và mở được tệp đính kèm trong dữ liệu không.
7. Mở lại địa chỉ ở phần 2 và kiểm tra xem có báo lỗi không.

<span class="red bold">Dù không chạy được, đừng chuyển thư mục về chỗ cũ.</span> Web sẽ lại nhìn thấy thư mục đó. Hãy [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).

## 4. Đổi mật khẩu và khóa
Nếu ở phần 2 bên ngoài nhìn thấy được, hãy đổi, dù không biết có ai đã đọc hay chưa. Hãy làm xong phần 3 trước.

| Thứ cần đổi | Cách đổi |
|---|---|
| Mật khẩu của cơ sở dữ liệu | Đổi trong trang quản lý máy chủ, rồi đặt ngay cùng giá trị trong thiết lập của Exment |
| Mật khẩu khác trong thiết lập của Exment (email, v.v.) | Đổi ở từng dịch vụ, rồi đặt cùng giá trị trong thiết lập của Exment |
| Khóa dùng để mã hóa | Với Exment 7.3.3 trở lên, đổi bằng SSH. <span class="red bold">Đừng tự sửa giá trị của khóa bằng tay.</span> Các giá trị đã lưu sẽ không đọc được nữa |

Các bước chi tiết có ở [When a secret may have leaked](/secret_leak) (tiếng Anh).

Nếu máy chủ còn lưu nhật ký truy cập, hãy tìm các dòng có địa chỉ bắt đầu bằng `/exment/` (tên đã xem ở phần 1) và kết quả "200". Nếu có dòng nào ngoài lần bạn tự kiểm tra `composer.json`, hãy coi như các tệp đã bị đọc và làm theo các bước ở trên.

Nếu không dùng được SSH hoặc thấy các bước khó, hãy [liên hệ với chúng tôi](https://exment.net/vi/inquiry/).

## Trang tiếp theo
- [When a secret may have leaked](/secret_leak) (tiếng Anh)
- [Cài đặt dễ dàng (máy chủ thuê)](/vi/install_rental_easy)
