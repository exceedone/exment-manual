# Cài đặt đăng nhập (SSO)
Trong các cài đặt đăng nhập của Exment, trang này nói về đăng nhập một lần (SSO). Trang dành cho quản trị viên hệ thống.  
SSO là cơ chế cho phép đăng nhập vào Exment bằng tài khoản của dịch vụ bên ngoài (Google, Microsoft 365, máy chủ xác thực nội bộ, v.v.).

- Các phương thức đăng nhập dùng được có ở mục "Phương thức đăng nhập" dưới đây.
- Các bước thêm provider có ở mục "Cách quản lý cài đặt đăng nhập" dưới đây.

## Phương thức đăng nhập
Ngoài đăng nhập tiêu chuẩn, Exment còn có một số phương thức đăng nhập khác.

| Phương thức | Đăng nhập như thế nào | Dùng chủ yếu khi | Trang cài đặt |
|---|---|---|---|
| Tiêu chuẩn | Đăng nhập bằng người dùng và mật khẩu đã đăng ký trong Exment | Không dùng cơ chế xác thực nào khác | [Cài đặt đăng nhập](/vi/login_setting) |
| OAuth | Đăng nhập trên màn hình của provider đã đăng ký (Google, v.v.) | Dùng tài khoản Google, Microsoft 365, v.v. | [Đăng nhập một lần (OAuth)](/vi/login_oauth) |
| SAML | Đăng nhập trên màn hình của provider đã đăng ký (Keycloak, v.v.) | Công ty có máy chủ xác thực (IdP) | [Đăng nhập một lần (SAML)](/vi/login_saml) |
| LDAP | Nhập ID và mật khẩu của LDAP (Active Directory, v.v.) trên trang đăng nhập của Exment | Dùng ID và mật khẩu của Active Directory trong công ty | [Cài đặt đăng nhập (LDAP)](/vi/login_ldap) |

Với OAuth và SAML, màn hình đăng nhập hiện ở phía provider. Với LDAP, Exment đối chiếu ID và mật khẩu nhập trên màn hình đăng nhập của Exment với máy chủ LDAP.

<figure class="dg" data-dg="sso" role="group" aria-label="Sơ đồ luồng đăng nhập SSO">
<div class="dg-row">
<div class="dg-node c-teal v"><i class="dg-i i-login"></i><div class="dg-t"><b>Màn hình đăng nhập Exment</b></div></div>
<div class="dg-col lanes">
<div class="dg-row keep">
<div class="dg-arrow"><span>Nút</span></div>
<div class="dg-node c-violet h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Màn hình provider</b><small>OAuth, SAML</small></div></div>
</div>
<div class="dg-row keep">
<div class="dg-arrow"><span>ID, mật khẩu</span></div>
<div class="dg-node c-gray h"><i class="dg-i i-server"></i><div class="dg-t"><b>Máy chủ LDAP</b><small>Exment đối chiếu</small></div></div>
</div>
</div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main v"><i class="dg-i i-user"></i><div class="dg-t"><b>Tìm người dùng Exment</b><small>Không có thì tạo (Tạo người dùng mới)</small></div></div>
</div>
<figcaption>Với OAuth và SAML, từ nút đăng nhập của Exment chuyển sang màn hình của provider, đăng nhập xong thì quay lại Exment. Với LDAP, Exment đối chiếu ID và mật khẩu với máy chủ LDAP. Trong mọi trường hợp, Exment tìm hoặc tạo người dùng rồi mới đăng nhập</figcaption>
</figure>

### Tiêu chuẩn
Đây là phương thức đăng ký người dùng vào cơ sở dữ liệu của Exment, đặt mật khẩu, rồi đăng nhập bằng người dùng và mật khẩu đó.  


### OAuth
Đây là phương thức đăng nhập bằng đăng nhập một lần theo dạng OAuth.  
Khi bấm nút đăng nhập, màn hình chuyển sang màn hình đăng nhập của provider đã đăng ký trước, và bạn đăng nhập ở đó.  

- [Đăng nhập một lần (OAuth)](/vi/login_oauth)
  
※Ví dụ về provider:  

- Google
- Facebook
- Office365 (Microsoft 365)


### SAML
Đây là phương thức đăng nhập bằng đăng nhập một lần theo dạng SAML.  
Khi bấm nút đăng nhập, màn hình chuyển sang màn hình đăng nhập của provider đã đăng ký trước, và bạn đăng nhập ở đó.  
  
- [Đăng nhập một lần (SAML)](/vi/login_saml)
  
※Ví dụ về provider:  

- OpenAM
- Keycloak
- ADFS


### LDAP
Đây là phương thức đăng nhập theo dạng LDAP.  
Trên trang đăng nhập của Exment, khi nhập ID và mật khẩu rồi bấm nút đăng nhập, hệ thống xác thực bằng LDAP và lấy thông tin người dùng về.  
Chỉ bật được 1 cài đặt đăng nhập LDAP.
  
- [Cài đặt đăng nhập (LDAP)](/vi/login_ldap)
  
※Ví dụ về provider:  

- Active Directory


## Đồng bộ người dùng và tổ chức
Phần này tóm tắt cách người dùng Exment được tạo và cập nhật khi đăng nhập bằng OAuth (Microsoft 365, Entra ID, Google, v.v.), SAML, LDAP (Active Directory). Không có cơ chế đồng bộ người dùng và tổ chức với dịch vụ khác theo giờ cố định.

### Dữ liệu nào được đồng bộ theo hướng nào
| Dịch vụ khác | Hướng | Exment | Khi nào |
| --- | --- | --- | --- |
| Người dùng (tên, địa chỉ email, v.v., các mục đã ánh xạ) | → | Người dùng | Khi đăng nhập. Nếu "Tạo người dùng mới" là YES, tạo người chưa có. Nếu "Cập nhật thông tin người dùng" là YES, cập nhật mỗi lần đăng nhập từ lần thứ 2 |
| Ảnh đại diện | → | Ảnh đại diện của người dùng đăng nhập | Khi tạo, và khi "Cập nhật thông tin người dùng" là YES |
| (không có) | → | Nhóm vai trò | Chỉ khi tạo người dùng mới, người dùng được thêm vào nhóm vai trò trong "Cài đặt nhóm vai trò". Sau đó không thay đổi |
| Tổ chức, nhóm, nơi trực thuộc | — | Tổ chức | Không đồng bộ |

Không ghi gì từ Exment sang dịch vụ khác.

### Khoảng thời gian và chạy bằng tay
- Chỉ chạy khi người đó đăng nhập. Không có cơ chế chạy theo giờ cố định (đồng bộ thư mục, SCIM).
- Thông tin của người không đăng nhập sẽ không được cập nhật.

### Khi xung đột và khi bị xóa
- Khi "Cập nhật thông tin người dùng" là YES, giá trị của dịch vụ khác ghi đè giá trị đã sửa trong Exment. Khi là NO, sau khi tạo thì giữ nguyên giá trị của Exment.
- Dù xóa hoặc dừng người dùng ở dịch vụ khác, người dùng Exment vẫn còn nguyên. Người đó không đăng nhập được bằng SSO nữa, nhưng đăng nhập bằng mật khẩu và khóa API có thể vẫn còn. Với người đã nghỉ việc, hãy dừng hoặc xóa người dùng đăng nhập trong Exment.
- Tổ chức được đưa vào từ hệ thống khác bằng [nhập dữ liệu](/vi/data_import_export) hoặc [đổi thành viên tổ chức và nhóm vai trò bằng API](/api_members).

### Cách dừng và log
- Khi "Vô hiệu hóa" một cài đặt đăng nhập, việc đăng nhập bằng phương thức đó và việc tạo, cập nhật người dùng sẽ dừng. Người dùng đã tạo vẫn được giữ.
- Việc tạo người dùng, và đăng nhập thành công hay thất bại, được ghi vào nhật ký đăng nhập trong quản lý log.

### Khóa và quyền
- Mỗi phương thức cần: client ID và secret (OAuth), chứng chỉ của IdP (SAML), người dùng bind và mật khẩu (LDAP). Các giá trị này được tạo trên màn hình quản trị của dịch vụ khác theo các bước trong trang của từng phương thức.
- Người dùng được màn hình cài đặt đăng nhập là quản trị viên hệ thống.

## Cách quản lý cài đặt đăng nhập
1. Đăng nhập bằng quản trị viên hệ thống, mở "Cài đặt quản trị" → "Cài đặt đăng nhập" ở menu bên trái (URL là `http(s)://(URL của Exment)/login_setting`).
2. Bấm [+ Tạo mới] ở góc trên bên phải.
3. Ở "Loại đăng nhập", chọn một trong "Xác thực OAuth", "Xác thực SAML", "Xác thực LDAP". Sau khi lưu thì không đổi được.
4. Ở "Tên hiển thị của cài đặt đăng nhập", nhập tên để phân biệt trong danh sách.
5. Nhập các mục của từng phương thức (provider, client ID, chứng chỉ, máy chủ, v.v.). Nội dung cần nhập vui lòng xem trang của từng phương thức.
    - [Đăng nhập một lần (OAuth)](/vi/login_oauth)
    - [Đăng nhập một lần (SAML)](/vi/login_saml)
    - [Cài đặt đăng nhập (LDAP)](/vi/login_ldap)
6. Thiết lập "Cài đặt người dùng".

    | Mục | Nội dung |
    | --- | --- |
    | Cột tìm kiếm tài khoản | Cột của người dùng Exment để đối chiếu với giá trị nhận từ provider. Chọn từ các cột duy nhất của bảng người dùng (địa chỉ email, mã người dùng, v.v.). Mặc định là địa chỉ email |
    | Tạo người dùng mới | YES: khi người dùng chưa có trong Exment đăng nhập, tạo người dùng. NO: cần tạo người dùng trong Exment trước |
    | Cài đặt nhóm vai trò | Hiện khi "Tạo người dùng mới" là YES. Nhóm vai trò đặt sẵn cho người dùng mới tạo |
    | Cập nhật thông tin người dùng | YES: mỗi lần đăng nhập, cập nhật thông tin người dùng Exment bằng giá trị của provider |

7. Ở "Cài đặt nút đăng nhập", đặt tên và màu của nút hiện trên màn hình đăng nhập (OAuth, SAML).
8. Bấm [Gửi] để lưu. Lúc này cài đặt chưa có hiệu lực.
9. Bấm [Kiểm tra đăng nhập] ở góc trên bên phải màn hình chỉnh sửa, và xác nhận đăng nhập được.
10. Bấm [Kích hoạt] thì cài đặt dùng được trên màn hình đăng nhập.

> ※URL này là của thiết lập tiêu chuẩn không có "/admin" (trang cài mới từ v7.2.1 trở đi). Nếu `ADMIN_ROUTE_PREFIX` trong `.env` có giá trị (trang cài ở phiên bản trước là "admin"), hãy thêm giá trị đó vào sau URL của trang (ví dụ: `http(s)://(URL của Exment)/admin/login_setting`). Chi tiết vui lòng xem [Thay đổi hoặc xóa "admin" trong URL](/vi/additional_prefix).

- Ở v7.0 trở về trước, hãy thêm "Cài đặt đăng nhập" vào menu.  
Mở trang "Cài đặt quản trị" > "Menu" rồi chọn loại menu "Menu hệ thống". "Cài đặt đăng nhập" sẽ hiện ở mục đối tượng, hãy chọn rồi lưu.  
※Ở v7.0 trở về trước, với thiết lập mặc định, "Cài đặt đăng nhập" không hiện trên menu.

![Danh sách cài đặt đăng nhập](../img/login/login_setting4.png)  
  

### Cài đặt SSO
Đây là cài đặt chung của toàn bộ SSO. Có trong "Cài đặt chi tiết" của màn hình "Cài đặt đăng nhập".  
※Chỉ hiện khi có ít nhất 1 SSO đang được bật.

#### Hiển thị đăng nhập mặc định
Đặt thành YES thì form đăng nhập bằng ID và mật khẩu của Exment, cùng nút đăng nhập, hiện ra.  
※Khi chỉ muốn cho đăng nhập bằng SAML hoặc OAuth, hãy đặt NO. Form đăng nhập mặc định, nơi nhập ID người dùng và mật khẩu, sẽ không hiện nữa.

![Màn hình đăng nhập SSO](../img/quickstart/sso1.png)


#### Chuyển hướng đến đăng nhập SSO
Đặt thành YES thì khi người dùng mở màn hình đăng nhập, hệ thống không hiện trang đăng nhập của Exment mà chuyển thẳng sang trang đăng nhập SSO.  
※Mục này chỉ hiện khi "Hiển thị đăng nhập mặc định" là NO. Có hiệu lực khi tổng số provider SAML và OAuth chỉ là 1.

#### Tên miền được phép đăng nhập
Nhập khi muốn giới hạn các tên miền được phép đăng nhập. Khi có nhiều tên miền, hãy nhập mỗi tên miền trên một dòng.  
Khi người dùng không thuộc các tên miền đã nhập đăng nhập, lỗi sẽ hiện ra.  

Ví dụ: để chỉ cho phép tài khoản `example.co.jp` của công ty, nhập `example.co.jp`.


### Vô hiệu hóa cài đặt đăng nhập SSO
Nếu vì lý do nào đó muốn buộc tắt cài đặt đăng nhập SSO, hãy làm thiết lập sau.  
Dùng khi, chẳng hạn, cài đặt SSO bị sai và không ai đăng nhập được.

- Mở tệp ".env" ở thư mục của dự án rồi thêm như sau.  
※Cách sửa tệp thiết lập vui lòng xem [Danh sách giá trị thiết lập](/vi/config).

~~~
EXMENT_CUSTOM_LOGIN_DISABLED=true
~~~

- Chạy `php artisan config:cache` trong thư mục của Exment. Trước khi chạy, thay đổi sẽ không có hiệu lực. Xem chi tiết ở [Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi).

Khi làm thiết lập này, form đăng nhập thông thường bằng ID và mật khẩu hiện ra trên màn hình đăng nhập. Sửa xong thì hãy xóa dòng này và chạy lại `php artisan config:cache`.

Nếu bạn không có mật khẩu Exment, hãy tạo bằng lệnh sau trên máy chủ (`--random=1` tự động tạo mật khẩu).

~~~
php artisan exment:resetpassword --user_code=(mã người dùng) --random=1
~~~


### Về việc kiểm tra dữ liệu (validation) khi đăng nhập SSO
Khi đăng nhập bằng SSO, thông tin người dùng nhận từ provider (sau đây gọi là "người dùng provider") được kiểm tra (validation) theo các quy tắc sau.  

- Khi thông tin của cột là "Bắt buộc" trong bảng người dùng không có trong người dùng provider, sẽ có lỗi.
- Khi trong cài đặt SSO, "Tạo người dùng mới" là YES và đây là lần đầu đăng nhập vào Exment, hệ thống kiểm tra theo cài đặt của bảng người dùng trong Exment (cài đặt ký tự được phép, độ dài chuỗi, v.v.).
- Khi trong cài đặt SSO, "Cập nhật thông tin người dùng" là YES và người đăng nhập là người dùng đã đăng ký trong Exment, hệ thống cũng kiểm tra theo cài đặt của bảng người dùng trong Exment (cài đặt ký tự được phép, độ dài chuỗi, v.v.).

Khi có lỗi, nguyên nhân được hiện trên màn hình. Nguyên nhân cũng được ghi ra tệp log.


### Khác
- Khi đã cập nhật từ phiên bản thấp hơn v3.3.0 lên v3.3.0 trở lên, nếu đăng nhập bằng provider có mã người dùng chứa "dấu chấm (.)" thì có thể bị lỗi.  
Khi đó, hãy sửa như sau.
    - Ở "Cài đặt cột tùy chỉnh" của bảng "Người dùng", mở màn hình chỉnh sửa cột "Mã người dùng".
    - Ở tùy chọn "Ký tự được phép", đánh dấu "." (dấu chấm) rồi lưu.


- Với thiết lập lúc đầu, dù đóng trình duyệt khi đang đăng nhập, trạng thái đăng nhập vẫn tiếp tục cho đến khi qua một khoảng thời gian nhất định (120 phút).  
Bạn đặt được để tự động đăng xuất khi đóng trình duyệt. Hãy mở tệp ".env" rồi thêm như sau.  
※Cách sửa tệp thiết lập vui lòng xem [Danh sách giá trị thiết lập](/vi/config).

~~~
EXMENT_SESSION_EXPIRE_ON_CLOSE=true
~~~

- Ghi xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).

## Sự cố thường gặp
| Triệu chứng | Cần kiểm tra |
| --- | --- |
| Nút SSO không hiện trên màn hình đăng nhập | Đã bấm [Kích hoạt] chưa. "Kích hoạt" trong danh sách có phải YES không |
| Hiện "Chưa thiết lập thư viện để thực thi (phương thức)" | Các bước `composer require` trong trang của từng phương thức ([SAML](/vi/login_saml), [LDAP](/vi/login_ldap), [OAuth](/vi/login_oauth)) |
| Đã đăng nhập ở provider nhưng Exment báo lỗi | "Tạo người dùng mới" là NO và người dùng chưa có trong Exment. Hoặc chưa đáp ứng các quy tắc trong [Về việc kiểm tra dữ liệu (validation) khi đăng nhập SSO](/vi/login_sso) |
| Tài khoản của công ty khác cũng đăng nhập được | Thiết lập [Tên miền được phép đăng nhập](/vi/login_sso) |
| Cài đặt SSO bị sai và không ai đăng nhập được | [Vô hiệu hóa cài đặt đăng nhập SSO](/vi/login_sso) |
| Không bật được LDAP thứ 2 | Chỉ bật được 1 LDAP. Hãy tắt LDAP khác trước |

## Trang tiếp theo
- [Đăng nhập một lần (OAuth)](/vi/login_oauth)
- [Đăng nhập một lần (SAML)](/vi/login_saml)
- [Cài đặt đăng nhập (LDAP)](/vi/login_ldap)
- [Cài đặt hệ thống xác thực hai bước](/vi/login_2factor_setting)
