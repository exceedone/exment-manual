# Thiết lập gửi email
Đây là thiết lập để gửi email từ Exment, và các bước gửi email thử sau khi thiết lập.  
Trang này dành cho quản trị viên hệ thống. Cần thiết lập này để gửi thông báo, mã xác thực hai yếu tố, email đặt lại mật khẩu và các email khác.

Có 2 bước sau.

1. Thiết lập cách gửi email (thông thường, bạn nhập thiết lập SMTP trên màn hình Cài đặt hệ thống)
2. Gửi email thử để kiểm tra xem email có đến không

> ※Các vấn đề về chức năng gửi email như "email không đến" hay "email bị xếp vào thư rác" phụ thuộc phần lớn vào từng máy chủ và môi trường, nên chúng tôi xin phép không nhận các câu hỏi về những vấn đề này.  

## Tổng quan
- Exment có khi gửi email từ hệ thống.  
Ví dụ:
    - Thông báo cập nhật dữ liệu
    - Xác thực hai yếu tố
    - Đặt lại mật khẩu

- Để gửi email, cần các thiết lập như SMTP.

- Có 2 cách thiết lập.
    - [Thiết lập từ màn hình (mặc định)](/vi/mailsend_setting?id=cách-thiết-lập-thiết-lập-từ-màn-hình) :   
    Nhập thiết lập SMTP trên màn hình Cài đặt hệ thống. Khi gửi email bằng SMTP thông thường thì dùng cách này.
    
    - [Thiết lập bằng tệp config hoặc tệp env](/vi/mailsend_setting?id=cách-thiết-lập-thiết-lập-bằng-tệp-config-hoặc-tệp-env):  
    Dùng khi gửi email bằng cách không phải SMTP, như Amazon SES. Bạn sửa tệp thiết lập trên máy chủ hoặc dùng composer. ※Dành cho người dùng nâng cao.

<figure class="dg" data-dg="mail_choose" role="group" aria-label="Cách chọn phương pháp gửi email">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>Máy chủ email thông thường (SMTP)</b><span class="dg-chips"><span>Thường dùng</span></span><small>Nhập trên màn hình Cài đặt hệ thống</small><small>Tên máy chủ, cổng, tên người dùng, mật khẩu</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-key"></i><div class="dg-t"><b>Microsoft 365, Google</b><small>OAuth 2.0, không dùng mật khẩu</small><small>Bật trong phần quản lý tính năng, rồi cài đặt trên màn hình</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES, v.v.</b><span class="dg-chips"><span>Cho người dùng nâng cao</span></span><small>Cách không phải SMTP</small><small>Thiết lập trong .env trên máy chủ</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Gửi email thử</b><small>Kiểm tra email có đến không</small></div></div>
</div>
<figcaption>Chọn một cách phù hợp với dịch vụ email bạn dùng. Cách nào cũng kiểm tra bằng email thử ở cuối</figcaption>
</figure>

### Cách thiết lập-Thiết lập từ màn hình
- Quản trị viên hệ thống mở màn hình Cài đặt hệ thống.

- Nhập các thiết lập dưới đây.
![Màn hình Cài đặt hệ thống](../img/system_setting/system_setting_mail.png)  

- Mở "Cài đặt: Hệ thống" → "Cài đặt hệ thống", rồi dùng nút ở góc trên bên phải để chuyển sang [Cài đặt chi tiết]. Ở mục "Cài đặt email hệ thống", nhập các mục sau rồi bấm [Lưu] ở cuối màn hình.

| Mục | Nội dung nhập | Ví dụ |
| --- | --- | --- |
| Tên máy chủ | Tên của máy chủ SMTP | `smtp.example.com` |
| Cổng | Cổng của SMTP | `587` (STARTTLS), `465` (SSL) |
| Định dạng mã hóa | Loại mã hóa, nhập bằng chữ thường | `tls`, `ssl` |
| Tên người dùng, Mật khẩu | Tài khoản dùng để xác thực SMTP | `info@example.com` |
| Địa chỉ gửi | Địa chỉ dùng làm người gửi (From) | `info@example.com` |
| Tên hiển thị của người gửi | Tên mà người nhận nhìn thấy. Nếu [mẫu thông báo](/vi/mail) có tên hiển thị thì tên đó được ưu tiên | `Business System` |
| Loại nội dung email | "HTML" hoặc văn bản | HTML |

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

- Chạy `php artisan config:cache` trong thư mục của Exment. Trước khi chạy, thay đổi sẽ không có hiệu lực. Xem chi tiết ở [Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi).

## Gửi bằng OAuth 2.0 (Microsoft 365, Google)
※Chức năng này dùng được từ Exment v7.3.0.

Microsoft 365 đang ngừng xác thực cơ bản SMTP (đăng nhập bằng tên người dùng và mật khẩu). Với OAuth 2.0 (SMTP XOAUTH2), có thể gửi email từ Microsoft 365 hoặc Google Workspace (Gmail) mà không cần mật khẩu.

### Bật chức năng
1. Quản trị viên hệ thống bật "Xác thực OAuth cho mail (Microsoft 365, Google)" trong [Quản lý tính năng](/vi/feature).
2. Ở mục "Cài đặt email hệ thống" của cài đặt hệ thống, nhập các giá trị sau. Có thể để trống mật khẩu.

| Mục | Microsoft 365 | Google |
|---|---|---|
| Tên máy chủ | smtp.office365.com | smtp.gmail.com |
| Cổng | 587 | 587 |
| Định dạng mã hóa | tls | tls |
| Tên người dùng | Địa chỉ của hộp thư gửi đi | Địa chỉ Gmail / Workspace gửi đi |
| Địa chỉ gửi | Cùng địa chỉ với tên người dùng | Cùng địa chỉ với tên người dùng |

Nếu không nhập tên máy chủ và cổng, các giá trị ở trên được dùng.

3. Mở "Xác thực OAuth cho mail" từ menu của các trang cài đặt hệ thống, rồi thiết lập như sau.

### Microsoft 365
Email được gửi bằng thông tin xác thực của ứng dụng (client credentials). Phạm vi (scope) là `https://outlook.office365.com/.default` (SMTP.SendAsApp).

1. Trong [Microsoft Entra admin center](https://entra.microsoft.com/), mở "App registrations" > "New registration" rồi đăng ký một ứng dụng (không cần URI chuyển hướng). Ghi lại "Application (client) ID" và "Directory (tenant) ID".
2. Trong "Certificates & secrets", tạo client secret và ghi lại "Value" (giá trị này không hiển thị lại; hãy tạo cái mới trước khi hết hạn).
3. Trong "API permissions" > "Add a permission" > "APIs my organization uses" > "Office 365 Exchange Online" > "Application permissions", thêm "SMTP.SendAsApp", rồi bấm "Grant admin consent".
4. Trong Exchange Online PowerShell, cho phép ứng dụng gửi thay hộp thư đó (dùng "Object ID" của ứng dụng hiển thị trong "Enterprise applications").

```powershell
Connect-ExchangeOnline
New-ServicePrincipal -AppId <Application (client) ID> -ObjectId <Object ID của enterprise application>
Add-MailboxPermission -Identity "<hộp thư gửi đi>" -User <Object ID của enterprise application> -AccessRights FullAccess
# Khi xác thực SMTP của hộp thư đang tắt
Set-CASMailbox -Identity "<hộp thư gửi đi>" -SmtpClientAuthenticationDisabled $false
```

5. Trong "Xác thực OAuth cho mail" của Exment, chọn "Microsoft 365 (thông tin xác thực ứng dụng)", nhập ID tenant, Client ID và Client secret, rồi lưu.
6. Gửi [email thử](/vi/mailsend_setting?id=gửi-email-thử-nghiệm) để kiểm tra.

Vui lòng xem thêm trang của Microsoft "[Authenticate an IMAP, POP or SMTP connection using OAuth](https://learn.microsoft.com/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)" (tiếng Anh).

### Google
Hộp thư gửi đi được "kết nối" một lần trên màn hình. Exment lưu refresh token đã mã hóa, và lấy access token khi gửi. Phạm vi (scope) là `https://mail.google.com/`.

1. Trong [Google Cloud console](https://console.cloud.google.com/), tạo một dự án và thiết lập "OAuth consent screen". Với Google Workspace, loại người dùng "Internal" là đơn giản nhất.
Nếu để "External" ở trạng thái "Testing", refresh token sẽ hết hạn sau 7 ngày. Hãy đổi thành "In production".
2. Trong "Credentials" > "Create credentials" > "OAuth client ID", tạo loại "Web application". Ở "Authorized redirect URI", sao chép và nhập đúng URI hiển thị trên trang "Xác thực OAuth cho mail" của Exment (với cài đặt mặc định là `https://(URL của Exment)/mail_oauth_setting/google/callback`; với [trang có "admin" trong URL](/vi/additional_prefix) là `https://(URL của Exment)/admin/mail_oauth_setting/google/callback`). Ghi lại Client ID và Client secret.
3. Trong "Xác thực OAuth cho mail" của Exment, chọn "Google (Workspace / Gmail)", nhập Client ID và Client secret, rồi lưu.
4. Bấm "Kết nối với Google", đăng nhập Google bằng hộp thư gửi đi (tên người dùng trong cài đặt hệ thống) rồi cho phép. Khi hiện "Đã kết nối hộp thư" là xong.
5. Gửi [email thử](/vi/mailsend_setting?id=gửi-email-thử-nghiệm) để kiểm tra.

### Khi không lấy được token
- Access token được giữ lại và dùng lại cho đến 1 phút trước khi hết hạn.
- Khi không lấy được token, việc gửi email thất bại ([Khi gửi bị lỗi](/vi/mailsend_setting?id=khi-gửi-bị-lỗi)), và quản trị viên hệ thống được báo bằng chuông trên màn hình (mỗi giờ một lần), kèm mã lỗi và mô tả do Microsoft hoặc Google trả về.
- Nguyên nhân thường gặp: client secret đã hết hạn (Microsoft 365), chưa có sự đồng ý của quản trị viên hoặc quyền đối với hộp thư (Microsoft 365), refresh token bị thu hồi hoặc hết hạn (Google: hãy bấm lại "Kết nối với Google").

## Thiết lập bản ghi SPF
- Khi email đã gửi bị coi là thư rác, phần lớn là do thiết lập "bản ghi SPF" của tên miền chưa đủ. Hãy đăng ký bản ghi SPF trong thiết lập của tên miền.  
Nếu thiết lập cả DKIM và DMARC, email sẽ đến nơi chắc chắn hơn.  
[Tham khảo 1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[Tham khảo 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)  


## Gửi email thử nghiệm
- Với thiết lập ở trên, bạn gửi được email thử.  
Gửi được từ màn hình hoặc bằng lệnh.

<figure class="dg" data-dg="mail_test" role="group" aria-label="Những điều cần kiểm tra trước khi gửi email thử">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Cổng và định dạng mã hóa khớp nhau</b><span class="dg-chips"><span>Nên</span></span><small>587 thì dùng tls</small><small>465 thì dùng ssl</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Cổng và định dạng mã hóa không khớp nhau</b><span class="dg-chips"><span>Không nên</span></span><small>Ví dụ: 587 nhưng lại dùng ssl. Email thử có thể bị lỗi</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Lưu rồi mới gửi email thử</b><span class="dg-chips"><span>Nên</span></span><small>Email được gửi bằng thiết lập đã lưu</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Gửi email thử khi chưa lưu</b><span class="dg-chips"><span>Không nên</span></span><small>Thiết lập chưa lưu sẽ không được dùng</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Không báo lỗi nhưng email không đến</b><small>Kiểm tra thư mục thư rác và bản ghi SPF của tên miền</small></div></div>
</div>
<figcaption>Khi email thử không thành công, hãy kiểm tra 3 điểm này trước</figcaption>
</figure>

### Thực hiện từ màn hình
- Quản trị viên hệ thống mở màn hình Cài đặt hệ thống.

- Nhập địa chỉ nhận vào mục "Địa chỉ nhận email thử" rồi bấm [Gửi email thử].

![Màn hình Cài đặt hệ thống](../img/system_setting/system_setting_mail_testmail-b.png)  

※Trước đó, cần lưu "Cài đặt email hệ thống" ở phía trên của trang. Hãy lưu một lần rồi mới gửi email thử.


### Thực hiện bằng lệnh
- Ở thư mục gốc của dự án, hãy chạy lệnh sau.

~~~
php artisan exment:notifytest --to=(địa chỉ nhận email)
~~~

### Khi gửi bị lỗi
- Log lỗi được ghi ra "storage/logs/laravel.log", vui lòng kiểm tra.

## Các vấn đề thường gặp
| Vấn đề | Nơi cần kiểm tra |
| --- | --- |
| Email thử bị lỗi | Tên máy chủ, cổng và định dạng mã hóa có khớp nhau không (587 với `tls`, 465 với `ssl`)? Máy chủ có kết nối được đến cổng SMTP không? |
| Không có lỗi nhưng không nhận được email | `MAIL_MAILER` trong `.env` có khác `log` không? Thư mục thư rác. Bản ghi SPF |
| Đổi cài đặt trên màn hình nhưng cách gửi email không đổi | Trong `.env` có `EXMENT_MAIL_SETTING_ENV_FORCE=true` không? |
| Đã cài đặt thông báo nhưng không có email nào được gửi | Thông báo theo ngày cần có [Task schedule](/vi/additional_task_schedule). Nếu dùng queue, queue worker có đang chạy không? ([Thực hiện trễ xử lý thông báo](/vi/additional_queue)) |

## Trang tiếp theo
- [Thiết lập thông báo / gửi email](/vi/notify)
- [Mẫu thông báo](/vi/mail)
