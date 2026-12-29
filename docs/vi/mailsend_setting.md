# Thiết lập gửi email
Đây là thiết lập để gửi email từ Exment, và các bước gửi email thử sau khi thiết lập.  

Có 2 bước sau.

1. Thiết lập cách gửi email (thông thường, bạn nhập thiết lập SMTP trên màn hình thiết lập hệ thống)
2. Gửi email thử để kiểm tra xem email có đến không

> ※Các vấn đề về chức năng gửi email như "email không đến" hay "email bị xếp vào thư rác" phụ thuộc phần lớn vào từng máy chủ và môi trường, nên chúng tôi xin phép không nhận các câu hỏi về những vấn đề này.  

## Tổng quan
- Exment có khi gửi email từ hệ thống.  
Ví dụ:
    - Thông báo cập nhật dữ liệu
    - Xác thực hai yếu tố

- Để gửi email, cần các thiết lập như SMTP.

- Có 2 cách thiết lập.
    - [Thiết lập từ màn hình (mặc định)](/vi/mailsend_setting?id=cách-thiết-lập-thiết-lập-từ-màn-hình) :   
    Nhập thiết lập SMTP trên màn hình thiết lập hệ thống. Khi gửi email bằng SMTP thông thường thì dùng cách này.
    
    - [Thiết lập bằng tệp config hoặc tệp env](/vi/mailsend_setting?id=cách-thiết-lập-thiết-lập-bằng-tệp-config-hoặc-tệp-env):  
    Dùng khi gửi email bằng cách không phải SMTP, như Amazon SES. Bạn sửa tệp thiết lập trên máy chủ hoặc dùng composer. ※Dành cho người dùng nâng cao.

<figure class="dg" data-dg="mail_choose" role="group" aria-label="Cách chọn phương pháp gửi email">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>Máy chủ email thông thường (SMTP)</b><span class="dg-chips"><span>Thường dùng</span></span><small>Nhập trên màn hình thiết lập hệ thống</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES, v.v.</b><span class="dg-chips"><span>Cho người dùng nâng cao</span></span><small>Cách không phải SMTP</small><small>Thiết lập trong .env trên máy chủ</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Gửi email thử</b><small>Kiểm tra email có đến không</small></div></div>
</div>
<figcaption>Chọn một cách phù hợp với dịch vụ email bạn dùng. Cách nào cũng kiểm tra bằng email thử ở cuối</figcaption>
</figure>

### Cách thiết lập-Thiết lập từ màn hình
- Quản trị viên hệ thống mở màn hình thiết lập hệ thống.

- Nhập các thiết lập dưới đây.
![Màn hình thiết lập hệ thống](../img/system_setting/system_setting_mail.png)  

- Khi nhập "Tên máy chủ" rồi lưu, Exment dùng thiết lập trên màn hình để gửi email bằng SMTP.  
Dù "MAIL_MAILER" trong ".env" vẫn là giá trị ban đầu của Laravel, "log" (thiết lập không gửi email mà ghi ra log), Exment vẫn gửi bằng SMTP.  
※Khi "MAIL_MAILER" trong ".env" được đặt khác "log" (sendmail, ses, v.v.), cách gửi đó được dùng.  
※Khi trong ".env" có đặt "EXMENT_MAIL_SETTING_ENV_FORCE=true", thiết lập trên màn hình không được dùng. Chi tiết vui lòng xem [Thiết lập bằng tệp config hoặc tệp env](/vi/mailsend_setting?id=cách-thiết-lập-thiết-lập-bằng-tệp-config-hoặc-tệp-env).

※Ví dụ thiết lập SMTP (với Xserver): [tại đây](https://www.xserver.ne.jp/manual/man_mail_setting.php)  

※Ví dụ thiết lập SMTP (với Sakura Internet): [tại đây](https://help.sakura.ad.jp/mail/2133/)  


### Cách thiết lập-Thiết lập bằng tệp config hoặc tệp env
Thông thường, Exment gửi email bằng các giá trị đã đăng ký ở "Cài đặt hệ thống" trên màn hình.  
Khi muốn gửi email bằng cách không phải SMTP, như Amazon SES, bạn dùng được cách tiêu chuẩn của Laravel (ghi thiết lập vào tệp ".env").  
Khi dùng cách này, hãy làm các thiết lập sau. ※Dành cho người dùng nâng cao.


- Mở tệp .env rồi nhập giá trị thiết lập sau.

~~~
EXMENT_MAIL_SETTING_ENV_FORCE=true
~~~

- Sau đó, hãy thiết lập driver gửi email của Laravel.

- Chúng tôi khuyên bạn nhập thêm các thiết lập sau vào .env.

~~~
MAIL_FROM_ADDRESS=(địa chỉ người gửi)
MAIL_FROM_NAME=(tên hiển thị của người gửi)
~~~

## Thiết lập bản ghi SPF
- Khi email đã gửi bị coi là thư rác, phần lớn là do thiết lập "bản ghi SPF" của tên miền chưa đủ. Hãy đăng ký bản ghi SPF trong thiết lập của tên miền.  
[Tham khảo 1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[Tham khảo 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)  


## Gửi email thử nghiệm
- Với thiết lập ở trên, bạn gửi được email thử.  
Gửi được từ màn hình hoặc bằng lệnh.

<figure class="dg" data-dg="mail_test" role="group" aria-label="Những điều cần kiểm tra trước khi gửi email thử">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Lưu rồi mới gửi email thử</b><span class="dg-chips"><span>Nên</span></span><small>Email được gửi bằng thiết lập đã lưu</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Gửi email thử khi chưa lưu</b><span class="dg-chips"><span>Không nên</span></span><small>Thiết lập chưa lưu sẽ không được dùng</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Không báo lỗi nhưng email không đến</b><small>Kiểm tra thư mục thư rác và bản ghi SPF của tên miền</small></div></div>
</div>
<figcaption>Khi email thử không thành công, hãy kiểm tra 2 điểm này trước</figcaption>
</figure>

### Thực hiện từ màn hình
- Quản trị viên hệ thống mở màn hình thiết lập hệ thống.

- Nhập địa chỉ nhận vào mục "Gửi email thử" rồi bấm [Gửi email thử].

![Màn hình thiết lập hệ thống](../img/system_setting/system_setting_mail_testmail.png)  

※Trước đó, cần lưu "Cài đặt email hệ thống" ở phía trên của trang. Hãy lưu một lần rồi mới gửi email thử.


### Thực hiện bằng lệnh
- Ở thư mục gốc của dự án, hãy chạy lệnh sau.

~~~
php artisan exment:notifytest --to=(địa chỉ nhận email)
~~~

### Khi gửi bị lỗi
- Log lỗi được ghi ra "storage/logs/laravel.log", vui lòng kiểm tra.
