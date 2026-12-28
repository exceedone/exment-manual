# (Dành cho người dùng nâng cao) Cập nhật tự động
Đây là thiết lập để tự động cập nhật khi Exment có phiên bản mới.  
Bạn đăng ký trên máy chủ một xử lý chạy vào giờ cố định mỗi ngày (xử lý cập nhật định kỳ).

- Cách cập nhật thông thường và phạm vi phiên bản có thể lên tới, vui lòng xem [Cập nhật](/vi/update).

## Đặc tả của cập nhật tự động
Mỗi lần chạy, xử lý đã đăng ký làm các việc sau.

- Gọi Web API để lấy thông tin phiên bản mới nhất của Exment (1)
- Lấy phiên bản Exment đang được cài (2)
- Nếu (1) mới hơn (2) thì chạy batch cập nhật
- Tuy nhiên, nếu (2) là phiên bản bắt đầu bằng "dev" thì không cập nhật

## Cách thiết lập
Các bước khác nhau giữa Linux và Windows.

| Máy chủ | Phần cần xem | Thứ cần dùng |
|---|---|---|
| Linux (bao gồm Sakura Internet, XServer) | Các bước thiết lập (Linux) | Batch cập nhật, ExmentAutoUpdate.bash, jq, cron |
| Windows | Các bước thiết lập (Windows) | Batch cập nhật (chạy thủ công) |

### Các bước thiết lập (Linux)
**(1) Đặt batch cập nhật**

Tải [batch cập nhật](/vi/update) và đặt vào thư mục dự án của Exment.  
Hãy tải tệp sau tùy theo môi trường.

- Trường hợp Sakura Internet : ExmentUpdateLinuxSakura.sh
- Trường hợp XServer : ExmentUpdateLinuxXserver.sh
- Các trường hợp khác : ExmentUpdateLinux.sh

> Shell thực hiện cập nhật đã được cập nhật, vui lòng xem [Cập nhật](/vi/update) và thay bằng tệp mới.  
Hãy kiểm tra rằng dòng thứ 2 của tệp shell có ghi phiên bản "v1.4.0" trở lên (từ v1.4.0, trên site production cũng cập nhật cơ sở dữ liệu mà không dừng giữa chừng; xem [If you update automatically (English)](/update_auto_force)). Với site Exment 6.2, 7.0, 7.1, hãy dùng "v1.4.1" trở lên. Bản dành cho Windows là `v1.4.2` trở lên.

**(2) Tải batch kiểm tra cập nhật**

Chạy lệnh sau trong thư mục gốc của dự án Exment.

~~~
wget https://exment.net/downloads/cmd/ExmentAutoUpdate.bash
chmod 775 ExmentAutoUpdate.bash
~~~

**(3) Cài "jq"**

Xử lý này dùng thư viện tên "jq". Dùng lệnh sau để kiểm tra xem lệnh "jq" đã được cài chưa.

```
jq --help
```

- Nếu hiện thông báo kiểu "không có lệnh" thì lệnh jq chưa được cài.  
Hãy cài lệnh jq theo [cách trong tài liệu chính thức](https://jqlang.org/download/).

**(4) Ghi vị trí của composer vào batch cập nhật**

Tìm đường dẫn của composer. Chạy lệnh sau ở đường dẫn bất kỳ và sao chép kết quả.

```
which composer
# Ví dụ kết quả
# /home/xxx/usr/local/bin/composer
```

Sửa tệp ExmentUpdateLinux.sh đã tải (hoặc ExmentUpdateLinuxSakura.sh, ExmentUpdateLinuxXserver.sh).  
Đổi giá trị composer_path trong tệp thành kết quả của "which composer".

```
# composer_path=''
# Sửa thành như dưới đây
composer_path='/home/xxx/usr/local/bin/composer'
```

**(5) Đăng ký vào cron**

Chạy lệnh sau.

~~~
crontab -e
~~~

Màn hình thiết lập Cron xuất hiện, hãy ghi nội dung sau.

~~~

###Thêm nội dung dưới đây
(phút chạy) (giờ chạy) * * * cd /(thư mục gốc của Exment); bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log 2>&1
# Ví dụ: chạy Exment nằm trong đường dẫn /var/www/exment vào 3:00 mỗi ngày
0 3 * * * cd /var/www/exment; bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log  2>&1
~~~


#### Với XServer, làm thêm các việc dưới đây

- Chạy lệnh sau để tìm đường dẫn HOME.

```
echo $HOME
# Ví dụ kết quả
# /home/xxx
```

- Sau đó, sửa tệp ExmentUpdateLinuxXserver.sh đã tải.  
Đổi giá trị home_path thành kết quả của "echo $HOME".

```
# home_path=''
# Sửa thành như dưới đây. Không thêm "/" ở cuối
home_path='/home/xxx'
```


#### Hoàn tất thiết lập
- Đến đây, ExmentAutoUpdate.bash sẽ chạy vào giờ cố định mỗi ngày. Nếu có phiên bản mới nhất, hệ thống tự động nâng phiên bản.
- Log chạy của cập nhật tự động được lưu ở storage/logs/ExmentAutoUpdate.log.
- Buổi sáng sau khi cập nhật tự động, hãy xem log và [phiên bản Exment](/vi/update?id=1-kiểm-tra-phiên-bản-hiện-tại). Nếu không thành công, bạn có thể quay lại theo các bước ở [Trở về phiên bản trước khi cập nhật](/vi/update?id=trở-về-phiên-bản-trước-khi-cập-nhật).




### Các bước thiết lập (Windows)
Trên Windows không có tệp để chạy tự động. Hãy thực hiện thủ công như sau.

1. Tải [batch cập nhật ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) và đặt vào thư mục dự án của Exment.

2. Trong Command Prompt, chuyển đến thư mục dự án của Exment rồi chạy `ExmentUpdateWindows.bat`. Chi tiết xem [Cập nhật](/vi/update).

> Nếu trước đây đã đăng ký ExmentAutoUpdate.exe trong Task Scheduler, hãy dừng tác vụ đó. ExmentAutoUpdate.exe có thể không tìm thấy phiên bản mới (vì nó kiểm tra một địa chỉ cũ).
