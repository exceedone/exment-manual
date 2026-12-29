# Xác thực hai yếu tố
Đây là cách đăng nhập vào Exment bằng xác thực hai yếu tố.  
Thiết lập để dùng được xác thực hai yếu tố do quản trị viên làm ([Thiết lập xác thực hai yếu tố](/vi/login_2factor_setting)).

## Các phương thức xác thực hai yếu tố
Hiện có 2 phương thức xác thực hai yếu tố dùng được.  
Đang dùng phương thức nào thì vui lòng hỏi quản trị viên.

##### Email
Sau khi đăng nhập bằng ID/mật khẩu, email có mã xác thực được gửi đến địa chỉ email đã đăng ký.  
Nhập mã xác thực đó vào màn hình là đăng nhập xong.

##### Google Authenticator
Sau khi đăng nhập bằng ID/mật khẩu, xác thực hai yếu tố được thực hiện bằng Google Authenticator.

### Quy trình xác thực hai yếu tố (Email)

- Trên màn hình đăng nhập, nhập ID/mật khẩu rồi bấm nút [Đăng nhập].
![Màn hình thiết lập hệ thống](../img/login/login_2factor11.png)  

- Màn hình chuyển sang màn hình xác thực hai yếu tố, và ô nhập mã xác thực hiện ra.
![Màn hình thiết lập hệ thống](../img/login/login_2factor12.png)  

- Mã xác thực được gửi đến địa chỉ email của người dùng đã đăng nhập, hãy kiểm tra.
![Màn hình thiết lập hệ thống](../img/login/login_2factor13.png)  

### Quy trình xác thực hai yếu tố (Google Authenticator)

- Trên màn hình đăng nhập, nhập ID/mật khẩu rồi bấm nút [Đăng nhập].
![Màn hình thiết lập hệ thống](../img/login/login_2factor11.png)  

- Màn hình chuyển sang màn hình xác thực hai yếu tố, và ô nhập mã xác thực hiện ra.
![Màn hình thiết lập hệ thống](../img/login/login_2factor15.png)  

- Khi đăng nhập lần đầu, trước tiên cần thiết lập Google Authenticator.  
Khi bấm nút [Gửi], email để đăng ký Google Authenticator được gửi đến địa chỉ email đã đăng ký.
![Màn hình thiết lập hệ thống](../img/login/login_2factor5.png)  

- URL để đăng ký Google Authenticator được gửi đến địa chỉ email của người dùng đã đăng nhập, hãy bấm vào.  
![Màn hình thiết lập hệ thống](../img/login/login_2factor6.png)  

- Khi bấm URL, màn hình chuyển sang màn hình cài đặt ứng dụng xác thực hai yếu tố. Hãy làm step 1 đến 3.  
Khi nhập đúng mã xác thực rồi gửi, việc đăng nhập bằng xác thực hai yếu tố hoàn tất.

![Màn hình thiết lập hệ thống](../img/login/login_2factor7.png)  

> Trong xác thực hai yếu tố, nếu nhập sai mã xác thực quá một số lần nhất định, việc đăng nhập từ kết nối đã xác thực đó sẽ bị chặn. Xin lưu ý.

## Khi bạn đổi hoặc làm mất điện thoại
- **Đổi điện thoại hoặc đã xóa ứng dụng:** trên màn hình mã xác thực, bấm "Gửi lại email đăng ký xác thực hai yếu tố Google.". Mở liên kết trong email và quét mã QR bằng điện thoại mới. Điện thoại cũ vẫn hiển thị cùng mã xác thực, vì vậy hãy xóa mục đăng ký còn lại trên điện thoại cũ.
- **Điện thoại bị mất hoặc bị trộm:** hãy liên hệ ngay với quản trị viên. Dành cho quản trị viên: [cách đăng ký lại](/vi/login_2factor_setting?id=reset-phone).
