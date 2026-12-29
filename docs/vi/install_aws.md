# (Dành cho người dùng nâng cao, bản beta) Dựng môi trường bằng AWS - Cấu hình dự phòng
Đây là các bước cài Exment trên Amazon Linux 2023 của AWS.  
Bắt đầu từ việc cài máy chủ Web, dựng từ chỗ chưa có gì.  
Các bước này dành cho **cấu hình máy chủ Web dự phòng (nhiều máy)**.  
※Với cấu hình đơn giản 1 máy, vui lòng xem [Dựng môi trường bằng AWS - Cấu hình đơn](/vi/install_aws_single).

Trình tự chung như sau.

1. Tạo mạng (VPC, subnet, Internet gateway, route table, security group)
2. Tạo nơi lưu (AWS S3, MySQL, Redis)
3. Tạo EC2 và cài Exment vào máy chủ Web A
4. Tạo máy chủ Web B từ AMI của máy chủ Web A
5. Tạo load balancer (Amazon Elastic Load Balancing)
6. Trên cả máy chủ Web A và B, thiết lập để dùng load balancer

<figure class="dg" data-dg="aws_shape" role="group" aria-label="Cấu hình dự phòng hoàn chỉnh trên AWS">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Trình duyệt</b><small>PC, điện thoại của người dùng</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>Bộ cân bằng tải</b><small>Chia truy cập cho hai máy</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Máy chủ Web A</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Máy chủ Web B</b><small>Tạo bằng cách sao chép A, cùng Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Cơ sở dữ liệu</b><small>Amazon RDS</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>Tệp</b><small>Amazon S3</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>Trạng thái đăng nhập</b><small>Amazon ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-foot box">Khi làm việc, bạn vào máy chủ Web qua một máy chủ trung gian (bastion).</div>
<figcaption>Cả hai máy chủ Web dùng chung cơ sở dữ liệu, tệp và trạng thái đăng nhập, để khi một máy dừng vẫn dùng tiếp máy kia</figcaption>
</figure>

<figure class="dg" data-dg="aws_order" role="group" aria-label="Thứ tự tạo cấu hình dự phòng trên AWS và những chỗ sửa .env">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-share"></i><div class="dg-t"><b>Tạo mạng</b><small>VPC, subnet, route table, security group</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>Tạo nơi lưu trữ</b><small>Tệp: Amazon S3</small><small>Cơ sở dữ liệu: Amazon RDS</small><small>Trạng thái đăng nhập: ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-server"></i><div class="dg-t"><b>Tạo máy chủ Web A</b><small>Ghi giá trị của S3 và Redis vào .env</small><small>Cài đặt Exment trên trình duyệt</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>Sao chép A để tạo B</b><small>Tạo từ AMI (image) của A</small><small>.env cũng giống A</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray h"><i class="dg-n corner">5</i><i class="dg-i i-share"></i><div class="dg-t"><b>Tạo bộ cân bằng tải</b><small>Đăng ký cả A và B</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">6</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Thêm giá trị cho bộ cân bằng tải vào .env</b><small>Dùng cùng giá trị trên A và B</small></div></div>
</div>
<figcaption>Bạn sửa .env ở bước 3 và 6: bước 3 chỉ trên A, bước 6 trên cả A và B</figcaption>
</figure>

## Môi trường
Các bước ở trang này được dựng với cấu hình sau.
- VPC
- Subnet
    - Public A
    - Public B
- Route table
- Internet gateway
- Security group
- Amazon S3
- Amazon RDS
    - MySQL 8.4.x
- Amazon ElastiCache
    - Redis OSS 7.1
- Amazon Linux 2023-A
    - AMI Amazon Linux 2023 mới nhất
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-B
    - AMI Amazon Linux 2023 mới nhất
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-máy chủ trung gian (bastion)
    - AMI Amazon Linux 2023 mới nhất
- Amazon Elastic Load Balancing
    - Application Load Balancer


## Lưu ý

- Tùy theo môi trường và phiên bản bạn dùng, có thể không thiết lập được đúng theo các bước này. Mong bạn thông cảm.

- Trang này chỉ ghi các bước để chạy Exment trên Linux.  
Các kiến thức IT chung như AWS, SSH, tạo cơ sở dữ liệu, lệnh Linux không được ghi ở đây. Mong bạn thông cảm.

- **Các bước này giả định được thực hiện bằng tài khoản quản trị. Khi người dùng không phải tài khoản quản trị thực hiện, hãy thêm "sudo" vào đầu lệnh**.

- Khi có lỗi trong lúc cài đặt, vui lòng xem [Xử lý sự cố](/vi/troubleshooting).

- Các bước này được soạn dựa trên [hướng dẫn của AWS](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).

## Các bước

### VPC
Tạo VPC với thiết lập sau.

- Tên : tùy ý (ví dụ : exment-vpc)
- IPv4 CIDR block : XXX.XXX.0.0/16 (ví dụ : 172.31.0.0/16)
- IPv6 CIDR block : không có
- Tenancy : Default
- Nếu DNS resolution và DNS hostnames đang tắt, hãy đổi từng mục thành "Enabled"

### Subnet
Tạo subnet với thiết lập sau.

#### Public subnet A
- Tên : tùy ý (ví dụ : exment-subnet-public1)
- VPC : VPC đã tạo ở trên
- Availability Zone : ap-northeast-1a
- IPv4 CIDR block : XXX.XXX.1.0/24 (ví dụ : 172.31.1.0/24)

#### Public subnet B
- Tên : tùy ý (ví dụ : exment-subnet-public2)
- VPC : VPC đã tạo ở trên
- Availability Zone : ap-northeast-1c
- IPv4 CIDR block : XXX.XXX.2.0/24 (ví dụ : 172.31.2.0/24)


### Internet gateway
- Tên : tùy ý (ví dụ : exment-igw)
- Sau khi tạo, attach vào VPC vừa tạo

### Route table
- Trong VPC vừa tạo, route table đã được tạo tự động.  
Có thể sửa Name. (ví dụ : exment-rt)

- Chọn route table đó, ở tab "Routes" phía dưới trang, thêm nội dung sau.
    - Destination : 0.0.0.0/0
    - Target : Internet Gateway (Internet gateway đã tạo ở trên)

- Ở tab "Subnet associations" phía dưới trang, thêm public subnet A và public subnet B.


### Security group
Tạo các security group với thiết lập sau.

#### Security group-SSH
- Tên : tùy ý (ví dụ : exment-sg-ssh)
- Mô tả : tùy ý (ví dụ : exment-sg-ssh)
- VPC : VPC đã tạo ở trên

■Sau khi tạo, thêm inbound rule
- Type : SSH
- Port : 22
- Source : địa chỉ IP thực hiện kết nối SSH
- VPC : VPC đã tạo ở trên

#### Security group-SSH private
- Tên : tùy ý (ví dụ : exment-sg-ssh-private)
- Mô tả : tùy ý (ví dụ : exment-sg-ssh-private)
- VPC : VPC đã tạo ở trên

■Sau khi tạo, thêm inbound rule
- Type : SSH
- Port : 22
- Source :  (group ID của "Security group-SSH")
- VPC : VPC đã tạo ở trên

#### Security group-Web
- Tên : tùy ý (ví dụ : exment-sg-web)
- Mô tả : tùy ý (ví dụ : exment-sg-web)

■Sau khi tạo, thêm inbound rule
- Type : HTTP
- Port : 80
- Source : 0.0.0.0/0, ::/0

Khi đặt listener của load balancer là HTTPS, thêm cả rule sau.
- Type : HTTPS
- Port : 443
- Source : 0.0.0.0/0, ::/0

#### Security group-MySQL
- Tên : tùy ý (ví dụ : exment-sg-mysql)
- Mô tả : tùy ý (ví dụ : exment-sg-mysql)

■Sau khi tạo, thêm inbound rule
- Type : MYSQL/Aurora
- Port : 3306
- Source : (group ID của "Security group-Web")

#### Security group-Redis
- Tên : tùy ý (ví dụ : exment-sg-redis)
- Mô tả : tùy ý (ví dụ : exment-sg-redis)

■Sau khi tạo, thêm inbound rule
- Type : Custom TCP Rule
- Port : 6379
- Source : (group ID của "Security group-Web")


### AWS S3
- Tạo bucket của AWS S3 và IAM.  
※Tham khảo: [超簡単！LaravelでS3を利用する手順](https://qiita.com/tiwu_official/items/ecb115a92ebfebf6a92f) (tiếng Nhật)  
Hãy làm phần "S3用のIAMを作成" (tạo IAM cho S3) và "Bucketの作成" (tạo bucket) ở URL trên.  
※Hãy tạo 4 loại bucket: "dùng cho tệp đính kèm", "dùng cho tệp sao lưu", "dùng cho plugin", "dùng cho template".


### MySQL
> Ở đây ghi thiết lập khi tạo MySQL bằng Amazon RDS. Cũng có thể dựng bằng cách tạo riêng một instance, cài MySQL và kết nối từ từng máy chủ Web.  
Cách cài MySQL lên máy chủ vui lòng xem [Các bước cài đặt MySQL](/vi/install_mysql).

- Engine : MySQL
- Version : 8.4.x
- DB instance identifier : tùy ý (ví dụ : exment-db)
- DB instance class : tùy ý (ví dụ : db.t4g.micro)
- Tên người dùng, mật khẩu : tự đặt
- Virtual Private Cloud : VPC vừa tạo
- Thiết lập kết nối bổ sung
    - VPC security group : Security group-MySQL
    - Availability Zone : không chỉ định


### Redis
> Ở đây ghi thiết lập khi tạo Redis bằng ElastiCache. Cũng có thể dựng bằng cách tạo riêng một instance, cài Redis và kết nối từ từng máy chủ Web.  
※Cách cài Redis lên máy chủ đã được chuyển sang trang [Thay đổi driver của session và cache](/vi/additional_session_cache_driver).

- Cluster engine : Redis OSS
- Tên : tùy ý (ví dụ : exment-redis)
- Engine version compatibility : 7.1
- Port : 6379
- Node type : tùy ý (ví dụ : cache.t4g.micro)
- Subnet group : tạo mới
    - Tên : tùy ý (ví dụ : exment-redis-subnet)
    - VPC : VPC vừa tạo
    - Subnet : nhập tất cả thông tin
- Security group : Security group-Redis


### EC2
Tạo 2 loại EC2 instance. (Máy chủ trung gian và 1 máy chủ Web. Máy chủ Web thứ 2 sẽ được nhân bản sau)  
Máy chủ trung gian (bastion) là máy chủ được kết nối trước khi kết nối SSH đến máy chủ Web.

#### Máy chủ trung gian
- AMI : Amazon Linux 2023 AMI (64-bit (x86), bản mới nhất)
- Instance size : tùy ý (ví dụ : t3.nano)
- Số instance : 1
- Network : VPC vừa tạo
- Subnet : tùy ý
- Auto-assign Public IP : Enable
- Tag : key-Name, value-tùy ý (ví dụ : exment-step)
- Security group : Security group-SSH

#### Máy chủ Web
- AMI : Amazon Linux 2023 AMI (64-bit (x86), bản mới nhất)
- Instance size : tùy ý (ví dụ : t3.micro)
- Số instance : 1
- Network : VPC vừa tạo
- Subnet : Public subnet A
- Auto-assign Public IP : Enable
- Tag : key-Name, value-tùy ý (ví dụ : exment-web1)
- Security group : Security group-SSH private, Security group-Web


### Máy chủ Web-A

#### Kết nối đến máy chủ Web-A
- Kết nối đến **máy chủ trung gian** bằng SSH.

- Gửi key cần để kết nối đến EC2 instance (ở đây gọi là "exment_key.pem") lên máy chủ trung gian.

- Chạy lệnh sau để đổi quyền của SSH key.

~~~
chmod 700 exment_key.pem
~~~

- Chạy lệnh sau để kết nối SSH đến máy chủ Web A.

~~~
ssh -i ~/exment_key.pem ec2-user@(địa chỉ IP private của máy chủ Web A)
~~~

#### Thiết lập máy chủ Web

- Chạy các lệnh sau để cập nhật package và cài các phần mềm cần thiết.

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※Cài PHP 8.3 cho phù hợp với môi trường hoạt động của Exment 7.3 ([Máy chủ](/vi/server?id=môi-trường-hoạt-động)). `mariadb1011-client-utils` cung cấp lệnh `mysql` và `mysqldump` (Exment dùng khi sao lưu).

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

- Đổi các giá trị thiết lập của PHP thành giá trị khuyến nghị cho Exment ("Thiết lập khuyến nghị" ở trang [Máy chủ](/vi/server?id=thiết-lập-khuyến-nghị)). Các giá trị của OPcache (giúp PHP chạy nhanh hơn) cũng đặt theo khuyến nghị ở trang [Tinh chỉnh hiệu năng](/vi/tuning). Chạy các lệnh sau để tạo tệp thiết lập và khởi động lại php-fpm.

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

- Để kết nối đến Redis và AWS S3, chạy các lệnh sau.

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- Sửa tệp .env.

~~~

# Thay đổi các giá trị thiết lập đã có
CACHE_STORE=redis #Nơi lưu cache. Chỉ tên mà config/cache.php của trang đọc mới được dùng, nên hãy ghi cả hai
CACHE_DRIVER=redis
SESSION_DRIVER=redis #Khi đổi nơi lưu session. Sửa thành redis
REDIS_CLIENT=predis #Dùng "predis" đã cài ở trên để kết nối Redis
REDIS_HOST=127.0.0.1 #Tên host của redis
REDIS_PASSWORD=XXXXXX #Mật khẩu của redis, chỉ ghi khi đã đặt
REDIS_PORT=6379 #Số cổng của redis, chỉ ghi khi không phải 6379


# Thêm mới các giá trị thiết lập
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
AWS_ACCESS_KEY_ID=(access key của S3)
AWS_SECRET_ACCESS_KEY=(secret access key của S3)
AWS_DEFAULT_REGION=(region của S3. Ví dụ: ap-northeast-1)
AWS_BUCKET_EXMENT=(bucket AWS S3 dùng cho tệp đính kèm)
AWS_BUCKET_BACKUP=(bucket AWS S3 dùng cho sao lưu)
AWS_BUCKET_TEMPLATE=(bucket AWS S3 dùng cho template)
AWS_BUCKET_PLUGIN=(bucket AWS S3 dùng cho plugin)
~~~

※Không thêm các giá trị dành cho load balancer ở đây. Hãy thêm ở mục "[Khác](/vi/install_aws?id=Khác)" sau khi đã tạo load balancer.

- Trên trình duyệt của máy tính của bạn, mở địa chỉ IP của máy chủ Web đã tạo và hoàn tất cài đặt ban đầu của Exment. Địa chỉ cần mở là `http://(địa chỉ IP của máy chủ)/admin`. Nếu không mở được với `/admin`, hãy mở không có phần đó.  
※Khi phần kiểm tra yêu cầu hệ thống chỉ có cảnh báo, bấm nút để sang bước tiếp theo sẽ hiện "Có mục đang ở trạng thái cảnh báo. Bạn có chắc chắn muốn tiếp tục cài đặt không?". Hãy đọc nội dung cảnh báo, nếu không có vấn đề thì bấm OK để đi tiếp.

- ※Khi cài bằng cách cài đặt đơn giản, sau khi cài đặt ban đầu xong, hãy chạy lệnh sau. Lệnh này trả lại các quyền chỉ cần khi cài đặt.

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


#### Thiết lập AMI của máy chủ Web

Tạo AMI (image của máy chủ) của máy chủ Web, dùng khi làm dự phòng máy chủ Web, v.v.

- Ở menu EC2 của AWS Console, bấm "Actions" → "Image" → "Create Image".

- Nhập tên image, v.v. (ví dụ : exment-ami) và tạo image.

- Sau vài phút, image vừa tạo sẽ có ở "AMIs" trong menu bên trái.


#### Tạo máy chủ Web B từ AMI
- Ở "AMIs" trong menu bên trái, chọn image đã tạo ở trên và bấm nút "Launch".

Tạo máy chủ Web với thiết lập sau.
  - Instance size : tùy ý (ví dụ : t3.micro)
  - Số instance : 1
  - Network : VPC vừa tạo
  - Subnet : Public subnet B
  - Auto-assign Public IP : Enable
  - Tag : key-Name, value-tùy ý (ví dụ : exment-web2)
  - Security group : Security group-SSH private, Security group-Web


### Amazon Elastic Load Balancing
- Loại load balancer : Application Load Balancer
- Tên : tùy ý (ví dụ : exment-alb)
- Listener : HTTP hoặc HTTPS
- VPC : VPC đã tạo
- Availability Zone : chọn tất cả
- Security group : Security group-Web
- Target group : tùy ý (ví dụ : exment-alb-tg)
- Instance của target group : chọn 2 máy chủ Web đã tạo và thêm vào "Registered"

Khi thiết lập xong, có thể truy cập máy chủ Web thông qua DNS của load balancer.


### Khác
Sau khi tạo load balancer, hãy thiết lập để dùng load balancer trên **cả máy chủ Web A và B**.

- Thêm các giá trị của [Thiết lập khi dùng reverse proxy](/vi/additional_reverse_proxy) vào tệp `.env`. Dùng cùng giá trị trên cả hai máy chủ.  
Nếu listener của load balancer là HTTPS và kết nối với máy chủ Web là HTTP, hãy thêm cả `ADMIN_HTTPS=true`.
- Tạo lại bộ nhớ đệm cấu hình. Thay đổi trong `.env` chỉ có hiệu lực sau khi chạy lệnh này.

~~~
cd /var/www/exment
sudo -u apache php artisan config:cache
~~~

- Khởi động lại php-fpm.

~~~
sudo systemctl restart php-fpm
~~~


## Xử lý khi nâng phiên bản PHP
Đã chuyển sang ["Xử lý khi nâng phiên bản PHP" của trang Dựng môi trường bằng AWS - Cấu hình đơn](/vi/install_aws_single?id=xử-lý-khi-nâng-phiên-bản-php).
