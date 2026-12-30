# Các bước cài đặt MySQL
Đây là các bước cài và thiết lập MySQL để dùng MySQL với Exment.  
※Các bước có thể khác nhau tùy theo hệ điều hành, phiên bản, thời điểm cài đặt, v.v.  

Hãy xem một trong hai phần sau, tùy theo máy chủ bạn dùng.

| Máy chủ | Phần cần xem |
| ---- | ---- |
| Windows | "Thiết lập MySQL (Windows)" ở dưới |
| Linux | "Thiết lập MySQL (Linux)" ở dưới (các bước chia theo việc đã có MySQL5.7 hay chưa) |


## Thiết lập MySQL (Windows)


- Khuyến nghị: trước khi nâng cấp, hãy [sao lưu cơ sở dữ liệu](https://dev.mysql.com/doc/refman/8.4/ja/mysqldump-sql-format.html).

- Nếu muốn dùng tiếp dữ liệu của MySQL 5.7, trước khi dừng MySQL hãy đọc mục "Khi đã có MySQL5.7" trong "Thiết lập MySQL (Linux)" bên dưới. Bản 8.4 mới cài không có dữ liệu của 5.7.

- (Khi MySQL đang chạy) Mở Command Prompt với quyền quản trị và dừng MySQL.  
Nhập "Command Prompt" vào "thanh tìm kiếm" bên phải nút Start.  
Bấm chuột phải vào "Command Prompt" hiện ở dòng trên cùng của "Best match".  
Từ menu hiện ra, chọn "Run as administrator".
![Màn hình cài đặt MySQL](../img/xampp/mysql_cmd1.png)   

~~~
net stop mysql57
net stop mysql80
~~~

- Mở trang sau và tải MySQL.  
※MySQL Installer chỉ có cho dòng MySQL 8.0. Với MySQL 8.1 trở lên (kể cả 8.4), hãy tải MySQL Server dạng MSI hoặc ZIP.  
[MySQL Community Server Downloads](https://downloads.mysql.com/archives/community/)  

- Chọn "8.4.X" ở Select Version, và chọn hệ điều hành là Windows (x86, 64-bit).  
![Màn hình cài đặt MySQL](../img/xampp/mysql18.png)

- Tải một trong các mục sau.
	- MSI Installer
![Màn hình cài đặt MySQL](../img/xampp/mysql19.png)

- Chạy tệp MSI đã tải và cài đặt theo hướng dẫn trên màn hình (wizard).
	- Ở màn hình Welcome, bấm "Next".

	- Đồng ý với License Agreement và bấm "Next".

	- Ở Setup Type, chọn "Complete".

		![Màn hình cài đặt MySQL](../img/xampp/mysql21.png)
	- Bấm "Install".

	- Khi cài đặt xong, kiểm tra xem "Run MySQL Configurator" đã được đánh dấu chưa rồi bấm "Finish".

- Khi cài đặt MSI xong, MySQL Server Configurator tự động mở.
	- Ở "Welcome to the MySQL Server Configurator", bấm "Next".

- Ở Data Directory, để nguyên giá trị ban đầu và bấm "Next".

- Type and Networking:
	- Config Type: Development Computer
	- Connectivity: TCP/IP (cổng mặc định là 3306)
	- Bấm "Next".

		![Màn hình cài đặt MySQL](../img/xampp/mysql33.png)

- Accounts and Roles: đặt mật khẩu của người dùng root rồi bấm "Next".

	![Màn hình cài đặt MySQL](../img/xampp/mysql34.png)

- Windows Service: đặt tên dịch vụ (ví dụ: MySQL84) rồi bấm "Next".

	![Màn hình cài đặt MySQL](../img/xampp/mysql35.png)

- Ở Server File Permissions, để nguyên giá trị ban đầu và bấm "Next".

- Bỏ qua Sample Databases và bấm "Next".

- Ở Apply Configuration, bấm "Execute"; khi xong, bấm "Next" rồi "Finish".

	![Màn hình cài đặt MySQL](../img/xampp/mysql38.png)

- Sửa my.ini. (C:\ProgramData\MySQL\MySQL Server 8.4\my.ini)

~~~
# Thêm nội dung sau vào cuối tệp

local-infile=1
~~~

- Khởi động lại MySQL. (Tên dịch vụ khác nhau tùy theo môi trường)

~~~
net stop MySQL84
net start MySQL84
~~~

### Thêm biến môi trường 

- Trong Explorer, bấm chuột phải vào "This PC" rồi bấm "Properties".
![Biến môi trường của MySQL](../img/xampp/mysql_command1.png)

- Bấm "Advanced system settings".
![Biến môi trường của MySQL](../img/xampp/mysql_command2.png)

- Bấm "Environment Variables".  
![Biến môi trường của MySQL](../img/xampp/mysql_command3.png)

- Bấm "Path" trong "User variables" rồi bấm "Edit".  
![Biến môi trường của MySQL](../img/xampp/mysql_command4.png)


- Nếu có dòng "C:\Program Files\MySQL\MySQL Server 5.7\bin" thì xóa đi.
![Biến môi trường của MySQL](../img/xampp/mysql_command_env1.png)

- Bấm "New" và thêm dòng sau.  
 "C:\Program Files\MySQL\MySQL Server 8.4\bin"   
![Biến môi trường của MySQL](../img/xampp/mysql_command_env4.png)

- Sau khi nhập, đóng tất cả các hộp thoại đang mở bằng "OK".  


## Thiết lập MySQL (Linux)
Đây là các bước cài MySQL trên Linux.  
※Nếu cần, hãy thêm sudo vào đầu lệnh.  
※Ở đây giải thích các bước cho AlmaLinux 9, Rocky Linux 9 và RHEL 9.

Các bước khác nhau tùy theo việc MySQL5.7 đã được cài hay chưa.

| Trạng thái hiện tại | Phần cần xem |
| ---- | ---- |
| Đã cài MySQL5.7 | "Khi đã có MySQL5.7 (cập nhật MySQL5.7 → MySQL8.4)" |
| Chưa cài MySQL5.7 | "Khi chưa có MySQL5.7 (cài mới MySQL8.4)" |

<figure class="dg" data-dg="mysql_choose" role="group" aria-label="Cách chọn phương pháp cài MySQL (Linux)">
<div class="dg-row">
<div class="dg-group wide c-gray"><div class="dg-title"><i class="dg-i i-data"></i>Đã cài MySQL 5.7</div>
<div class="dg-node c-green main"><i class="dg-i i-share"></i><div class="dg-t"><b>Có thể chuẩn bị máy chủ mới</b><span class="dg-chips"><span>Khuyến nghị</span></span><small>Cách A: chuyển dữ liệu</small><small>Máy chủ cũ vẫn giữ nguyên</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-update"></i><div class="dg-t"><b>Chỉ có một máy chủ</b><small>Cách B: nâng cấp máy chủ hiện tại</small><small>Theo thứ tự 5.7 → 8.0 → 8.4. Không thể bỏ qua 8.0</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>Chưa cài MySQL 5.7</div>
<div class="dg-node c-blue main"><i class="dg-i i-download"></i><div class="dg-t"><b>Cài mới</b><small>Đến mục cài mới MySQL 8.4</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Sao lưu trước tiên</b><span class="dg-chips"><span>Nên</span></span><small>Bản dump cơ sở dữ liệu và toàn bộ thư mục Exment</small><small>Kiểm tra các tệp không rỗng</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Cài thẳng 8.4 khi vẫn giữ dữ liệu của 5.7</b><span class="dg-chips"><span>Không nên</span></span><small>MySQL sẽ không khởi động</small></div></div>
</div>
<figcaption>Chọn cách theo tình trạng hiện tại và số máy chủ có thể dùng. Nếu có dữ liệu của 5.7, hãy sao lưu trước</figcaption>
</figure>

### Khi đã có MySQL5.7 (cập nhật MySQL5.7 → MySQL8.4)
**Không cài thẳng 8.4 khi vẫn giữ dữ liệu của MySQL 5.7. MySQL sẽ không khởi động.** Nếu muốn dùng tiếp dữ liệu của 5.7, hãy chuyển theo một trong hai cách dưới đây.

- <span class="red bold">Trước khi bắt đầu, hãy tạo bản dump của cơ sở dữ liệu và sao lưu toàn bộ thư mục Exment.</span> Hãy tự kiểm tra rằng các tệp có tồn tại và không rỗng.
- **Khi muốn quay lại:** với cách A bên dưới, chỉ cần đổi `DB_HOST` trong `.env` về máy chủ cũ. Hãy giữ máy chủ cũ một thời gian. Dữ liệu nhập sau khi chuyển không có trên máy chủ cũ.
- <span class="red bold">Hãy coi như dữ liệu đã dùng với phiên bản mới không thể đưa về phiên bản cũ.</span> Nhà phát hành không hỗ trợ đưa MySQL 8.x về 5.7 ([tài liệu MySQL](https://dev.mysql.com/doc/refman/8.4/en/downgrading.html), tiếng Anh). Nếu đã nâng cấp chính máy chủ đó (cách B), cách quay lại duy nhất là dựng lại từ bản sao lưu.

#### Cách A (khuyến nghị): chuẩn bị máy chủ mới và chuyển dữ liệu
Máy chủ cũ không bị động đến nên đây là cách an toàn nhất. Máy chủ mới có thể là một cổng khác trên cùng máy hoặc một máy chủ khác. Trong ví dụ, cơ sở dữ liệu là `exment_database`, người dùng là `exment_user`; hãy đổi theo `.env` của trang bạn.

<figure class="dg" data-dg="mysql_move" role="group" aria-label="Toàn cảnh cách A">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-data"></i><div class="dg-t"><b>Máy chủ cũ</b><small>MySQL 5.7</small><small>Giữ lại một thời gian</small></div></div>
<div class="dg-arrow"><span>Tạo bản dump<em>mysqldump</em></span></div>
<div class="dg-node c-teal"><i class="dg-i i-file"></i><div class="dg-t"><b>exment.sql</b><small>Kiểm tra dòng cuối là “Dump completed on …”</small></div></div>
<div class="dg-arrow"><span>Nạp bản dump<em>mysql</em></span></div>
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>Máy chủ mới</b><small>MySQL 8.4</small><small>Tạo trước cơ sở dữ liệu trống và người dùng</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-gear"></i><div class="dg-t"><b>.env của Exment</b><small>Đổi DB_HOST sang máy chủ mới</small></div></div>
</div>
<div class="dg-foot box">Khi muốn quay lại, đổi DB_HOST về máy chủ cũ. Dữ liệu nhập sau khi chuyển không có trên máy chủ cũ.</div>
<figcaption>Không động đến máy chủ cũ, chỉ sao chép dữ liệu sang. Cuối cùng chuyển kết nối của Exment</figcaption>
</figure>

1. **Chuẩn bị máy chủ mới.** Cách cài máy chủ mới xem mục "Khi chưa có MySQL5.7 (cài mới MySQL8.4)" bên dưới. Chạy lệnh sau trên cả hai máy chủ và kiểm tra **múi giờ giống nhau**. Nếu khác, sau khi chuyển, ngày giờ tạo và cập nhật sẽ hiện bị lệch.

   ~~~
   SELECT @@system_time_zone, @@global.time_zone, NOW();
   ~~~

2. Đưa Exment vào chế độ bảo trì, dừng cron và các queue worker.

   ~~~
   php artisan down --render="errors::503"
   ~~~

3. Tạo bản dump từ máy chủ cũ. **Không được bỏ `--default-character-set=utf8mb4`.** Nếu thiếu, MySQL 5.7 sẽ đổi emoji, v.v. thành "?".

   **Với máy chủ MySQL, hãy dùng `mysqldump` của MySQL.** Nếu `mysqldump --version` hiện "MariaDB", bản dump đó không nạp lại được vào MySQL ([chi tiết](/vi/backup?id=mysqldump-mysql)).

   ~~~
   mysqldump -h (máy chủ cũ) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --result-file=exment.sql exment_database
   ~~~

   **Khi lấy dump của máy chủ MariaDB**, hãy thêm cả `--skip-add-locks`. Với 10.11.17 đến 10.11.19 và 11.4.11 đến 11.4.13, hãy thêm cả `--skip-disable-keys` ([chi tiết](/vi/backup?id=mysqldump-mariadb)).

   <span class="red bold">Nếu máy chủ mới nằm trên cùng máy tính với cổng khác, hãy thêm `-h 127.0.0.1 -P (cổng)` vào mọi lệnh.</span> Nếu không, bạn có thể nạp nhầm bản dump vào máy chủ cũ.

4. Tạo cơ sở dữ liệu trống và người dùng trên máy chủ mới.

   ~~~
   CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'exment_user'@'%' IDENTIFIED BY '(mật khẩu)';
   GRANT ALL ON exment_database.* TO 'exment_user'@'%';
   ~~~

5. Nạp bản dump. Hãy dùng `mysql` đi kèm máy chủ mới.

   ~~~
   mysql -h (máy chủ mới) -u root -p --default-character-set=utf8mb4 exment_database < exment.sql
   ~~~

6. Đổi `DB_HOST` trong `.env` (và `DB_PORT` nếu cổng khác) sang máy chủ mới.

   ~~~
   DB_HOST=(máy chủ mới)
   ~~~

7. Nếu hiện "Connected" là đã kết nối được. Kết thúc chế độ bảo trì và kiểm tra ngay: đăng nhập được, danh sách có cùng số dữ liệu và cùng ngày giờ như trước, lưu được dữ liệu. Nếu ổn, chạy lại cron và các worker.

   ~~~
   php artisan config:clear
   php artisan exment:check-connection
   php artisan up
   ~~~

- Kiểm tra dòng cuối của bản dump là "-- Dump completed on ...".
- Nếu hiện "you need (at least one of) the PROCESS privilege(s)", hãy thêm `--no-tablespaces` vào `mysqldump`.
- Đặt `local_infile=1` trên máy chủ mới để dùng được chức năng khôi phục của Exment.
- Bản dump cũng chứa mật khẩu và các bí mật khác. Xong việc, hãy chuyển đến nơi an toàn hoặc xóa đi.

#### Cách B: nâng cấp chính máy chủ hiện tại
Dành cho trường hợp chỉ có một máy chủ. <span class="red bold">Nếu dừng giữa chừng, chỉ còn cách dựng lại từ bản sao lưu.</span> Các bước chi tiết xem tài liệu của nhà phát hành.

- **Từ MySQL 5.7, trước tiên lên 8.0, sau đó mới lên 8.4.** Không thể bỏ qua 8.0 ([tài liệu MySQL](https://dev.mysql.com/doc/refman/8.4/en/upgrade-paths.html), tiếng Anh). Khi chúng tôi thử cài 8.4 trên thư mục dữ liệu của 5.7, MySQL không khởi động. Các bước từ 5.7 lên 8.0 có [tại đây](https://dev.mysql.com/doc/refman/8.0/en/upgrading.html) (tiếng Anh).
- **Trước khi lên 8.4, hãy đổi phương thức mật khẩu của người dùng khi còn ở 8.0.** Người dùng tạo từ 5.7 vẫn giữ phương thức cũ (`mysql_native_password`), mà 8.4 ban đầu không dùng được. Nếu không đổi, cả Exment lẫn root đều không đăng nhập được. Hãy đổi mọi người dùng có `plugin` trong `mysql.user` là `mysql_native_password`, kể cả `root` (giữ nguyên `mysql.session` và `mysql.sys`).

  ~~~
  SELECT user, host, plugin FROM mysql.user;
  ALTER USER 'exment_user'@'%' IDENTIFIED WITH caching_sha2_password BY '(mật khẩu)';
  ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '(mật khẩu)';
  ~~~

### Khi chưa có MySQL5.7 (cài mới MySQL8.4)
- Cài MySQL8.4 và khởi động.
<div style="margin-left: 2em;">※rpm khác nhau tùy theo phiên bản hệ điều hành.</div>
<div style="margin-left: 2em;">Ví dụ, với AlmaLinux9.5, nếu là</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">thì lệnh sẽ là</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# Cài mysql-community-server và bật tự khởi động
sudo dnf -y install mysql-community-server
sudo systemctl enable mysqld
sudo systemctl start mysqld
~~~



- Xem mật khẩu ban đầu của MySQL.

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#Log như sau được xuất ra, hãy xem mật khẩu
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
~~~

- Thiết lập ban đầu cho MySQL. Chạy lệnh sau.

~~~
mysql_secure_installation

Enter password for user root: (nhập mật khẩu vừa sao chép)

New password: (nhập mật khẩu mới)
Re-enter new password: (nhập mật khẩu mới)

Change the password for root? : n

Remove anonymous users? : y #Xóa tài khoản người dùng ẩn danh
Disallow root login remotely? : y # Xóa tài khoản root truy cập được từ ngoài localhost
Remove test database and access to it? : y # Xóa cơ sở dữ liệu test
Reload privilege tables now? : y #Đọc lại bảng privilege
~~~

- Đăng nhập MySQL. Khi được hỏi mật khẩu, hãy nhập mật khẩu đã đặt ở trên.

~~~
mysql -u root -p
~~~
- (Tùy chọn) Tắt chính sách mật khẩu. Khi đang đăng nhập, hãy chạy lệnh sau.  
※Trong MySQL 8.4, chính sách mật khẩu hoạt động dưới dạng component (validate_password). Nếu ghi "validate_password=OFF" vào my.cnf, MySQL sẽ không khởi động được.

~~~
UNINSTALL COMPONENT 'file://component_validate_password';
~~~
- Sửa my.cnf.

~~~
vi /etc/my.cnf

# Thêm nội dung sau vào cuối tệp

local-infile=1
~~~

- Khởi động lại MySQL.

~~~
sudo systemctl restart mysqld
~~~

- Tạo cơ sở dữ liệu và người dùng cho Exment. Hãy chạy một trong hai cách dưới đây, tùy theo máy chủ cài Exment.  
※Ở đây, tên cơ sở dữ liệu là "exment_database", người dùng là "exment_user".

**Khi dùng Exment và MySQL trên cùng một máy chủ**

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(mật khẩu cho exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'localhost';
FLUSH PRIVILEGES;
~~~

Vậy là MySQL đã sẵn sàng. Không cần thiết lập tường lửa ở bước tiếp theo.

**Khi dùng Exment trên máy chủ khác**  
※Ở đây, địa chỉ IP của nơi kết nối (máy chủ Exment) là "192.168.137.%".

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(mật khẩu cho exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- **(Chỉ khi dùng Exment trên máy chủ khác)** Trong thiết lập tường lửa, chỉ cho phép truy cập MySQL từ địa chỉ IP của nơi kết nối.  
※Ở đây, địa chỉ IP của nơi kết nối là "192.168.137.%".

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~
