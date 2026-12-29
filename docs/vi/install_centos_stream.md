# Dựng môi trường bằng Linux (các bước chi tiết)
Đây là các bước cài Exment trên máy chủ Linux. Bạn làm từng bước một và kiểm tra ở mỗi bước.  
Nếu đã quen với các lệnh Linux, bạn cũng có thể dùng [các bước ngắn gọn](/vi/install_linux).  
Bắt đầu từ việc cài máy chủ Web, dựng từ chỗ chưa có gì.

Trình tự chung như sau.

1. (Nếu cần) Chuẩn bị MySQL và Redis
2. Cài PHP, Apache và composer lên máy chủ Web
3. Đặt các tệp của Exment và thiết lập quyền
4. Thực hiện cài đặt ban đầu của Exment trên trình duyệt
5. Thiết lập Task schedule (cron)

<figure class="dg" data-dg="linux_shape" role="group" aria-label="Cấu hình hoàn chỉnh trên Linux">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Trình duyệt</b><small>PC, điện thoại của người dùng</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Máy chủ Linux</div>
<div class="dg-node c-blue main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Apache và PHP</b><small>Bên ngoài chỉ thấy thư mục public</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Exment</b><small>/var/www/exment</small><small>Tệp đính kèm cũng ở đây</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Cơ sở dữ liệu</b><small>MySQL. Có thể đặt ở máy chủ khác</small></div></div>
</div>
</div>
<figcaption>Dùng Exment từ trình duyệt qua máy chủ Web. Dữ liệu vào cơ sở dữ liệu, tệp vào thư mục Exment</figcaption>
</figure>

<!-- mv:server_linux -->
**Xem video (82 giây)**  
Toàn bộ các bước, từ máy chủ Linux trống đến lần đăng nhập đầu tiên.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_linux_en.webp" width="1280" height="720" aria-label="Dựng môi trường bằng Linux" style="max-width:100%;height:auto"><source src="/media/howto/server_linux_x.mp4" type="video/mp4"><track kind="captions" srclang="vi" label="Tiếng Việt" src="/docs/media/howto/server_linux_vi.vtt" default></video>

<small>Giọng đọc: tiếng Anh, Kokoro (giọng tổng hợp), có phụ đề tiếng Việt. Dữ liệu và tên trên màn hình là giả định.</small>
<!-- /mv:server_linux -->

## Môi trường
Các bước ở trang này được dựng với môi trường sau.  
- CentOS Stream
- Apache 2.4
- PHP 8.3.x
- MySQL 8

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
Thực hiện theo thứ tự sau. Sau mỗi bước, hãy kiểm tra xem có lỗi nào hiển thị không.

#### 1. Cập nhật các gói và cài các công cụ cần thiết

~~~ bash
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~

#### 2. Cài PHP 8.3

- Thêm kho Remi, nơi cung cấp PHP 8.3, và EPEL cần cho kho này.

~~~ bash
dnf install epel-release -y
dnf install https://rpms.remirepo.net/enterprise/remi-release-9.rpm -y
dnf install dnf-utils -y
~~~

- Chuyển sang dùng PHP 8.3.

~~~ bash
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Kiểm tra đã chuyển chưa. Nếu trong danh sách remi-8.3 có [e] là được.

~~~ bash
dnf module list php
~~~

- Cài PHP và các thư viện liên quan.

~~~ bash
dnf install php php-cli php-common php-mbstring php-mysqli php-dom php-gd php-zip php-sodium php-process -y
~~~

- Kiểm tra phiên bản. Nếu hiển thị "PHP 8.3.…" là xong.

~~~ bash
php -v
~~~

#### 3. Cài Apache và khởi động
Dòng thứ hai giúp Apache tự khởi động cả khi máy chủ khởi động lại.

~~~ bash
dnf install httpd -y
systemctl enable httpd.service
systemctl start httpd.service
~~~

#### 4. Cho phép truy cập Web trên tường lửa
※Hãy thay đổi nội dung thiết lập theo mức bảo mật cần thiết.

~~~ bash
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

#### 5. Cài composer

~~~ bash
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer
~~~

- Gắn lại nhãn SELinux để Apache cũng chạy được composer.

~~~ bash
restorecon /usr/local/bin/composer
~~~

- Giúp PHP (php-fpm) tìm thấy composer. Mở tệp thiết lập, xóa dấu `;` ở đầu dòng `;env[PATH] = /usr/local/bin:/usr/bin:/bin` rồi lưu lại.

~~~ bash
vi /etc/php-fpm.d/www.conf
~~~

- Kiểm tra. Nếu hiển thị phiên bản, ví dụ "Composer version 2.…", là xong.

~~~ bash
sudo -u apache /usr/local/bin/composer --version
~~~

※Hãy chạy composer bằng người dùng thường hoặc apache, không chạy bằng root. Nếu chạy bằng root, composer hỏi "Continue as root/super user [yes]?" và dừng cho đến khi bạn trả lời.

#### 6. Thay đổi giá trị thiết lập PHP
Tạo tệp thiết lập với các giá trị khuyến nghị cho Exment (xem "Thiết lập khuyến nghị" ở [Thiết lập máy chủ](/vi/server?id=thiết-lập-khuyến-nghị)).  
Khi thay đổi lượng bộ nhớ sử dụng, thời gian timeout, v.v. nêu ở [Thay đổi giá trị thiết lập PHP](/vi/additional_php_ini), cũng hãy sửa tệp này.

~~~ bash
tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
EOF
~~~

#### 7. Chỉ công khai thư mục "public" của Exment
Tạo tệp thiết lập cho Apache. <span class="red bold">Chỉ thư mục `public` của Exment được công khai trên Web.</span> Nếu công khai thư mục `exment`, tệp thiết lập chứa mật khẩu (.env) có thể bị đọc từ bên ngoài.

~~~ bash
tee /etc/httpd/conf.d/exment.conf <<'EOF'
<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
EOF
~~~

#### 8. (Khuyến nghị) Thêm người dùng đăng nhập vào nhóm apache
Khi đó người dùng đăng nhập có thể sửa các tệp trong thư mục exment. Nhóm có hiệu lực sau khi bạn kết nối lại bằng SSH.  
※Hãy thay `(tên người dùng đăng nhập)` bằng tên người dùng của bạn.

~~~ bash
usermod -aG apache (tên người dùng đăng nhập)
~~~

#### 9. (Chỉ khi cơ sở dữ liệu ở máy chủ khác) Cài lệnh mysql
Exment dùng các lệnh `mysql` và `mysqldump`, ví dụ khi sao lưu. Nếu cài MySQL trên cùng máy chủ thì không cần bước này.

- Thêm kho của MySQL.

~~~ bash
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y
~~~

- Kiểm tra xem có tìm thấy `mysql-community-client` không.

~~~ bash
dnf search mysql-community-client
~~~

- Cài đặt.

~~~ bash
dnf -y install mysql-community-client
~~~

Nếu hiển thị "Error: Unable to find a match: mysql-community-client", hãy chạy lệnh sau rồi cài lại.

~~~ bash
dnf -y module disable mysql
~~~

#### 10. Đặt các tệp của Exment
Tải Exment mới nhất về và giải nén.  
※Đây là các bước của cách cài đặt đơn giản. Với cài đặt thủ công, hãy xem trang [Cài đặt thủ công](/vi/quickstart_manual) để đặt các tệp.

~~~ bash
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

#### 11. Thiết lập quyền của tệp

- Đổi chủ sở hữu của thư mục thành người dùng chạy Apache (apache).

~~~ bash
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment
~~~

- Cấp quyền cho các thư mục mà Exment ghi vào. Tùy cách cài đặt, **chỉ chạy một trong hai** lệnh sau.  
Lệnh sẽ hỏi tên người dùng và tên nhóm. Vì đã hiển thị sẵn `[apache]`, bạn chỉ cần nhấn Enter hai lần.

~~~ bash
# Với cài đặt đơn giản
php artisan exment:setup-dir --easy=1
~~~

~~~ bash
# Với cài đặt thủ công
php artisan exment:setup-dir
~~~

- Khởi động lại Apache và PHP (php-fpm).

~~~ bash
systemctl restart php-fpm httpd
~~~

#### 12. Thêm thiết lập SELinux
SELinux là chức năng bảo mật của Linux, giới hạn nơi Apache được ghi và được kết nối tới. <span class="red bold">Không cần tắt SELinux.</span> Chỉ thêm những quyền mà Exment cần.  
※Nếu kết quả của `getenforce` là "Disabled" thì không cần bước này.

- Cài các lệnh dùng để thiết lập.

~~~ bash
dnf install -y policycoreutils-python-utils
~~~

- Cho phép ghi vào hai thư mục mà Exment luôn ghi. Quyền này cần để lưu nhật ký, tệp đính kèm, plugin, v.v.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"
~~~

- (Chỉ với cài đặt đơn giản) Cho phép ghi vào những nơi chỉ dùng trong lúc cài đặt. Sau khi xong, bạn trả lại ở bước 14.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"
~~~

- Áp dụng các thiết lập đến đây vào các tệp.

~~~ bash
restorecon -R /var/www/exment
~~~

- Cho phép kết nối tới cơ sở dữ liệu. Cần cả khi cơ sở dữ liệu ở cùng máy chủ.

~~~ bash
setsebool -P httpd_can_network_connect_db on
~~~

- (Chỉ khi cần) Nếu dùng các chức năng kết nối ra ngoài bằng https, như Webhook hoặc tin mới của Exment trên trang đầu, hãy cho phép cả kết nối ra ngoài.

~~~ bash
setsebool -P httpd_can_network_connect on
~~~

#### 13. Thực hiện cài đặt ban đầu trên trình duyệt
Trên trình duyệt của máy tính của bạn, mở `http://(địa chỉ IP của máy chủ)/admin`. Khi màn hình cài đặt hiển thị, hãy làm theo các bước của [cài đặt đơn giản](/vi/quickstart_easy). Nếu không mở được với `/admin`, hãy mở không có phần đó.

#### 14. (Chỉ với cài đặt đơn giản) Trả lại quyền
Sau khi cài đặt ban đầu xong, hãy chạy các lệnh sau. Các lệnh này trả lại những quyền chỉ cần khi cài đặt.  
Ở đây lệnh cũng hỏi tên người dùng và tên nhóm. Bạn chỉ cần nhấn Enter hai lần.

~~~ bash
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1
~~~

Cũng gỡ các quyền SELinux chỉ cần trong lúc cài đặt.

~~~ bash
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※Trước khi khôi phục bản sao lưu từ màn hình, hãy thêm lại quyền cho "những nơi chỉ dùng trong lúc cài đặt" ở bước 12.

#### 15. Thiết lập quyền của tệp thiết lập
Đặt quyền để người khác không đọc được tệp thiết lập (`.env`).

~~~ bash
chmod 640 /var/www/exment/.env
~~~

#### 16. Thiết lập Task schedule (cron)
Thông báo và sao lưu tự động không chạy nếu chưa thiết lập cron. Hãy thiết lập theo trang [Task schedule](/vi/additional_task_schedule).

## Khi không hoạt động

| Hiện tượng | Điều cần kiểm tra |
| --- | --- |
| Mở trên trình duyệt nhưng không có phản hồi | Thiết lập tường lửa ở bước 4. Với máy chủ đám mây, hãy cho phép cổng 80 cả trong thiết lập của dịch vụ đám mây (như security group của AWS) |
| Hiển thị trang thử của Apache, không phải Exment | Nội dung tệp thiết lập ở bước 7, và đã chạy `systemctl restart httpd` sau khi tạo tệp chưa |
| Có lỗi "Permission denied" hoặc không ghi được vào .env | Quyền ở bước 11 và thiết lập SELinux ở bước 12 |
| Hiển thị "Không thể xác nhận việc cài đặt Composer." | `restorecon` ở bước 5 và thiết lập `env[PATH]` trong www.conf. Sau khi sửa, hãy chạy `systemctl restart php-fpm` |
| Phiên bản của `php -v` không phải 8.3 | Làm lại từ "Chuyển sang dùng PHP 8.3" ở bước 2 |
| Không kết nối được cơ sở dữ liệu | Tên máy chủ, cổng, quyền của người dùng và thiết lập `setsebool` ở bước 12. Nếu cơ sở dữ liệu là MariaDB, hãy chọn loại "MariaDB" |

Với các lỗi khác, vui lòng xem [Xử lý sự cố](/vi/troubleshooting).
