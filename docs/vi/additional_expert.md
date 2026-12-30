# Chế độ chuyên gia
Đây là chế độ cho phép dùng các thiết lập chi tiết hơn, dành cho người am hiểu hệ thống.  
Khi bật chế độ chuyên gia, bạn có thể dùng các thiết lập sau.

- Khi cột tùy chỉnh là "Văn bản một dòng": kiểm tra nội dung nhập bằng biểu thức chính quy
- [Thiết lập không cho phép thực hiện từ màn hình](/vi/table?id=thiết-lập-không-cho-phép-thực-hiện-từ-màn-hình) trong thiết lập bảng tùy chỉnh
- Thiết lập bằng cột tham số ở [Cài đặt định dạng tiêu đề](/vi/table?id=thiết-lập-định-dạng-tiêu-đề) trong thiết lập bảng tùy chỉnh

### Các bước thiết lập 
- Thêm nội dung sau vào tệp .env rồi lưu.

~~~
EXMENT_EXPART_MODE=true
~~~

- Chạy `php artisan config:cache` trong thư mục của Exment. Trước khi chạy, thay đổi sẽ không có hiệu lực. Xem chi tiết ở [Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi).

- Nhờ đó, các mục thiết lập ở trên sẽ được hiển thị trên các màn hình như thiết lập bảng tùy chỉnh, thiết lập cột tùy chỉnh.


[←Quay lại danh sách thiết lập bổ sung](/vi/quickstart_more)
