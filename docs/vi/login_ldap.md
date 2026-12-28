# Đăng nhập một lần (LDAP)
Đây là cách thiết lập đăng nhập một lần (SSO) dùng LDAP.  
Trong Exment, có thể thêm đăng nhập một lần ở [Cài đặt đăng nhập](/vi/login_setting). Khi đã thêm, bạn có thể đăng nhập bằng ID và mật khẩu của nhà cung cấp (provider, ở đây là máy chủ LDAP) mà không cần quản lý mật khẩu đăng nhập riêng cho Exment.

Việc thiết lập được làm theo 2 bước sau.

1. **Chuẩn bị máy chủ** (cài extension của PHP và thư viện) … "Thiết lập máy chủ và nhà cung cấp"
2. **Thiết lập trên màn hình** (thêm nhà cung cấp ở màn hình cài đặt đăng nhập) … "Thiết lập trên màn hình"

#### Lưu ý
- **Tài liệu này viết các bước dành cho người đã hiểu rõ LDAP. Về cách thiết lập của từng nhà cung cấp, vui lòng tham khảo tài liệu của từng nơi.**


## Thiết lập máy chủ và nhà cung cấp
Trước khi thêm nhà cung cấp ở màn hình cài đặt đăng nhập, cần chạy lệnh trên máy chủ để cài extension.

### Trường hợp Windows

1. Mở tệp php.ini.  
※ Vị trí của tệp php.ini khác nhau tùy cách cài đặt máy chủ.

2. Thêm dòng sau.

```
extension=ldap
```

3. Khởi động lại PHP.

4. Chạy lệnh sau.

```
composer require directorytree/ldaprecord
```
※ Đây là thư viện dùng từ Exment v7.0.0 trở đi. Nếu bạn dùng Exment v6.x trở về trước, hãy chạy "composer require adldap2/adldap2-laravel" thay thế.  


### Trường hợp Linux

> Vì cần thêm package nên trên máy chủ thuê, v.v. có thể không cài được.

1. Chạy lệnh sau để cài extension LDAP của PHP. Hãy dùng tên package phù hợp với hệ điều hành và phiên bản PHP.

```
# Amazon Linux 2023 (PHP 8.3)
sudo dnf install php8.3-ldap
# Ubuntu (PHP 8.3)
sudo apt install php8.3-ldap
```

2. Khi cài bằng package, tệp nạp extension LDAP (`/etc/php.d/20-ldap.ini` trên Amazon Linux 2023, `ldap.ini` trên Ubuntu) cũng được thêm vào, nên không cần sửa php.ini. Hãy kiểm tra `php -m` có hiển thị "ldap".

3. Chạy lệnh sau (khởi động lại máy chủ web theo môi trường của bạn; ví dụ là php-fpm và Apache).

```
composer require directorytree/ldaprecord
sudo systemctl restart php-fpm httpd
```
※ Đây là thư viện dùng từ Exment v7.0.0 trở đi. Nếu bạn dùng Exment v6.x trở về trước, hãy chạy "composer require adldap2/adldap2-laravel" thay thế.  


## Thiết lập trên màn hình
Sau khi thiết lập máy chủ xong, hãy thêm nhà cung cấp ở [màn hình cài đặt đăng nhập](/vi/login_setting).

1. Bằng tài khoản quản trị, mở "Cài đặt: Người dùng và quyền" (với site đã dùng từ phiên bản cũ: "Cài đặt quản trị") → "Cài đặt đăng nhập" ở menu bên trái.  
![Màn hình cài đặt đăng nhập](../ja/img/login/login_setting1.png)  

2. Bấm nút tạo mới để tạo cài đặt đăng nhập. Các mục cần nhập như dưới đây.

- **Tên LDAP (chữ và số)** : Hãy nhập bằng chữ và số, không trùng với cái khác.

### Cài đặt LDAP
Hãy nhập các thiết lập của LDAP.  
(Trường hợp Active Directory)
![Cài đặt đăng nhập](../ja/img/login/login_ldap5.png)  

(Trường hợp openLDAP)
![Cài đặt đăng nhập](../ja/img/login/login_ldap6.png)  

### Cài đặt ánh xạ
Cần cho tên trường do nhà cung cấp trả về tương ứng với tên trường của bảng "Người dùng" trong Exment.  

![Cài đặt đăng nhập](../ja/img/login/login_mapping.png)  

Hãy nhập tên trường do nhà cung cấp trả về.

![Cài đặt đăng nhập](../ja/img/login/login_mapping1.png)  

Có 3 cách ghi.

| Cách ghi | Khi nào dùng | Ví dụ |
|---|---|---|
| Ghi nguyên tên trường | Dùng nguyên một trường | |
| Ghi nhiều tên, cách nhau bằng dấu phẩy | Có vài ứng viên, dùng trường có giá trị theo thứ tự từ đầu | seimei,username |
| Ghi nhiều tên theo dạng ${tên trường} | Dùng kết hợp nhiều trường | ${last_name} ${first_name} |

#### Ghi nguyên tên trường
Ghi nguyên tên trường do nhà cung cấp trả về.
![Cài đặt đăng nhập](../ja/img/login/login_mapping3.png)  

#### Ghi nhiều tên trường, cách nhau bằng dấu phẩy
Khi có vài ứng viên cho trường muốn dùng, hãy ghi các tên trường do nhà cung cấp trả về, cách nhau bằng dấu phẩy.  
Giá trị được tìm theo thứ tự từ đầu của danh sách; nếu có giá trị thì dùng giá trị đó.  
(Ví dụ: muốn dùng trường họ tên "seimei" nếu được, nhưng phía nhà cung cấp đây không phải mục bắt buộc; vì vậy nếu "seimei" có giá trị thì dùng giá trị đó, nếu không thì dùng "username" làm tên người dùng → ghi seimei,username)
![Cài đặt đăng nhập](../ja/img/login/login_mapping4.png)  

#### Ghi nhiều tên trường theo dạng ${tên trường}
Đây là cách ghi khi muốn kết hợp nhiều thông tin người dùng do nhà cung cấp trả về để dùng làm thông tin người dùng của Exment. Hãy ghi nhiều trường theo dạng ${tên trường}.  
(Ví dụ: nhà cung cấp không có trường "họ tên" nhưng có riêng trường "họ (last_name)" và "tên (first_name)"; vì vậy kết hợp thành "họ tên" để dùng → ghi ${last_name} ${first_name})
![Cài đặt đăng nhập](../ja/img/login/login_mapping5.png)  


### Cài đặt người dùng
Thiết lập cách xử lý người dùng đã đăng nhập.

![Cài đặt người dùng](../ja/img/login/login_setting5.png)  

#### Cột tìm kiếm tài khoản
Thiết lập dùng cột nào của tài khoản lấy được qua SSO để tìm tài khoản Exment.

#### Tạo người dùng mới
- Khi là YES: nếu người dùng đã đăng nhập chưa có trong Exment, người dùng Exment mới sẽ được tạo từ thông tin đăng nhập.
- Khi là NO: cần tạo trước người dùng trong Exment. Nếu người dùng đã đăng nhập chưa có trong Exment, lỗi sẽ hiển thị.

#### Cài đặt nhóm vai trò
Khi là YES, có thể gắn người dùng với nhóm vai trò khi tạo mới người dùng Exment.  

#### Cập nhật thông tin người dùng
Khi là YES, thông tin người dùng như tên người dùng sẽ được cập nhật khi đăng nhập lần nữa.


- Khi bật đăng nhập bằng nút "Kích hoạt", nút xác thực SSO sẽ hiển thị ở màn hình đăng nhập (xem "Kích hoạt và kiểm tra đăng nhập").  

(Trường hợp Active Directory)

![Cài đặt đăng nhập](../ja/img/login/login_ldap5.png)  

(Trường hợp openLDAP)

![Cài đặt đăng nhập](../ja/img/login/login_ldap6.png)  


### Cài đặt nút đăng nhập
Thiết lập nút đăng nhập hiển thị ở màn hình đăng nhập.  

![Cài đặt người dùng](../ja/img/login/login_setting6.png)  


### Kích hoạt và kiểm tra đăng nhập
- Sau khi lưu dữ liệu ít nhất 1 lần, nút "Kích hoạt" và nút "Kiểm tra đăng nhập" sẽ hiển thị.

![Cài đặt người dùng](../ja/img/login/login_setting7.png)  

#### Kích hoạt
- Khi thực hiện kích hoạt, nút xác thực SSO sẽ hiển thị ở màn hình đăng nhập.  
※ Nếu không muốn hiển thị nút "Đăng nhập" thông thường, hãy đặt "Hiển thị đăng nhập mặc định" là "NO" ở [Cài đặt đăng nhập](/vi/login_setting).  
![Cài đặt đăng nhập](../ja/img/login/login_ldap2.png)  


#### Kiểm tra đăng nhập
- Khi bấm nút "Kiểm tra đăng nhập", có thể kiểm tra đăng nhập bằng thông tin đăng nhập đã thiết lập. Có thể kiểm tra ngay cả khi chưa kích hoạt cài đặt đăng nhập.  

![Cài đặt đăng nhập](../ja/img/login/login_ldap3.png)  


- Khi bấm nút "Đăng nhập", có thể kiểm tra xem thiết lập có đúng không.  
Kết quả được hiển thị ở mục "Kết quả thực hiện".

![Cài đặt đăng nhập](../ja/img/login/login_ldap4.png)  

  
  
[←Quay lại Cài đặt đăng nhập](/vi/login_setting)
