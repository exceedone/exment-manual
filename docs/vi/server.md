# Thiết lập máy chủ
Trang này tóm tắt các thiết lập máy chủ Web và cơ sở dữ liệu cần chuẩn bị trước khi cài Exment.  
Hãy thiết lập theo các bước hợp với môi trường của bạn.

Trên trang này có 4 việc cần làm.

1. Chuẩn bị máy chủ Web (mục "Máy chủ Web" ở dưới)
2. Cài composer (mục "Cài đặt composer" ở dưới)
3. Chuẩn bị cơ sở dữ liệu (mục "Cơ sở dữ liệu" ở dưới)
4. Cài đặt ứng dụng Exment (mục "Cài đặt ứng dụng" ở dưới)

**Trước hết, hãy chọn trang dành cho môi trường của bạn trong danh sách ở mục "[Máy chủ Web](/vi/server?id=máy-chủ-web)" bên dưới.** Trang của từng môi trường có các bước cho đến khi cài xong Exment. Hãy làm theo trang đó đến hết.  
Các mục từ "Cài đặt composer" trở xuống trên trang này, hãy xem khi cần. Với Linux và AWS, hãy xem mục "[Cơ sở dữ liệu](/vi/server?id=cơ-sở-dữ-liệu)" trước và chuẩn bị một cơ sở dữ liệu trống.

<figure class="dg" data-dg="server_order" role="group" aria-label="Sơ đồ thứ tự chuẩn bị máy chủ">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Máy chủ Web</b><small>Apache, nginx hoặc IIS, và PHP</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>composer</b><small>Công cụ cài các thành phần của Exment</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Cơ sở dữ liệu</b><small>Tạo mới, để trống, dành cho Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Cài Exment</b><small>Đơn giản hoặc thủ công</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Kiểm tra</b><small>Xem “Kiểm tra yêu cầu hệ thống”</small></div></div>
</div>
<div class="dg-foot box">Khi dùng “Cài đặt dễ dàng (máy chủ thuê)”, không cần bước 2.</div>
<figcaption>Chuẩn bị lần lượt máy chủ Web, composer, cơ sở dữ liệu, cài Exment rồi kiểm tra hoạt động</figcaption>
</figure>

Phiên bản PHP và cơ sở dữ liệu cần có được ghi ở mục "Môi trường hoạt động" ở dưới.

- <span class="red bold">※Chúng tôi không nhận các câu hỏi riêng về các bước cài đặt và xây dựng máy chủ. Nếu cần hỗ trợ riêng, vui lòng dùng dịch vụ hỗ trợ có trả phí.</span>
- Chúng tôi không có tài liệu hướng dẫn cho các môi trường không có trong danh sách dưới đây. Mong bạn thông cảm.

<!-- mv:server_choice -->
**Xem video (71 giây)**  
Cách chọn nơi cài Exment và thứ tự chuẩn bị.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_choice_en.webp" width="1280" height="720" aria-label="Chọn và chuẩn bị máy chủ" style="max-width:100%;height:auto"><source src="/media/howto/server_choice_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="vi" label="Tiếng Việt" src="/docs/media/howto/server_choice_vi.vtt?v=b1" default></video>

<small>Giọng đọc: tiếng Anh, Kokoro (giọng tổng hợp), có phụ đề tiếng Việt. Dữ liệu và tên trên màn hình là giả định.</small>
<!-- /mv:server_choice -->

## Máy chủ Web

<figure class="dg" data-dg="server_where" role="group" aria-label="Sơ đồ chọn nơi cài Exment">
<div class="dg-row">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-flag"></i>Muốn dùng thử trước</div>
<div class="dg-node c-teal"><i class="dg-i i-window"></i><div class="dg-t"><b>Máy tính của bạn</b><span class="dg-chips"><span>Dùng lệnh</span></span><small>Cho người phát triển, kiểm thử</small><small>Cần có: Windows hoặc Mac, XAMPP</small></div></div>
<div class="dg-node c-teal"><i class="dg-i i-box"></i><div class="dg-t"><b>Docker</b><span class="dg-chips"><span>Dùng lệnh</span></span><small>Cho người muốn chạy bằng container</small><small>Cần có: Docker</small></div></div>
</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-globe"></i>Muốn công khai dễ dàng</div>
<div class="dg-node c-blue"><i class="dg-i i-upload"></i><div class="dg-t"><b>Máy chủ thuê</b><span class="dg-chips"><span>Có thể làm trên màn hình</span></span><small>Cho người muốn dùng chung mà không dựng máy chủ</small><small>Cần có: gói thuê có phiên bản PHP và cơ sở dữ liệu phù hợp</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-server"></i>Cài trên máy chủ của mình</div>
<div class="dg-node c-violet"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Linux</b><span class="dg-chips"><span>Dùng lệnh</span></span><small>Cho người quản lý được Linux</small><small>Cần có: máy chủ, quyền quản trị</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-server"></i><div class="dg-t"><b>Windows Server</b><span class="dg-chips"><span>Dùng lệnh</span></span><small>Cho người quen với máy chủ Windows</small><small>Cần có: IIS, quyền quản trị</small></div></div>
</div>
<div class="dg-group c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Cài trên đám mây</div>
<div class="dg-node c-amber"><i class="dg-i i-server"></i><div class="dg-t"><b>AWS (một máy chủ)</b><span class="dg-chips"><span>Dùng lệnh</span></span><small>Cho người muốn bắt đầu đơn giản</small><small>Cần có: tài khoản AWS</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-share"></i><div class="dg-t"><b>AWS (dự phòng)</b><span class="dg-chips"><span>Cho người dùng nâng cao</span></span><small>Cho người muốn dùng tiếp khi một máy dừng</small><small>Cần có: tài khoản AWS và kiến thức mạng</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-cloud"></i><div class="dg-t"><b>Azure</b><span class="dg-chips"><span>Cho người dùng nâng cao</span></span><small>Cho người đang dùng Azure</small><small>Cần có: gói đăng ký Azure</small></div></div>
</div>
</div>
<figcaption>Chọn theo điều bạn muốn làm.<br>Các bước ở ngay bên dưới</figcaption>
</figure>

Hãy chuẩn bị máy chủ Web theo một trong các hướng dẫn dưới đây.  
※Nếu xây dựng từ đầu một môi trường có PHP, Apache và MySQL để làm môi trường phát triển, chúng tôi khuyến nghị sử dụng XAMPP.  

- [Xây dựng với XAMPP (môi trường phát triển / kiểm thử) Windows](/vi/install_xampp)  
→Khi trước hết muốn cài đặt Exment trên máy tính cá nhân của mình (bản Windows)

- [Xây dựng với XAMPP (môi trường phát triển / kiểm thử) Mac](/vi/install_xampp_mac)  
→Khi trước hết muốn cài đặt Exment trên máy tính cá nhân của mình (bản Mac)

- [Xây dựng trên máy chủ thuê](/vi/install_rental)  
→Khi muốn công khai Exment và dễ dàng truy cập từ các thành viên khác hoặc từ điện thoại thông minh

- [Xây dựng trên Linux (các bước chi tiết)](/vi/install_centos_stream)  
→Khi muốn cài đặt Exment trên Linux  
 ※Nếu bạn đã quen với các lệnh Linux, hãy xem [các bước ngắn gọn](/vi/install_linux)

- [Xây dựng trên IIS](/vi/install_iis)  
→Các bước xây dựng Exment trên IIS

- [Xây dựng trên AWS - cấu hình đơn](/vi/install_aws_single)  
→Các bước xây dựng Exment trên AWS với cấu hình đơn (single)

- [Xây dựng trên AWS - cấu hình dự phòng](/vi/install_aws)  
→Các bước xây dựng Exment trên AWS với cấu hình dự phòng (redundancy)
- [Xây dựng trên Azure Web Apps](/vi/install_azure_web_apps)  
→Các bước xây dựng Exment trên Azure (dành cho người dùng nâng cao)

- [Xây dựng bằng Docker](/vi/install_docker)  
→Các bước xây dựng Exment bằng Docker



### Thiết lập quyền truy cập tệp

Trong thư mục dự án của Exment, các thư mục và tệp dưới đây cần được cấp quyền ghi cho người dùng chạy máy chủ Web (apache, www-data, v.v.).  

| Loại | Tên tệp / thư mục | Chức năng cần đến |
| ---- | ---- | ---- |
| Thư mục | storage | Tất cả chức năng |
| Thư mục | bootstrap/cache | Tất cả chức năng |
| Tệp | .env | Cài đặt đơn giản, khôi phục |
| Thư mục | config | Cài đặt đơn giản, khôi phục |
| Thư mục | app | Cài đặt đơn giản |
| Thư mục | public | Cài đặt đơn giản |
| Thư mục | resources | Cài đặt đơn giản |

- Các quyền dành cho cài đặt đơn giản chỉ cần thiết tại thời điểm cài đặt. Nếu muốn thiết lập quyền chặt chẽ hơn, hãy xóa quyền ghi của các thư mục sau khi thực hiện cài đặt đơn giản.

#### Tự động tạo các thư mục ban đầu
- Cấu trúc thư mục ban đầu cũng có thể được tạo tự động bằng lệnh dưới đây.  
    - --user=(Tên người dùng. Nếu không chỉ định, màn hình nhập sẽ hiển thị sau khi chạy lệnh)
    - --group=(Tên nhóm. Nếu không chỉ định, màn hình nhập sẽ hiển thị sau khi chạy lệnh)
    - --easy=(Đặt là 1 nếu cài đặt Exment bằng cài đặt đơn giản. Mặc định là 0)
    - --easy_clear=(Đặt là 1 nếu muốn đưa quyền thư mục về mức phù hợp sau khi thực hiện cài đặt đơn giản. Mặc định là 0)

```
php artisan exment:setup-dir {--user=} {--group=} {--easy=0} {--easy_clear=0}

# Trường hợp cài đặt thủ công
php artisan exment:setup-dir --user=apache --group=apache
# Trường hợp cài đặt đơn giản
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# Trường hợp đưa quyền thư mục về như ban đầu sau khi hoàn tất cài đặt đơn giản
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache
```
※`apache` là ví dụ. Hãy đổi thành tên người dùng và tên nhóm chạy máy chủ Web của bạn.



## Cài đặt composer
Exment yêu cầu máy chủ Web phải được cài đặt composer. composer được dùng để cài đặt các gói cần thiết cho Exment và để cập nhật Exment.  
Về cách cài đặt, vui lòng tham khảo các URL dưới đây.  
- [Trang chính thức](https://getcomposer.org/download/)
- [Trang hướng dẫn cho Windows](https://weblabo.oscasierra.net/php-composer-windows-install/)
- [Trang hướng dẫn cho Linux](https://weblabo.oscasierra.net/php-composer-centos-install/)
- [Trang hướng dẫn cho Mac](https://weblabo.oscasierra.net/php-composer-macos-homebrew-install/)


## Cơ sở dữ liệu
Exment yêu cầu một trong các hệ quản trị cơ sở dữ liệu sau.

- MySQL 8.0 trở lên
- MariaDB 10.11 trở lên
- SQL Server 13.0.0 trở lên (hiện chưa hỗ trợ sao lưu và khôi phục tự động)

Với MySQL và MariaDB, cần bật `local_infile` (ON) trên máy chủ (`local_infile=1` trong `[mysqld]` của my.cnf, hoặc `SET GLOBAL local_infile=1;`). Việc khôi phục nạp dữ liệu của các bảng tùy chỉnh bằng `LOAD DATA LOCAL INFILE`; trên MySQL 8 giá trị mặc định là OFF, khi đó việc khôi phục sẽ dừng trước khi thay đổi cơ sở dữ liệu. Phía client (tùy chọn PDO `PDO::MYSQL_ATTR_LOCAL_INFILE`) do Exment tự bật. Xem thêm [MySQL](/vi/install_mysql) và [Sao lưu](/vi/backup).

### Xây dựng môi trường cơ sở dữ liệu
- Nếu chưa thiết lập máy chủ cơ sở dữ liệu, hãy xây dựng máy chủ cơ sở dữ liệu.  
Về cách xây dựng, vui lòng xem các liên kết dưới đây.  
※Không cần thực hiện nếu đã cài đặt sẵn.  

    - [MySQL](/vi/install_mysql)
    - [SQL Server](/vi/install_sqlserver)

### Tạo cơ sở dữ liệu

- Hãy tạo cơ sở dữ liệu dành cho Exment trên hệ quản trị cơ sở dữ liệu bạn sử dụng.  


## Cài đặt ứng dụng
Sau khi xây dựng môi trường xong, hãy cài đặt ứng dụng Exment theo một trong các phương pháp dưới đây.

1. **Cài đặt đơn giản**  
→Cách cài đặt theo hướng dẫn hiện trên màn hình Web. Các bước vui lòng xem [Cài đặt đơn giản](/vi/quickstart_easy).

1. **Cài đặt thủ công**  
→Cách cài đặt bằng tay, dùng lệnh. Các bước vui lòng xem [Cài đặt thủ công](/vi/quickstart_manual).


## Môi trường hoạt động
### Máy chủ
- PHP 8.2 trở lên (`^8.2.0`). Exment 7.0.0 yêu cầu PHP 8.2 trở lên, theo yêu cầu của Laravel 12.
    - <span class="red bold">Hỗ trợ bảo mật của PHP 8.2 đã kết thúc vào ngày 31/12/2026.</span> Vui lòng nâng cấp lên PHP 8.3 trở lên (khuyến nghị 8.4). Exment 7.3.x đã được kiểm tra trên PHP 8.3 và 8.4. Không thể cài đặt 7.3.x trên PHP 8.5.
    - Sau khi nâng cấp PHP, hãy chạy `composer install` trong thư mục Exment và kiểm tra các màn hình hiển thị được.
    - Dự kiến phiên bản lớn trong tương lai sẽ cần PHP 8.3 trở lên. Khi chuẩn bị máy chủ mới, hãy chọn PHP 8.3 trở lên.
- Laravel12.X (từ Exment7.0.0, phiên bản Laravel đã được đổi thành 12.X)
- ※Với Exment v6.x: PHP 8.2, Laravel10.X.
- Cơ sở dữ liệu: một trong các loại sau
    - MySQL 8.0 trở lên (hỗ trợ cho MySQL 8.0 đã kết thúc vào tháng 4/2026; khi chuẩn bị máy chủ mới, khuyến nghị MySQL 8.4)
    - MariaDB 10.11 trở lên
    - SQL Server 13.0.0 trở lên (SQL Server 2016 trở lên; hỗ trợ mở rộng của SQL Server 2016 đã kết thúc vào ngày 14/7/2026, nên khi chuẩn bị máy chủ mới, khuyến nghị phiên bản mới hơn)
- Phần mở rộng gd của PHP (có FreeType, dùng được `imagettftext`): dùng cho PDF nhãn mã vạch 2 chiều. Nếu không có, việc tạo PDF nhãn sẽ báo lỗi. Cách kiểm tra và cách cài vui lòng xem [Thiết lập mã vạch 2 chiều](/vi/2d_barcode).
- Các phần mở rộng dom, xmlreader, xmlwriter, simplexml, iconv, curl và mbstring của PHP: dùng cho [chia sẻ tệp qua WebDAV](/vi/file_server_webdav) (v7.3.3 trở lên). Exment vốn đã cần tất cả các phần mở rộng này cho tệp Excel và PDF (không cần cài thêm).

### Trình duyệt đã kiểm tra hoạt động
- Google Chrome
- Microsoft Edge


### Thiết lập khuyến nghị

- Dung lượng bộ nhớ tối đa cho phép của PHP: 512MB
- Dung lượng tải tệp lên tối đa: 10MB
- Thời gian chờ (timeout): 180 giây


## Kiểm tra yêu cầu hệ thống

Bạn kiểm tra được, trên màn hình hoặc bằng lệnh, xem máy chủ có đáp ứng yêu cầu của Exment không và các giá trị thiết lập có đủ không.  

![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_windows4.png)  


### Cách kiểm tra
Kiểm tra được bằng một trong các cách sau.

- Màn hình cài đặt của [cài đặt đơn giản](/vi/quickstart_easy)
- Sau khi cài đặt, [màn hình thiết lập hệ thống](/vi/system_setting)
- Bằng lệnh (mục "Thực hiện bằng lệnh" ở dưới)

### Chi tiết các mục kiểm tra

#### Giới hạn dung lượng bộ nhớ sử dụng
Đây là giới hạn trên của dung lượng bộ nhớ dùng được để chạy PHP.    
Cách thay đổi vui lòng xem [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini).

#### Số lượng tối đa có thể POST trong một lần
Đây là giới hạn trên của số tham số POST mà PHP nhận được trong một lần. Ở một số màn hình, khi lưu cần gửi rất nhiều mục, vì vậy chúng tôi khuyên bạn thay đổi giới hạn này.  
Cách thay đổi vui lòng xem [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini).

#### Giới hạn dung lượng tệp tải lên
Đây là giới hạn trên của dung lượng tệp khi tải tệp lên. Dung lượng cần thiết khác nhau tùy theo yêu cầu đối với các tệp bạn muốn quản lý.  
Cách thay đổi vui lòng xem [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini).

#### Thời gian chờ (timeout)
Đây là số giây chờ xử lý trước khi bị coi là hết thời gian. Nếu thời gian này ngắn, các xử lý tốn thời gian như sao lưu, nhập (import) có thể vượt quá thời gian này.  
Cách thay đổi vui lòng xem [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini).

#### Quyền truy cập tệp
Kiểm tra các quyền truy cập tệp cần thiết để chạy Exment.  
Chi tiết vui lòng xem mục [Thiết lập quyền truy cập tệp](/vi/server?id=thiết-lập-quyền-truy-cập-tệp) ở trên.


#### Cài đặt Composer
Kiểm tra xem Composer, được dùng để cập nhật Exment, đã được cài đặt trên máy chủ Web hay chưa.  
※Có trường hợp cảnh báo vẫn hiển thị dù composer thực tế đã được cài đặt. Nguyên nhân có thể là người dùng chạy máy chủ Web chưa được thiết lập đường dẫn (PATH) đến composer, hoặc không đủ quyền.  
Nếu composer đã được cài đặt bình thường và người dùng thực tế thực hiện cập nhật có thể chạy được composer, hãy bỏ qua cảnh báo này.  
※Để thiết lập đường dẫn đến composer, vui lòng thử theo mục về cách thiết lập đường dẫn của composer trong [Xử lý sự cố](/vi/troubleshooting).



#### Sao lưu và khôi phục
Kiểm tra xem các thiết lập máy chủ để thực hiện sao lưu và khôi phục đã hoàn tất hay chưa.  
※Nếu xảy ra lỗi, vui lòng xem mục về việc sao lưu và khôi phục thất bại trong [Xử lý sự cố](/vi/troubleshooting).  
※Nếu sử dụng SQL Server, mục này luôn hiển thị cảnh báo. Cần sao lưu và khôi phục thủ công. Các bước vui lòng xem [Sao lưu và khôi phục SQL Server](/vi/backup_sqlserver).


### Hiển thị kết quả
#### Bình thường
Được hiển thị bằng dấu kiểm màu xanh lá.

![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_require1.png)  

Bấm vào một dòng thì nội dung chi tiết hiện ra.

![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_require2.png)  

#### Cảnh báo
Biểu tượng cảnh báo màu vàng được hiển thị. Đây là nội dung được khuyến nghị thay đổi thiết lập, hoặc có một số điểm cần lưu ý khi vận hành.

![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_require3.png)  

#### Lỗi
Dấu X màu đỏ được hiển thị. Cần thay đổi thiết lập.

![Màn hình cài đặt_Thiết lập](../img/quickstart/setting_require4.png)  


### Thực hiện bằng lệnh

Cũng có thể kiểm tra yêu cầu hệ thống bằng lệnh dưới đây.

```
php artisan exment:checkrequire
```

[←Quay lại Quy trình cài đặt](/vi/quickstart)
