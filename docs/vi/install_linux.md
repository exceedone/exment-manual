# Dựng môi trường bằng Linux (các bước ngắn gọn)
Đây là các bước cài Exment trên máy chủ Linux. Đây là các bước ngắn gọn dành cho người đã quen với các lệnh Linux.  
Nếu bạn làm lần đầu, hoặc muốn vừa làm vừa kiểm tra từng bước, hãy xem [các bước chi tiết](/vi/install_centos_stream).  
Bắt đầu từ việc cài máy chủ Web, dựng từ chỗ chưa có gì.

Trình tự chung như sau.

1. (Nếu cần) Chuẩn bị MySQL và Redis
2. Cài PHP, Apache và composer lên máy chủ Web
3. Đặt các tệp của Exment và thiết lập quyền
4. Thực hiện cài đặt ban đầu của Exment trên trình duyệt

## Môi trường
Các bước ở trang này được dựng với môi trường sau.  
- AlmaLinux 9.9, Rocky Linux 9.9 (tương thích Red Hat Enterprise Linux 9)
- Apache 2.4.62
- PHP 8.3.x (repository Remi)
- MySQL 8.4

## Lưu ý

- Tùy theo môi trường và phiên bản bạn dùng, có thể không thiết lập được đúng theo các bước này. Mong bạn thông cảm.

- Trang này chỉ ghi các bước để chạy Exment trên Linux.  
Các kiến thức IT chung như SSH, tạo cơ sở dữ liệu, lệnh Linux không được ghi ở đây. Mong bạn thông cảm.  

- **Các bước này giả định được thực hiện bằng tài khoản quản trị. Khi người dùng không phải tài khoản quản trị thực hiện, hãy thêm "sudo" vào đầu lệnh**.

- Khi có lỗi trong lúc cài đặt, vui lòng xem [Xử lý sự cố](/vi/troubleshooting).


## Các bước cài đặt trên Linux

### MySQL (tùy chọn)
Chỉ làm khi cần. Đây là các bước cài MySQL khi dựng riêng máy chủ MySQL.  
※Khi dùng dịch vụ bên ngoài như AWS RDS, không cần các bước phía máy chủ MySQL.  
※Các bước đã được chuyển sang trang [Các bước cài đặt MySQL](/vi/install_mysql).

### Redis (tùy chọn)
※Các bước đã được chuyển sang trang [Thay đổi driver của session và cache](/vi/additional_session_cache_driver).

### Máy chủ Web
- Trước tiên, cập nhật các package hiện có và cài các thư viện cần thiết.  

~~~
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~


- Cài package cấu hình của repository Remi và EPEL cần để dùng nó.

~~~
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm  
dnf install -y https://rpms.remirepo.net/enterprise/remi-release-9.rpm
~~~

- Chuyển repository dùng cho package php.

~~~
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Kiểm tra package PHP đang dùng và danh sách các package PHP dùng được.  
Nếu remi-8.3 có [e] thì OK.

~~~
dnf module list php
~~~

- Cài Apache, php và các thư viện liên quan.

~~~
dnf install -y httpd php php-cli php-common php-fpm php-mbstring php-mysqlnd php-xml php-gd php-zip php-sodium php-intl php-bcmath php-opcache php-process
~~~

- Kiểm tra rằng phiên bản PHP là 8.3.  

~~~
php -v
~~~

- Khởi động php-fpm và Apache, và thiết lập để chúng tự khởi động.  
Trên RHEL 9 và các OS tương thích, Apache chạy PHP thông qua php-fpm.

~~~
systemctl enable php-fpm httpd
systemctl start php-fpm httpd
~~~

- Thiết lập tường lửa.  
※Hãy đổi nội dung thiết lập cho phù hợp với mức bảo mật cần thiết.

~~~
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

- Cài composer.  

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer

# Gắn lại nhãn SELinux
restorecon /usr/local/bin/composer
~~~

- Sửa php.ini khi cần.  
Đặc biệt, khi thay đổi lượng bộ nhớ sử dụng, thời gian timeout, v.v. nêu ở [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini), hãy sửa tệp này.

~~~
vi /etc/php.ini
~~~

- Sửa httpd.conf.

~~~
vi /etc/httpd/conf/httpd.conf

# Thêm nội dung sau vào cuối tệp

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Khởi động lại php-fpm và Apache. Khi thay đổi php.ini, cũng cần khởi động lại php-fpm.

~~~
systemctl restart php-fpm httpd
~~~

- (Khuyến nghị) Thêm người dùng đăng nhập vào nhóm apache. Như vậy, người dùng đăng nhập có thể tự do sửa các tệp trong thư mục exment. Nhóm được áp dụng sau khi kết nối lại SSH.  
※Hãy thay `(tên người dùng đăng nhập)` bằng tên người dùng của bạn.

~~~
usermod -aG apache (tên người dùng đăng nhập)
~~~

- **(Chỉ khi không cài MySQL trên cùng máy chủ)**  
Dù không cài MySQL trên cùng máy chủ, vẫn cần cài mysql client để chạy được lệnh mysql.  
※Khi cài MySQL trên cùng máy chủ, hãy bỏ qua bước này.

~~~
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# Cài mysql-community-client
dnf -y install mysql-community-client
~~~


- Đặt Exment lên máy chủ. Tải tệp Exment mới nhất và giải nén.  
※Đây là các bước của cách cài đặt đơn giản. Với cài đặt thủ công, hãy xem trang [Cài đặt thủ công](/vi/quickstart_manual) để đặt.

~~~
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

- Thiết lập quyền cho tệp. Chạy các lệnh sau.

~~~
# Thêm quyền tối thiểu
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment

# Chạy lệnh sau để cấp quyền người dùng và nhóm cho thư mục. Thực hiện 1 hoặc 2
# ※Khi thiếu quyền, hãy chạy với quyền mạnh hơn, ví dụ thêm sudo
# 1. Với cài đặt đơn giản
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# 2. Với cài đặt thủ công
php artisan exment:setup-dir --user=apache --group=apache
~~~

- Giữ SELinux (chức năng bảo mật của Linux, giới hạn nơi Apache được ghi và được kết nối tới) ở trạng thái bật và thêm những quyền mà Exment cần.  
※Nếu kết quả của `getenforce` là "Disabled" thì không cần bước này.

~~~
dnf install -y policycoreutils-python-utils

# Cho phép ghi vào các thư mục mà Exment luôn ghi
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"

# Chỉ với cài đặt đơn giản: cho phép ghi vào những nơi chỉ dùng trong lúc cài đặt
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"

# Áp dụng thiết lập vào các tệp
restorecon -R /var/www/exment

# Cho phép kết nối tới cơ sở dữ liệu (cần cả khi ở cùng máy chủ)
setsebool -P httpd_can_network_connect_db on
~~~

- (Chỉ khi cần) Nếu dùng các chức năng kết nối ra ngoài bằng https, như Webhook hoặc tin mới của Exment trên trang đầu, hãy cho phép cả kết nối ra ngoài.

~~~
setsebool -P httpd_can_network_connect on
~~~

- Trên trình duyệt của máy tính của bạn, mở địa chỉ IP của máy chủ Web đã tạo và hoàn tất cài đặt ban đầu của Exment. Địa chỉ cần mở là `http://(địa chỉ IP của máy chủ)/admin`. Nếu không mở được với `/admin`, hãy mở không có phần đó.

- ※Khi cài bằng cách cài đặt đơn giản, sau khi cài đặt ban đầu xong, hãy chạy lệnh sau. Lệnh này trả lại các quyền chỉ cần khi cài đặt.

~~~
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache

# Gỡ các quyền SELinux chỉ cần trong lúc cài đặt
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※Nếu SELinux là "Disabled" thì không cần các dòng `semanage` và `restorecon`.
※Trước khi khôi phục bản sao lưu từ màn hình, hãy thêm lại quyền cho "những nơi chỉ dùng trong lúc cài đặt".

- Đặt quyền để người khác không đọc được tệp thiết lập (`.env`).

~~~
chmod 640 /var/www/exment/.env
~~~
