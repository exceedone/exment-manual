# Thay đổi giá trị thiết lập PHP

Đây là các bước thay đổi giá trị thiết lập của PHP. Bạn có thể thay đổi 5 mục sau.

| Thiết lập | Khi thay đổi thì sao |
| ---- | ---- |
| Thay đổi dung lượng tải tệp lên tối đa | Dung lượng tệp có thể tải lên từ màn hình sẽ thay đổi |
| Thay đổi lượng bộ nhớ | Lượng bộ nhớ mà Exment (PHP) sử dụng sẽ thay đổi |
| Thay đổi thời gian timeout | Các xử lý tốn thời gian sẽ khó bị dừng giữa chừng hơn |
| Số mục tối đa có thể POST một lần | Màn hình có nhiều mục cũng lưu được |
| Số tệp trong một lần lưu | Biểu mẫu có nhiều tệp cũng lưu được tất cả các tệp |

Cách thay đổi vui lòng xem "[Cách thiết lập](/vi/additional_php_ini?id=cách-thiết-lập)" ở dưới.


<figure class="dg" data-dg="phpini_which" role="group" aria-label="Chọn thiết lập cần đổi theo vấn đề gặp phải">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-upload"></i><div class="dg-t"><b>Không tải lên được tệp lớn</b><span class="dg-chips"><span>upload_max_filesize và post_max_size</span></span><small>Giới hạn cho một tệp và cho toàn bộ lần gửi</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-clock"></i><div class="dg-t"><b>Nhập dữ liệu hoặc sao lưu bị dừng giữa chừng</b><span class="dg-chips"><span>max_execution_time</span></span><small>Thời gian trước khi xử lý bị ngắt</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-form"></i><div class="dg-t"><b>Màn hình có nhiều mục không lưu đúng</b><span class="dg-chips"><span>max_input_vars</span></span><small>Số mục có thể gửi một lần</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>Đính kèm nhiều tệp nhưng một số tệp không được lưu</b><span class="dg-chips"><span>max_file_uploads</span></span><small>Số tệp trong một lần lưu. Mặc định là 20</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-server"></i><div class="dg-t"><b>Muốn tăng bộ nhớ mà PHP dùng</b><span class="dg-chips"><span>memory_limit</span></span><small>Đặt quá lớn có thể ảnh hưởng đến máy chủ</small></div></div>
</div>
<figcaption>Chỉ đổi thiết lập phù hợp với vấn đề. Sau khi đổi, hãy khởi động lại máy chủ</figcaption>
</figure>

#### Thay đổi dung lượng tải tệp lên tối đa
Exment có chức năng tải tệp lên từ màn hình.  
Dung lượng tệp có thể tải lên có giới hạn tùy theo từng máy chủ.  
(Giới hạn ban đầu khác nhau tùy theo máy chủ đã cài đặt)  

#### Thay đổi lượng bộ nhớ
Thay đổi lượng bộ nhớ mà Exment (PHP) sử dụng.  
Lượng bộ nhớ càng lớn thì xử lý càng nhanh, và nội dung có thể chạy trong một lần cũng thay đổi. Tuy nhiên, nếu quá lớn thì có thể ảnh hưởng đến hoạt động của máy chủ.

#### Thay đổi thời gian timeout
Thay đổi thời gian timeout của PHP (thời gian cho đến khi xử lý bị ngắt).  
Khi kéo dài thời gian, các chức năng tốn thời gian như nhập, xuất, sao lưu sẽ chạy chắc chắn hơn.  
※Với các chức năng tốn thời gian, mã nguồn của Exment vốn đã có sẵn xử lý kéo dài thời gian timeout. Tuy nhiên, tùy theo môi trường, xử lý này có thể không có tác dụng. Hãy thực hiện thiết lập này khi timeout xảy ra thường xuyên.

#### Số mục tối đa có thể POST một lần
Quyết định số mục tối đa có thể POST (gửi từ màn hình) trong một lần.  
Ở màn hình nhập dữ liệu, nếu số mục vượt quá giới hạn thì có thể hoạt động không đúng.  
※Chủ yếu ở các màn hình sau, có thể xảy ra lỗi do giới hạn không đủ.  

- Ở "Cài đặt sử dụng" của quy trình làm việc, khi số bảng và số quy trình làm việc nhiều
- Ở màn hình thiết lập biểu mẫu tùy chỉnh, khi số mục cột đăng ký rất nhiều
- Ở màn hình nhập dữ liệu tùy chỉnh, khi số mục rất nhiều

#### Số tệp trong một lần lưu
Quyết định số tệp có thể gửi trong một lần lưu (`max_file_uploads`).
Giá trị mặc định của PHP là 20. Khi một lần lưu gửi hơn 20 tệp, PHP không nhận các tệp từ tệp thứ 21 trở đi, nên các tệp đó không được lưu.
Nếu đính kèm nhiều tệp cùng lúc trong biểu mẫu có nhiều cột tệp, hoặc có nhiều dòng chi tiết (bảng con) có tệp, hãy tăng giá trị này (ví dụ 100).
※Tổng dung lượng các tệp gửi trong một lần lưu phải nằm trong `post_max_size` ở mục "Thay đổi dung lượng tải tệp lên tối đa".




## Cách thiết lập
Hãy thiết lập theo một trong hai cách 1 hoặc 2.


<figure class="dg" data-dg="phpini_way" role="group" aria-label="Cách chọn phương pháp thiết lập">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-file"></i>Cách 1: php.ini</div>
<div class="dg-node c-green main"><i class="dg-i i-server"></i><div class="dg-t"><b>Sửa tệp thiết lập của PHP</b><small>Dùng cách này trên máy chủ PHP-FPM, v.v.</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-file"></i>Cách 2: public/.htaccess</div>
<div class="dg-node c-gray"><i class="dg-i i-server"></i><div class="dg-t"><b>Chỉ khi Apache chạy PHP dưới dạng module</b><small>Trường hợp mod_php</small></div></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>Dùng với PHP-FPM, v.v. có thể xảy ra lỗi 500</b><span class="dg-chips"><span>Không nên</span></span><small>Xóa các dòng đã thêm để trở lại như cũ</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-i i-update"></i><div class="dg-t"><b>Khởi động lại máy chủ</b><small>Bước cuối của cả hai cách</small></div></div>
</div>
<figcaption>Chỉ dùng một trong hai cách</figcaption>
</figure>

### Cách 1: sửa php.ini

1. Mở tệp "php.ini" trong thư mục đã cài PHP. ※Vị trí của tệp php.ini khác nhau tùy theo môi trường.

2. Sửa các giá trị sau trong tệp php.ini. ※Thường đã có sẵn con số, vì vậy hãy sửa lại con số đó.

~~~
; Thay đổi dung lượng tải tệp lên tối đa
;Dung lượng tối đa cho phép của dữ liệu POST
post_max_size=20M
;Dung lượng tối đa cho phép khi tải lên một tệp
upload_max_filesize=20M


; Thay đổi lượng bộ nhớ
; Khi đổi thành 512M
memory_limit=512M


; Thay đổi thời gian timeout
;Khi đổi thành 240 giây
max_execution_time=240


; Thay đổi số tệp trong một lần lưu
;Khi đổi thành 100 tệp
max_file_uploads=100


; Thay đổi số mục tối đa có thể POST một lần
;Khi đổi thành 10000 mục
max_input_vars=10000
~~~

`memory_limit=-1` và `max_execution_time=0` nghĩa là không giới hạn. Không khuyến nghị dùng, vì một tiến trình có thể làm dừng cả máy chủ.

3. Khởi động lại máy chủ.


### Cách 2: sửa tệp .htaccess
Cách này chỉ dùng được khi Apache chạy PHP dưới dạng module (mod_php). Trên máy chủ chạy PHP bằng PHP-FPM, v.v., có thể xảy ra lỗi 500, vì vậy hãy dùng cách 1. Nếu gặp lỗi 500, hãy xóa các dòng đã thêm.

1. Mở tệp "public/.htaccess" trong thư mục đã cài Exment.

2. Thêm các giá trị sau.

~~~
### Thay đổi dung lượng tải tệp lên tối đa
#Dung lượng tối đa cho phép của dữ liệu POST
php_value post_max_size 20M
#Dung lượng tối đa cho phép khi tải lên một tệp
php_value upload_max_filesize 20M


### Thay đổi lượng bộ nhớ
# Khi đổi thành 512M
php_value memory_limit 512M


### Thay đổi thời gian timeout
#Khi đổi thành 240 giây
php_value max_execution_time 240


### Thay đổi số tệp trong một lần lưu
#Khi đổi thành 100 tệp
php_value max_file_uploads 100


### Thay đổi số mục tối đa có thể POST một lần
#Khi đổi thành 10000 mục
php_value max_input_vars 10000
~~~

3. Khởi động lại máy chủ.

## Thiết lập khuyến nghị cho môi trường vận hành

Trong php.ini của máy chủ vận hành, hãy đặt giá trị sau (php.ini dành cho môi trường vận hành đi kèm PHP, php.ini-production, đã có sẵn giá trị này).

~~~
zend.exception_ignore_args = On
~~~

Khi đó, nhật ký lỗi (stack trace) không ghi các giá trị truyền cho hàm, chẳng hạn mật khẩu.

[←Quay lại danh sách thiết lập bổ sung](/vi/quickstart_more)
