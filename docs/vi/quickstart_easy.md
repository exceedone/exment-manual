# Các bước cài đặt (cài đặt đơn giản)
Đây là các bước đặt tệp zip rồi cài đặt Exment theo hướng dẫn trên màn hình.  

Có 3 bước sau.

1. Chuẩn bị máy chủ
2. Tải tệp zip về và giải nén trên máy chủ
3. Mở Exment bằng trình duyệt và cài đặt theo hướng dẫn trên màn hình

> ※Nếu cài đặt thủ công hoặc cài đặt một phiên bản chỉ định, vui lòng xem [Cài đặt thủ công](/vi/quickstart_manual).

## Lưu ý
- Nếu có lỗi khi cài đặt, vui lòng xem [Xử lý sự cố](/vi/troubleshooting).
- <span class="red bold">※Chúng tôi không nhận các câu hỏi riêng về các bước cài đặt và xây dựng máy chủ. Nếu cần hỗ trợ riêng, vui lòng dùng dịch vụ hỗ trợ có trả phí.</span>

## Xây dựng máy chủ
Nếu chưa chuẩn bị máy chủ Web và máy chủ cơ sở dữ liệu, hãy chuẩn bị trước.  
Các bước vui lòng xem [Thiết lập máy chủ](/vi/server).


## Thiết lập ứng dụng Exment
Khi đã chuẩn bị xong máy chủ, bạn đặt ứng dụng Exment vào.

### Tải và giải nén tệp zip
<script>
        // Chạy khi mở màn hình
        window.addEventListener('load', (event) => {
        var link = document.getElementById('link');
        // Lấy giá trị thuộc tính href của phần tử a
        var oldHref = link.getAttribute('href');
        // Đặt thời gian hiện tại (yyyyMMddHHmmss)
        function formatDate (date, format) {
        format = format.replace(/yyyy/g, date.getFullYear());
        format = format.replace(/MM/g, ('0' + (date.getMonth() + 1)).slice(-2));
        format = format.replace(/dd/g, ('0' + date.getDate()).slice(-2));
        format = format.replace(/HH/g, ('0' + date.getHours()).slice(-2));
        format = format.replace(/mm/g, ('0' + date.getMinutes()).slice(-2));
        format = format.replace(/ss/g, ('0' + date.getSeconds()).slice(-2));
        return format;
        };
        var date = new Date
        // Dùng replace để thay oldHref bằng giá trị mới
        var newHref = oldHref.replace(oldHref, 'https://exment.net/downloads/ja/exment.zip?ver='+ formatDate(date,'yyyyMMddHHmmss'));
        // Đặt giá trị đã thay vào thuộc tính href của phần tử a
        link.setAttribute('href', newHref);
      });
</script>

- Tải tệp zip từ liên kết sau.  
<a id="link" href="https://exment.net/downloads/ja/exment.zip" target="_blank">[Tệp zip Exment (phiên bản mới nhất)]</a>  
Số phiên bản và ngày phát hành của bản mới nhất, cùng tệp zip, SHA-256 và phiên bản PHP tương ứng của từng phiên bản, có ở [trang tải về](https://exment.net/download/) (ở đó bạn cũng kiểm tra được tệp đã tải có bị hỏng không).            
  
- Nếu nhất định phải dùng PHP7.4, hãy tải từ liên kết sau. Phiên bản này nằm ngoài phạm vi hỗ trợ, liên hệ, Github issue, v.v. Ngoài ra, nó có thể bị xóa mà không báo trước.  
<a href="https://exment.net/downloads/ja/exment_v4_4_2.zip" target="_blank">[Tệp zip Exment (phiên bản cuối cùng chạy được trên PHP 7.4: v4.4.2)]</a>


- Giải nén tệp zip vào nơi PHP chạy được.  
Ví dụ 1 (XAMPP Windows): C:\xampp\local\exment  
Ví dụ 2 (XAMPP Mac): /Applications/XAMPP/local/exment  
Ví dụ 3 (XServer): $HOME/domain.com.foobar/exment/  
  
- <span class="red bold">Đừng đặt nguyên tệp zip vào ngay dưới thư mục công khai của máy chủ (ví dụ với linux: /var/www/html). Tệp thiết lập có ghi thiết lập cơ sở dữ liệu, mật khẩu email, v.v. sẽ bị nhìn thấy từ bên ngoài, dẫn đến rò rỉ thông tin nghiêm trọng.</span>  
- **Khi cài mới 7.1, 7.0 hoặc 6.2**, trước khi mở màn hình cài đặt, hãy chạy lệnh sau một lần trong thư mục đã giải nén để tạo khóa (APP_KEY) riêng cho trang này.

    ~~~
    php artisan key:generate --force
    ~~~

    - Ở các phiên bản này, khóa không được tạo tự động khi `APP_ENV` trong `.env` là `production`, hoặc khi cài bằng `php artisan exment:install` mà không dùng màn hình. Từ 7.2 trở đi, khóa được tạo tự động.
    - Trong lúc cài đặt trên màn hình, hãy để `APP_ENV` là `local` (giá trị có sẵn trong zip). Nếu là `production`, việc cài đặt không kết thúc: màn hình cuối hiện lại mà không báo lỗi. Cài xong mới đổi thành `production`. Trên máy chủ không dùng được lệnh cũng vậy: khi là `local`, màn hình sẽ tạo khóa.
    - **Không chạy lệnh này trên trang đã có dữ liệu.** Màn hình không báo lỗi, nhưng các giá trị đã lưu ở dạng mã hóa, như mật khẩu mail, sẽ không đọc được nữa. Luôn sao chép `.env` trước khi đổi khóa ([Cách giữ bí mật](/vi/secrets)).


## Cài đặt dữ liệu ban đầu
Cài đặt Exment theo hướng dẫn trên màn hình.  
Sau khi bấm "Thực hiện cài đặt", màn hình "Đang cài đặt" hiển thị tiến độ sẽ hiện ra (từ v7.3.0 trở đi).  
※Khi bấm "Đặt lại" ở mỗi màn hình thiết lập, việc cài đặt được làm lại từ bước thiết lập ngôn ngữ và múi giờ.

### Truy cập màn hình cài đặt
Trước tiên, mở trang Exment bằng trình duyệt.  
Ví dụ: http(s)://(URL trang của bạn)/admin  
Nếu không mở được với `/admin`, hãy mở không có phần đó.  


### Thiết lập ngôn ngữ và múi giờ
Chọn ngôn ngữ và múi giờ.  
Khi cần, hãy đổi khác với giá trị ban đầu.  
![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_windows1.png)  


### Cài đặt cơ sở dữ liệu
Nhập các thiết lập của cơ sở dữ liệu.  
Hãy nhập các nội dung sau cho hợp với môi trường của bạn.   
※Nếu không biết giá trị, chúng có ghi trong các bước của từng môi trường ở [Thiết lập máy chủ](/vi/server), vui lòng xem lại.
~~~
Loại cơ sở dữ liệu
Tên máy chủ của cơ sở dữ liệu
Số cổng của cơ sở dữ liệu
Tên cơ sở dữ liệu dành cho Exment
Tên người dùng của cơ sở dữ liệu dành cho Exment
Mật khẩu của cơ sở dữ liệu dành cho Exment
~~~  

![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_windows2.png)  
  

### Kiểm tra yêu cầu hệ thống
Đây là màn hình kiểm tra các thiết lập máy chủ cần có để chạy Exment.  
Màn hình kiểm tra các giá trị thiết lập của máy chủ Web, v.v. Nếu có thiết lập không được khuyến nghị hoặc thiết lập có vấn đề, nó sẽ hiện cảnh báo hoặc lỗi.  
※Nếu có lỗi, bạn không sang được màn hình tiếp theo.  
※Giải thích chi tiết về màn hình này vui lòng xem [Kiểm tra yêu cầu hệ thống](/vi/server?id=kiểm-tra-yêu-cầu-hệ-thống).

![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_windows4.png)  


### Thực hiện cài đặt
Hãy bấm "Thực hiện cài đặt".  
![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_windows3.png)  

> **Tùy chọn: chi phí băm mật khẩu**  
> Mật khẩu được băm bằng bcrypt, và giá trị mặc định của chi phí tính toán (số vòng) là 12. Nếu muốn đổi, hãy thêm `BCRYPT_ROUNDS` vào ".env". Ví dụ thiết lập vui lòng xem [Cài đặt thủ công](/vi/quickstart_manual).

### Màn hình đang cài đặt
Khi bấm "Thực hiện cài đặt", màn hình "Đang cài đặt" sẽ hiện ra. Quá trình cài đặt được chia thành nhiều phần, và tiến độ được hiển thị theo thứ tự "Chuẩn bị tệp" → "Tạo bảng" → "Thêm dữ liệu ban đầu" → "Hoàn tất". Khi xong, màn hình tiếp theo sẽ tự chuyển sang.

- Nếu đóng màn hình giữa chừng hoặc màn hình không còn phản hồi, hãy mở lại URL của trang web này (có `/admin` ở cuối) bằng **cùng trình duyệt**: thông thường quá trình cài đặt sẽ tiếp tục từ chỗ đã dừng. Nếu mở bằng trình duyệt khác, sẽ hiển thị "Một quá trình cài đặt bắt đầu từ trình duyệt khác đang diễn ra."
- Nếu hiển thị "Quá trình cài đặt đã dừng.", hãy khắc phục nguyên nhân rồi bấm "Chạy lại". Chi tiết được ghi vào `storage/logs/laravel.log` trên máy chủ. Nếu dừng khi đang tạo bảng, có thể cần xóa thủ công các bảng đã được tạo dở.

### Hoàn tất thiết lập
Khi cài đặt xong, hãy làm tiếp [Thiết lập ban đầu](/vi/first_setting.md).  

## Các thiết lập bổ sung khác
Với các việc đã làm đến đây, bạn bắt đầu dùng được Exment. Tuy nhiên, để dùng một số chức năng thì cần thiết lập thêm.  
Vui lòng xem trang sau.  
- [Thiết lập bổ sung](/vi/quickstart_more)


[←Quay lại Quy trình cài đặt](/vi/quickstart)
