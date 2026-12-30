# Bật cache
Đưa dữ liệu chủ như các thiết lập vào cache (cơ chế lưu tạm, từ lần sau sẽ dùng lại dữ liệu đã lưu).  
Số lần truy cập cơ sở dữ liệu giảm đi, nên tùy môi trường mà có thể nhanh hơn.

Chủ yếu các dữ liệu sau được đưa vào cache.

- Cài đặt hệ thống
- Bảng tùy chỉnh
- Cột tùy chỉnh
- Cài đặt biểu mẫu
- Cài đặt chế độ xem
- Cài đặt quy trình làm việc
- Có kết nối được với cơ sở dữ liệu hay không
- Các thông tin dữ liệu chủ khác

### Các bước thiết lập 
- Thêm nội dung sau vào tệp .env rồi lưu.

~~~
EXMENT_USE_CACHE=true
~~~

- Chạy `php artisan config:cache` trong thư mục của Exment. Trước khi chạy, thay đổi sẽ không có hiệu lực. Xem chi tiết ở [Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi).

### Khi muốn xóa cache 
- Cache được cập nhật định kỳ. Nếu muốn xóa ngay, hãy chạy lệnh sau.

~~~
php artisan cache:clear
~~~

- Từ v7.2.3, cũng dùng được "php artisan exment:cache-clear", lệnh chỉ xóa cache của Exment. Hãy chạy lệnh này khi Exment chạy trên nhiều máy chủ, hoặc khi cơ sở dữ liệu đã được thay đổi từ bên ngoài Exment. Cache của tất cả máy chủ sẽ được cập nhật.


[←Quay lại danh sách thiết lập bổ sung](/vi/quickstart_more)
