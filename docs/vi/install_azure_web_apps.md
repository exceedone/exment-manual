# (Dành cho người dùng nâng cao, bản beta) Dựng môi trường bằng Azure Web Apps
<span class="red bold">※Trang này là các bước cũ, dựa trên phiên bản trước Exment v7.0.0 (Laravel6, PHP7.4). Với Exment v7.0.0 (PHP8.2 trở lên, Laravel12), không thể cài đặt nếu làm nguyên theo các bước này. Các bước cài đặt vui lòng xem [Cài đặt thủ công](/vi/quickstart_manual).</span>  

> **Các bước này chưa được kiểm tra với Exment v7.** Để chạy Exment trên Azure, chúng tôi khuyên cài lên máy ảo (Linux) theo [Xây dựng môi trường trên Linux](/vi/install_linux), hoặc dùng [Docker](/vi/install_docker).

Trang này ghi các bước dựng Exment bằng Azure Web Apps.  
Đây là các bước tạo Azure Web Apps và MySQL rồi chạy.

## Lưu ý

- Tùy theo môi trường và phiên bản bạn dùng, có thể không thiết lập được bình thường theo các bước này. Mong bạn thông cảm.

- Các bước này chỉ ghi các bước để chạy Exment trên Azure Web Apps.  
Các kiến thức IT chung về Azure Web Apps không được ghi ở đây. Mong bạn thông cảm.  

## Các bước

### Tạo MySQL
- Tạo MySQL trên Azure Portal.



### Azure Web Apps
- Tạo Azure Web Apps trên Azure Portal.  
Sau đó, truy cập vào resource của Azure.
(cần hình ảnh)


- Từ menu bên trái, chọn "Extensions" → "Composer" và cài composer.

- Từ menu bên trái, chọn "Advanced Tools" rồi chọn "Go".

- Trong GUI của Kudu, chuyển đến đường dẫn sau.
D:\home\site

- Chạy các lệnh sau.

```
composer create-project laravel/laravel  --prefer-dist . "6.*" 
composer require exceedone/exment
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
```
