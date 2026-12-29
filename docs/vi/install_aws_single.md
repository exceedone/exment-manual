# Dựng môi trường bằng AWS - Cấu hình đơn
Đây là các bước cài Exment trên Amazon Linux 2023 của AWS.  
Bắt đầu từ việc cài máy chủ Web, dựng từ chỗ chưa có gì.  
Các bước này dành cho **cấu hình đơn giản với 1 máy chủ Web**.  
※Với cấu hình AWS dự phòng (nhiều máy chủ Web), vui lòng xem [Dựng môi trường bằng AWS - Cấu hình dự phòng](/vi/install_aws).

<figure class="dg" data-dg="aws_single_shape" role="group" aria-label="Cấu hình hoàn chỉnh trên AWS với một máy chủ">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Trình duyệt</b><small>PC, điện thoại của người dùng</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>AWS</div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Một máy chủ Web (EC2)</b><small>Apache, PHP, Exment</small><small>Tệp đính kèm cũng ở máy chủ này</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Cơ sở dữ liệu</b><small>Máy chủ khác, như Amazon RDS</small></div></div>
</div>
</div>
<figcaption>Chỉ có một máy chủ Web. Nếu máy này dừng, Exment cũng dừng. Muốn ít bị gián đoạn hơn, hãy xem trang cấu hình dự phòng</figcaption>
</figure>

<figure class="dg" data-dg="aws_single_flow" role="group" aria-label="Các bước cài Exment lên AWS">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-cloud"></i><div class="dg-t"><b>Tạo máy chủ</b><small>Máy chủ Web (EC2)</small><small>Cơ sở dữ liệu (như Amazon RDS)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h main"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Cài những thứ cần thiết</b><small>Apache, PHP, Composer</small><small>Đặt các tệp của Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">3</i><i class="dg-i i-window"></i><div class="dg-t"><b>Thiết lập ban đầu</b><small>Mở /admin trên trình duyệt</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Bảng điều khiển mở ra</b><small>Trên máy chủ, đặt lại quyền của tệp</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">5</i><i class="dg-i i-shield"></i><div class="dg-t"><b>Sao lưu và kiểm tra</b><small>Tạo bản sao lưu</small><small>Xem màn hình “Kiểm tra bảo mật” và “Tinh chỉnh hiệu năng”</small></div></div>
</div>
<div class="dg-foot box">Các bước này không gồm thiết lập HTTPS, email và tác vụ định kỳ (cron).</div>
<figcaption>Bước 1 và 2 làm trên màn hình AWS và bằng lệnh. Từ bước 3 chủ yếu dùng trình duyệt</figcaption>
</figure>

## Môi trường
Các bước ở trang này được dựng với môi trường sau.
- Amazon Linux 2023
    - AMI Amazon Linux 2023 mới nhất (64-bit (x86))
    - Loại instance : tùy ý (ví dụ : t3.micro)
- Apache 2.4.x
- PHP 8.3.x (php-fpm)
- MySQL 8.4.x (trên máy chủ khác, như Amazon RDS)


## Lưu ý

- Tùy theo môi trường và phiên bản bạn dùng, có thể không thiết lập được đúng theo các bước này. Mong bạn thông cảm.

- Trang này chỉ ghi các bước để chạy Exment trên Linux.  
Các kiến thức IT chung như SSH, tạo cơ sở dữ liệu, lệnh Linux không được ghi ở đây. Mong bạn thông cảm.

- Khi có lỗi trong lúc cài đặt, vui lòng xem [Xử lý sự cố](/vi/troubleshooting).

- Các bước này được soạn dựa trên [hướng dẫn của AWS](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).


## Các bước cài đặt trên Linux

### MySQL (tùy chọn)
Chỉ làm khi cần. Đây là các bước cài MySQL khi dựng riêng máy chủ MySQL.  
※Khi dùng dịch vụ bên ngoài như AWS RDS, không cần các bước phía máy chủ MySQL.  
※Các bước đã được chuyển sang trang [Các bước cài đặt MySQL](/vi/install_mysql).

### Redis (tùy chọn)
※Các bước đã được chuyển sang trang [Thay đổi driver của session và cache](/vi/additional_session_cache_driver).


### Máy chủ Web

- Chạy các lệnh sau để cập nhật package và cài các phần mềm cần thiết.

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※Cài PHP 8.3 cho phù hợp với môi trường hoạt động của Exment 7.3 ([Máy chủ](/vi/server?id=môi-trường-hoạt-động)). `mariadb1011-client-utils` cung cấp lệnh `mysql` và `mysqldump` (Exment dùng khi sao lưu). Dù không cài MySQL trên cùng máy chủ, vẫn cần các lệnh này.

- Chạy các lệnh sau để khởi động php-fpm và Apache, và thiết lập tự khởi động.  
Trên Amazon Linux 2023, Apache chạy PHP thông qua php-fpm.

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- Tạo vùng swap (vùng đĩa được dùng khi thiếu bộ nhớ).

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- Để vùng swap vẫn được dùng sau khi khởi động lại máy chủ.

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- Cài composer.

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- Giúp PHP (php-fpm) tìm thấy composer. Mở tệp thiết lập, xóa dấu `;` ở đầu dòng `;env[PATH] = /usr/local/bin:/usr/bin:/bin`, lưu lại rồi khởi động lại php-fpm.

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- Đổi các giá trị thiết lập của PHP thành giá trị khuyến nghị cho Exment ("Thiết lập khuyến nghị" ở trang [Máy chủ](/vi/server?id=thiết-lập-khuyến-nghị)). Các giá trị của OPcache (giúp PHP chạy nhanh hơn) cũng đặt theo khuyến nghị ở trang [Tinh chỉnh hiệu năng](/vi/tuning). Chạy các lệnh sau để tạo tệp thiết lập và khởi động lại php-fpm.  
Khi thay đổi lượng bộ nhớ sử dụng, thời gian timeout, v.v. nêu ở [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini), cũng hãy sửa tệp này.

~~~
sudo tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
opcache.memory_consumption = 256
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
EOF
sudo systemctl restart php-fpm
~~~

- Sửa httpd.conf.

~~~
sudo vi /etc/httpd/conf/httpd.conf

# Thêm nội dung sau vào cuối tệp

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Khởi động lại apache.

~~~
sudo systemctl restart httpd
~~~

- Thiết lập quyền cho tệp. Chạy lệnh sau.

~~~
# Thêm người dùng ec2-user vào nhóm apache
sudo usermod -a -G apache ec2-user
~~~

- Đặt Exment lên máy chủ. Tải tệp Exment mới nhất và giải nén.  
※Đây là các bước của cách cài đặt đơn giản. Với cài đặt thủ công, hãy xem trang [Cài đặt thủ công](/vi/quickstart_manual) để đặt.

~~~
cd /var/www
sudo wget https://exment.net/downloads/en/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- Thiết lập quyền cho tệp. Chạy các lệnh sau.

~~~
# Thêm quyền tối thiểu
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# Chạy lệnh sau để cấp quyền cho thư mục. Thực hiện 1 hoặc 2
# 1. Với cài đặt đơn giản
sudo php artisan exment:setup-dir --easy=1
# 2. Với cài đặt thủ công
sudo php artisan exment:setup-dir
~~~

※`exment:setup-dir` sẽ hỏi tên người dùng và tên nhóm. Nếu trong `[ ]` hiển thị `ec2-user` và `apache`, hãy nhấn Enter 2 lần mà không nhập gì.

- Trên trình duyệt của máy tính bạn, mở địa chỉ IP của máy chủ Web vừa tạo và hoàn tất cài đặt ban đầu của Exment. Địa chỉ cần mở là `http://(địa chỉ IP của máy chủ)/admin`. Nếu không mở được với `/admin`, hãy mở không có phần đó.  
※Khi phần kiểm tra yêu cầu hệ thống chỉ có cảnh báo, bấm nút để sang bước tiếp theo sẽ hiện "Có mục đang ở trạng thái cảnh báo. Bạn có chắc chắn muốn tiếp tục cài đặt không?". Hãy đọc nội dung cảnh báo, nếu không có vấn đề thì bấm OK để đi tiếp.

- ※Nếu đã cài bằng cách cài đặt đơn giản, hãy chạy lệnh sau sau khi hoàn tất cài đặt ban đầu. Lệnh này trả lại các quyền chỉ cần trong lúc cài đặt.

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- Sau khi hoàn tất cài đặt ban đầu, hãy đặt để người khác không đọc được tệp thiết lập (`.env`).

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~


#### Khi đổi thiết lập máy chủ Web
- Khi đã cập nhật Exment, cập nhật tệp PHP hoặc đổi giá trị thiết lập, hãy chạy lệnh sau. PHP chạy trên php-fpm nên cần khởi động lại php-fpm.

~~~
sudo systemctl restart php-fpm
~~~



## Xử lý khi nâng phiên bản PHP
Khi đổi phiên bản PHP, hãy nâng phiên bản theo các bước sau.  
※Trong lúc nâng phiên bản, không truy cập được Exment.  
※Ví dụ dưới đây là các bước nâng từ PHP 8.2 lên PHP 8.3 trên Amazon Linux 2023. Với phiên bản khác, các bước giống nhau: hãy đổi "8.2" và "8.3" trong lệnh cho phù hợp.  
※Trên Amazon Linux 2023, mỗi phiên bản PHP có package riêng (php8.2, php8.3, v.v.). Mỗi lúc chỉ cài được 1 phiên bản, nên hãy gỡ phiên bản cũ rồi mới cài phiên bản mới.  
※Không thể đổi trực tiếp máy chủ Amazon Linux 2 thành Amazon Linux 2023. Hãy tạo mới máy chủ Amazon Linux 2023, cài Exment theo các bước ở trang này, rồi chuyển dữ liệu bằng [Sao lưu](/vi/backup).  
※Cách nâng phiên bản có thể khác nhau tùy theo môi trường, thời điểm đưa vào, phiên bản và cách cài đặt.  

- Kiểm tra phiên bản PHP hiện tại và các package PHP đã cài.

~~~
php -v
rpm -qa 'php*'
~~~

- Gỡ các package PHP 8.2 đã cài.  
※Các giá trị thiết lập ghi trong `/etc/php.d/99-exment.ini` vẫn còn sau khi gỡ.

~~~
sudo dnf -y remove 'php8.2*'
~~~

- Cài PHP 8.3 và các extension cần thiết.

~~~
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

- Kiểm tra rằng phiên bản PHP là 8.3.X.

~~~
php -v
~~~

- Chạy các lệnh sau. Khi gỡ php-fpm, thiết lập tự khởi động cũng bị tắt, nên hãy bật lại.

~~~
sudo systemctl enable php-fpm
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
