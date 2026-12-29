# Tắt giao tiếp với máy chủ bên ngoài
Đây là thiết lập để dừng việc giao tiếp từ máy chủ Exment đến các máy chủ khác.  
Dùng trong môi trường không giao tiếp với máy chủ khác, ví dụ môi trường on-premises hoàn toàn.

Exment có thể giao tiếp với máy chủ khác cho các mục đích sau.

- Để xác định Exment có phiên bản mới nhất hay không, Exment giao tiếp với hệ thống package và lấy thông tin phiên bản mới nhất
- Để hiển thị ở "Danh sách tin mới của Exment" trên bảng điều khiển, Exment giao tiếp với trang chính thức của Exment (exment.net) và lấy tin mới
- Để tự động cập nhật dữ liệu quốc gia và địa chỉ IP dùng cho việc giới hạn theo quốc gia

※ Thiết lập này chỉ dừng các giao tiếp ở trên. Email, Webhook, thông báo LINE, đồng bộ dữ liệu, v.v. không bị dừng. Nếu muốn dừng, hãy dừng ở thiết lập của từng phần.

### Các bước thiết lập 
> Các bước này đã thay đổi từ v1.3.0.

1. Mở màn hình "Cài đặt hệ thống" từ menu bên trái.
2. Trong danh sách, đặt mục "Cho phép giao tiếp với máy chủ bên ngoài" thành NO.  
![Tắt giao tiếp với máy chủ bên ngoài](../img/quickstart/outside_api.png)
3. Lưu lại. Như vậy là đã thiết lập xong.


[←Quay lại danh sách thiết lập bổ sung](/vi/quickstart_more)
