# (Dành cho người dùng nâng cao, bản beta) Dựng môi trường bằng Azure Web Apps
Đây là các bước cài Exment trên Azure App Service (Web Apps) chạy Linux, cùng với Azure Database for MySQL.

> **Chúng tôi đã chạy thử các bước này đến cuối trên Azure thực tế.**
> - Ngày thử và cấu hình: 30/12/2026; Exment 7.3.23; App Service (Linux, PHP 8.3) gói Basic B1; Azure Database for MySQL Flexible Server 8.4 loại B1ms
> - Đã chạy được: cài đặt, hiển thị màn hình, lịch tác vụ, sao lưu và khôi phục, cập nhật
> - Chưa thử: gói giá lớn hơn B1, chạy Web app trên nhiều instance, Azure Blob Storage, Redis, mạng ảo (VNet)
>
> Ở gói Basic B1, lệnh khởi động mất thời gian (bước 7). Khi dùng cho môi trường production, hãy cân nhắc cả cách cài lên máy ảo (Linux) theo [Xây dựng môi trường trên Linux](/vi/install_linux), hoặc dùng [Docker](/vi/install_docker).

Trình tự chung như sau.

1. Tạo MySQL
2. Tạo Web app
3. Đặt thư mục gốc tài liệu (document root) là `public`
4. Thiết lập PHP
5. Đặt Exment lên Web app
6. Cài đặt
7. Thiết lập lịch tác vụ (WebJobs)
8. Quyết định nơi lưu tệp và phiên (khi scale out)

<figure class="dg" data-dg="azure_shape" role="group" aria-label="Cấu hình hoàn chỉnh trên Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Trình duyệt</b><small>PC, điện thoại của người dùng</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Azure</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>App Service (ứng dụng Web)</div>
<div class="dg-node c-blue h main"><i class="dg-i i-window"></i><div class="dg-t"><b>Exment</b><small>Chạy trên nginx và PHP</small></div></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-file"></i><div class="dg-t"><b>Thư mục /home</b><small>Chứa Exment và tệp đính kèm</small><small>Vẫn còn sau khi khởi động lại</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-clock"></i><div class="dg-t"><b>Lịch tác vụ</b><small>Đặt WebJobs để gọi mỗi phút</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-i i-data"></i><div class="dg-t"><b>Cơ sở dữ liệu</b><small>Azure Database for MySQL</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment chạy trong ứng dụng Web, dữ liệu vào MySQL trên Azure. Thay đổi ở ngoài /home sẽ mất khi khởi động lại</figcaption>
</figure>

## Cấu hình
Trang này dựng theo cấu hình sau.

- Azure App Service (Linux)
    - Runtime: PHP 8.3 ([môi trường hoạt động](/vi/server?id=môi-trường-hoạt-động) của Exment 7.3 là PHP 8.2 trở lên, khuyến nghị 8.3)
    - Máy chủ Web: nginx (có sẵn trong môi trường PHP của App Service)
    - Gói giá: Basic trở lên (để dùng "Always on")
- Azure Database for MySQL - Flexible Server
    - MySQL 8.4 (cũng dùng được 8.0, nhưng hỗ trợ tiêu chuẩn của Azure cho 8.0 kết thúc vào 2027-01-31)
- Chỉ khi cần
    - Azure Blob Storage (nơi lưu tệp đính kèm và các tệp khác)
    - Azure Managed Redis (nơi lưu phiên và bộ nhớ đệm, khi chạy Web app trên nhiều instance)

Trong App Service, chỉ các thư mục dưới `/home` là được giữ lại (không mất khi khởi động lại, và được dùng chung giữa các instance). Đặt Exment vào `/home/site/wwwroot`. Các thay đổi ở nơi khác sẽ mất khi khởi động lại.

## Lưu ý

- Tùy môi trường và phiên bản đang dùng, có thể không thiết lập được đúng như các bước này. Mong bạn thông cảm.
- Trang này chỉ ghi các bước để chạy Exment trên Azure App Service. Không giải thích các kiến thức IT chung như thao tác Azure, SSH, cơ sở dữ liệu. Mong bạn thông cảm.
- Trong các lệnh, hãy thay `<resource-group-name>` và `<app-name>` bằng tên resource group và tên Web app của bạn. Chạy các lệnh `az` ở [Azure Cloud Shell](https://shell.azure.com) hoặc nơi tương tự.
- Nếu có lỗi khi cài đặt, vui lòng xem [Xử lý sự cố](/vi/troubleshooting) và mục "[Khi gặp sự cố](/vi/install_azure_web_apps?id=khi-gặp-sự-cố)" của trang này.
- Các bước này dựa trên [Hướng dẫn: Ứng dụng PHP với MySQL và Redis](https://learn.microsoft.com/en-us/azure/app-service/tutorial-php-mysql-app) và [Cấu hình ứng dụng PHP](https://learn.microsoft.com/en-us/azure/app-service/configure-language-php?pivots=platform-linux) của Microsoft.

## Các bước

### 1. Tạo MySQL
Trên Azure portal, tạo "Azure Database for MySQL flexible server".

- Phiên bản: 8.4
- Compute + storage: tùy ý (khi bắt đầu nhỏ, ví dụ Burstable B1ms)
- Tên người dùng và mật khẩu quản trị: tự đặt
- Mạng: một trong hai cách sau
    - **Public access**: bật "Allow public access from any Azure service within Azure to this server". ※Thiết lập này cho phép mọi kết nối từ Azure, kể cả từ subscription của khách hàng khác. Hãy luôn đặt mật khẩu khó đoán. Nếu muốn giới hạn thêm nơi kết nối, hãy tắt thiết lập này, và sau khi tạo Web app, chỉ thêm địa chỉ IP gửi đi (outbound IP) của Web app vào quy tắc tường lửa.
    - **Private access (VNet integration)**: đặt MySQL bên trong mạng ảo. Web app cũng cần "VNet integration" với cùng mạng ảo đó.

※Nếu chọn "MySQL - Flexible Server" ở tab "Database" của màn hình tạo Web app, bạn cũng có thể tạo cùng lúc Web app, mạng ảo và MySQL (private) (đây là cách trong hướng dẫn của Microsoft).

Mặc định, Azure Database for MySQL chỉ nhận kết nối được mã hóa (TLS 1.2) (`require_secure_transport = ON`). Hãy giữ nguyên thiết lập này.

#### Cơ sở dữ liệu và người dùng cho Exment
Kết nối tới MySQL và tạo một cơ sở dữ liệu **trống** cho Exment, cùng người dùng có thể dùng cơ sở dữ liệu đó. Khi kết nối từ máy tính của bạn, trước hết thêm địa chỉ IP của máy vào quy tắc tường lửa, rồi kết nối như sau (tệp chứng chỉ là [DigiCert Global Root G2](https://cacerts.digicert.com/DigiCertGlobalRootG2.crt.pem)).

~~~
mysql -h (tên máy chủ).mysql.database.azure.com -u (tên người dùng quản trị) -p --ssl-mode=REQUIRED --ssl-ca=DigiCertGlobalRootG2.crt.pem
~~~

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'%' IDENTIFIED BY '(mật khẩu)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'%';
~~~

※Nếu MySQL chỉ có thể truy cập từ bên trong mạng ảo của Web app, bạn cũng có thể kết nối từ SSH ở bước 6.

### 2. Tạo Web app
Trên Azure portal, chọn "App Service" → "Create" → "Web App", và tạo với các thiết lập sau.

- Publish: Code
- Runtime stack: PHP 8.3
- Operating system: Linux
- Region: tùy ý (cùng region với MySQL)
- Gói giá: Basic trở lên  
※Khi thử ở Basic B1, màn hình phần lớn mở trong 2–3 giây, đôi khi 4–8 giây, và riêng việc khởi động một lệnh `php artisan` mất khoảng 30 giây. Thời gian thay đổi tùy mức độ tải lúc đó. Chúng tôi chưa kiểm tra tốc độ của các gói giá lớn hơn B1.  
※Với subscription mới, các gói giá có thể chọn đôi khi bị giới hạn (xem "[Khi gặp sự cố](/vi/install_azure_web_apps?id=khi-gặp-sự-cố)").

Sau khi tạo, mở "Settings" → "Configuration" → "General settings" của Web app và thiết lập như sau.

- Always on: On  
※Nếu để Off (mặc định), ứng dụng sẽ dừng sau 20 phút không có truy cập, và lịch tác vụ ở bước 7 sẽ không chạy. Always on dùng được ở gói giá Basic trở lên.
- HTTPS Only: On

Khi thiết lập bằng Azure CLI, dùng lệnh sau.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --always-on true
~~~

### 3. Đặt thư mục gốc tài liệu là `public`
Exment (Laravel) dùng thư mục `public` làm lối vào của trang Web. Môi trường PHP của App Service chạy bằng nginx, và mặc định lối vào là `/home/site/wwwroot`.  
Nếu sửa trực tiếp tệp cấu hình nginx (`/etc/nginx/sites-available/default`), nó sẽ trở lại như cũ khi khởi động lại. Vì vậy, hãy để tệp cấu hình trong thư mục Exment và sao chép nó mỗi lần ứng dụng khởi động.

**(1) Tạo tệp tên `default` trong thư mục gốc của Exment.**  
Nội dung sau là mẫu của Microsoft ([default của laravel-tasks](https://github.com/Azure-Samples/laravel-tasks/blob/main/default)), có thêm kích thước tệp có thể tải lên (`client_max_body_size`). Mặc định, nginx không nhận tệp lớn hơn 1MB. Để tải lên tệp đến giá trị khuyến nghị của Exment (10MB), hãy đặt lớn hơn tệp một chút, vì yêu cầu còn chứa các giá trị khác của biểu mẫu. Khi thử, với `10M` thì tệp đúng 10MB (10.485.760 byte) bị từ chối với "413", còn với `20M` thì được nhận. Hãy đặt `post_max_size` ở bước 4 cùng giá trị.

~~~
server {
    listen 8080;
    listen [::]:8080;
    root /home/site/wwwroot/public;
    index  index.php index.html index.htm;
    server_name  example.com www.example.com;
    port_in_redirect off;
    client_max_body_size 20M;

    location / {
        index  index.php index.html index.htm hostingstart.html;
        try_files $uri $uri/ /index.php?$args;
    }

    location = /50x.html {
        root   /html/;
    }

    # Disable .git directory
    location ~ /\.git {
        deny all;
        access_log off;
        log_not_found off;
    }

    location ~ [^/]\.php(/|$) {
        fastcgi_split_path_info ^(.+?\.php)(|/.*)$;
        fastcgi_pass 127.0.0.1:9000;
        include fastcgi_params;
        fastcgi_param HTTP_PROXY "";
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_param QUERY_STRING $query_string;
        fastcgi_intercept_errors on;
        fastcgi_connect_timeout         300;
        fastcgi_send_timeout           3600;
        fastcgi_read_timeout           3600;
        fastcgi_buffer_size 128k;
        fastcgi_buffers 4 256k;
        fastcgi_busy_buffers_size 256k;
        fastcgi_temp_file_write_size 256k;
    }
}
~~~

※Hãy lưu tệp này với ký tự xuống dòng LF (nếu để CRLF của Windows, có thể không chạy đúng).

**(2) Thiết lập lệnh khởi động (startup command).**  
Ở "Settings" → "Configuration" → "Stack settings" của Web app, nhập lệnh sau vào "Startup Command" rồi lưu.

~~~
cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload
~~~

Khi thiết lập bằng Azure CLI, dùng lệnh sau.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --startup-file "cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload"
~~~

Tệp `default` sẽ được đặt lên cùng với Exment ở bước 5.

### 4. Thiết lập PHP

#### Extension
Môi trường PHP 8.3 của App Service đã có sẵn các extension mà Exment cần (gd (có FreeType), mbstring, intl, zip, bcmath, pdo_mysql, sodium, opcache, v.v.).  
Bạn có thể kiểm tra các extension đã cài bằng cách chạy `php -m` trong SSH ở bước 6.

#### Giá trị php.ini
Đổi các giá trị php.ini theo [thiết lập khuyến nghị](/vi/server?id=thiết-lập-khuyến-nghị) của Exment. Đặt một tệp .ini vào `/home/site/ini`, và thiết lập để PHP đọc thư mục đó.

**(1) Thêm app setting `PHP_INI_SCAN_DIR`.**  
Chạy lệnh sau (cũng có thể thêm ở "Settings" → "Environment variables" → "App settings" trên portal).

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings PHP_INI_SCAN_DIR="/usr/local/etc/php/conf.d:/home/site/ini"
~~~

※`/usr/local/etc/php/conf.d` là thư mục cấu hình ban đầu. Đừng xóa nó; hãy thêm `/home/site/ini` phía sau, ngăn cách bằng `:`. Nếu xóa thư mục ban đầu, nginx sẽ trả về 404.

**(2) Tạo tệp .ini trong SSH.**  
Mở SSH bằng "Development Tools" → "SSH" → "Go" của Web app, và chạy các lệnh sau. Tệp được ghi bằng `echo`.

~~~
cd /home/site
mkdir ini
echo "memory_limit = 512M" >> ini/exment.ini
echo "max_input_vars = 10000" >> ini/exment.ini
echo "upload_max_filesize = 10M" >> ini/exment.ini
echo "post_max_size = 20M" >> ini/exment.ini
echo "max_file_uploads = 100" >> ini/exment.ini
echo "max_execution_time = 180" >> ini/exment.ini
~~~

**(3) Khởi động lại Web app** ("Restart" ở "Overview").

### 5. Đặt Exment lên Web app
Đặt các tệp của Exment lên App Service. Ở đây, bạn tạo thư mục Exment trên máy tính của mình, nén thành zip rồi deploy.

#### (1) Tạo thư mục Exment trên máy tính
Cài PHP 8.3 và composer trên máy tính, rồi tạo thư mục Exment theo các bước của [Cài đặt thủ công](/vi/quickstart_manual).  
※Hãy dùng cùng phiên bản PHP với App Service (8.3).

~~~
composer create-project "laravel/laravel=12.*" exment
cd exment
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- Lệnh `composer config audit.ignore PKSA-2q83-1815-s24b` cần khi dùng Composer 2.9 trở lên. Bước kiểm tra bảo mật các gói phụ thuộc của Composer 2.9 trở lên chặn thư viện PDF cũ mà Exment dùng (tecnickcom/tcpdf 6) vì cảnh báo `PKSA-2q83-1815-s24b`, nên lệnh `composer require exceedone/exment` ở sau dừng với lỗi. Cảnh báo này liên quan đến việc tải tệp từ Internet vào PDF; Exment không dùng chức năng đó. Lệnh này chỉ bỏ qua đúng cảnh báo này. Khi Exment chuyển sang thư viện PDF mới thì không cần nữa.

Tiếp theo, mở `.env` và đổi các giá trị sau. Các giá trị khác (ngôn ngữ, múi giờ, v.v.) giống mục "Thay đổi .env" của [Cài đặt thủ công](/vi/quickstart_manual). **Hãy đổi `.env` trước lệnh `composer require` ở dưới.**

~~~
APP_URL=https://(tên Web app).azurewebsites.net

DB_CONNECTION=mysql
DB_HOST=(tên máy chủ).mysql.database.azure.com
DB_PORT=3306
DB_DATABASE=exment_database
DB_USERNAME=exment_user
DB_PASSWORD=(mật khẩu)
# Chứng chỉ để kết nối tới Azure Database for MySQL bằng kết nối được mã hóa (có sẵn trong App Service)
MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt

APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# Trong App Service, HTTPS được nhận ở bộ cân bằng tải, và yêu cầu đến Web app bằng HTTP
ADMIN_HTTPS=true
ADMIN_USE_APP_URL=true
ADMIN_TRUST_PROXY_IPS=*
~~~

- Về ý nghĩa của `ADMIN_HTTPS` và các giá trị khác, vui lòng xem [Thiết lập khi dùng reverse proxy](/vi/additional_reverse_proxy).
- `MYSQL_ATTR_SSL_CA` là thiết lập được `config/database.php` của Laravel 12 đọc. Máy tính của bạn có thể không có tệp này, nên đừng chạy các xử lý cơ sở dữ liệu của Exment trên máy tính.

Tiếp theo, cài Exment.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
~~~

※Khi thử, nếu PC không kết nối được MySQL của Azure, các lệnh `php artisan` trên PC (như `package:discover` ở cuối `composer require`) đôi khi dừng vài phút. Khi đó, hãy chạy lệnh với `DB_HOST=127.0.0.1` ở phía trước (ví dụ `DB_HOST=127.0.0.1 php artisan passport:keys`). Giá trị chỉ đổi trong lệnh đó, `.env` không đổi.

Cuối cùng, đặt tệp `default` ở bước 3 vào thư mục này (cùng chỗ với `artisan`).

#### (2) Đưa giá trị .env vào app settings (tùy chọn)
Nếu không muốn đưa thông tin bí mật như mật khẩu vào zip, bạn có thể đưa các giá trị của `.env` vào "App settings" của Web app. App settings được truyền cho PHP dưới dạng biến môi trường, và được mã hóa khi lưu. Khi có biến môi trường cùng tên, Laravel dùng biến môi trường thay cho `.env`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings DB_PASSWORD="(mật khẩu)"
~~~

- Khi đổi app settings, Web app sẽ khởi động lại.
- **APP_KEY** là khóa dùng để mã hóa dữ liệu. Nó được ghi vào `.env` khi chạy `composer create-project`. Khi đưa vào app settings, hãy sao chép nguyên giá trị trong `.env`. Nếu trống, hãy dùng giá trị tạo bằng `php artisan key:generate --show` trên máy tính. **Nếu đổi APP_KEY sau khi cài đặt, dữ liệu đã mã hóa sẽ không đọc được nữa.**
- Chúng tôi chưa kiểm tra lịch tác vụ ở bước 7 có đọc được giá trị của app settings hay không. Lúc đầu, khuyến nghị ghi các giá trị vào `.env`.

#### (3) Nén zip và deploy
Nén **nội dung** của thư mục Exment thành zip (không đưa chính thư mục vào: khi mở zip, `artisan` và `public` phải nằm ở cấp trên cùng). Trên Windows, chạy các lệnh sau bằng WSL, Git Bash hoặc tương tự.

~~~
cd exment
zip -r ../exment.zip .
~~~

Deploy lên App Service bằng lệnh sau. Nội dung được giải nén vào `/home/site/wwwroot`, và Web app khởi động lại.

~~~
az webapp deploy --resource-group <resource-group-name> --name <app-name> --src-path ../exment.zip
~~~

- Mặc định, deploy bằng zip không chạy build (`composer install`). Ở các bước trên, `vendor` đã có trong zip nên cứ để như vậy (nếu đặt app setting `SCM_DO_BUILD_DURING_DEPLOYMENT=true`, `composer install` sẽ chạy khi deploy).
- Giới hạn kích thước zip là 2.048 MB.
- **Ngay sau khi đổi thiết lập hoặc khởi động lại, hãy chờ 2–3 phút rồi mới deploy.** Nếu deploy khi Web app đang khởi động lại, có thể thất bại với lỗi 502.
- **Khi hiện "504" hoặc "GatewayTimeout", đừng làm lại ngay.** Ở Basic B1, lệnh hết thời gian chờ sau khoảng 4 phút, nhưng việc deploy vẫn tiếp tục và thành công sau khoảng 6 phút. Hãy xác nhận đã xong bằng lệnh sau, hoặc ở "Logs" của "Deployment Center" trên portal.

~~~
az webapp log deployment list --resource-group <resource-group-name> --name <app-name>
~~~

- Cũng có thể dùng cách deploy khác, như GitHub Actions.

※Bạn cũng có thể dùng zip cho [Cài đặt đơn giản](/vi/quickstart_easy) (`https://exment.net/downloads/en/exment.zip`). Khi giải nén sẽ có thư mục `exment`. Hãy làm theo thứ tự sau.

1. Đặt tệp `default` ở bước 3 vào trong thư mục `exment`.
2. Mở `.env` trong thư mục `exment` bằng trình soạn thảo, và đổi thành các giá trị giống phần "(1) Tạo thư mục Exment trên máy tính" ở trên (`APP_URL`, `DB_…`, `MYSQL_ATTR_SSL_CA`, `ADMIN_…`). Nếu đã có dòng cùng tên thì sửa dòng đó. Với dòng chưa có, hãy xuống dòng ở cuối tệp rồi thêm vào dòng mới.
3. Nén **nội dung** của thư mục `exment` thành zip rồi deploy.

Nếu deploy mà không đổi `.env`, URL trên màn hình sẽ thành `http` và giao diện có thể bị vỡ.

### 6. Cài đặt
Mở SSH bằng "Development Tools" → "SSH" → "Go" của Web app, và chạy các lệnh sau.

~~~
cd /home/site/wwwroot
php artisan exment:install
~~~

Sau khi cài đặt xong, mở `https://(tên Web app).azurewebsites.net/admin` trên trình duyệt và thực hiện [thiết lập ban đầu](/vi/first_setting). Nếu không mở được với `/admin`, hãy mở không có phần đó.

![Màn hình thiết lập ban đầu mở ra sau khi cài đặt (tiếng Anh)](../img/install/azure_initialize.webp)

Khi thiết lập ban đầu xong và bạn đăng nhập, bảng điều khiển sẽ mở ra. Ảnh trên trang này là màn hình tiếng Anh.

![Bảng điều khiển sau khi đăng nhập (tiếng Anh)](../img/install/azure_home.webp)

- Nếu dùng zip cho cài đặt đơn giản, ngoài các lệnh SSH ở trên, bạn cũng có thể mở URL của Web app (thêm `/admin` ở cuối) trên trình duyệt và cài đặt theo hướng dẫn trên màn hình ([Cài đặt đơn giản](/vi/quickstart_easy)).
- Ở Basic B1, thao tác "Lưu" của thiết lập ban đầu mất khoảng 40 giây. Hãy chờ đến khi xong, đừng đóng màn hình.
- Trong các tệp bạn đổi trong SSH, chỉ những tệp dưới `/home` được giữ lại.
- Nếu có lỗi quyền (Permission denied), hãy chạy `php artisan exment:setup-dir` trong SSH ([Thiết lập quyền truy cập tệp](/vi/server?id=thiết-lập-quyền-truy-cập-tệp)).
- Trong `/home` của App Service, không đổi được quyền của tệp. Vì vậy, "Quyền của các tệp quan trọng" và "Log và thông tin cá nhân" trong [Kiểm tra bảo mật](/vi/security_check) vẫn hiện "Cần khắc phục". Hãy chỉ cho những người cần thiết mở SSH và "Advanced Tools (Kudu)".

"Quyền của các tệp quan trọng" hiện như sau (màn hình khi chạy thử ngày 30/12).

!["Quyền của các tệp quan trọng" trong Kiểm tra bảo mật (tiếng Anh)](../img/install/azure_security.webp)

### 7. Thiết lập lịch tác vụ (WebJobs)
Thông báo, sao lưu tự động và các chức năng khác của Exment cần `php artisan schedule:run` chạy mỗi phút ([Lịch tác vụ](/vi/additional_task_schedule)).  
App Service (Linux) không có cron, nên hãy dùng **WebJobs** của App Service (script chạy vào thời điểm định sẵn).

**(1) Thêm app setting.** Khi dùng WebJobs trên Linux, đặt `WEBSITE_SKIP_RUNNING_KUDUAGENT` là `false`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings WEBSITE_SKIP_RUNNING_KUDUAGENT=false
~~~

**(2) Trên máy tính, tạo 2 tệp sau.** Cả hai đều dùng ký tự xuống dòng LF.

`run.sh`

~~~
#!/bin/bash
cd /home/site/wwwroot
php artisan schedule:run
~~~

`settings.job` (chạy vào giây 0 của mỗi phút. CRON của WebJobs có trường "giây" ở đầu)

~~~
{
    "schedule": "0 * * * * *"
}
~~~

**(3) Nén 2 tệp thành zip.** `run.sh` và `settings.job` phải nằm ở cấp trên cùng của zip. Cấp quyền thực thi cho `run.sh`.

~~~
chmod +x run.sh
zip exment-schedule.zip run.sh settings.job
~~~

**(4) Thêm WebJob.** Ở "Settings" → "WebJobs" → "Add" của Web app, nhập như sau.

- Name: tùy ý (ví dụ: exment-schedule)
- File Upload: tệp zip đã tạo
- Type: Triggered
- Triggers: Scheduled
- CRON Expression: `0 * * * * *`

**(5) Kiểm tra xem có chạy không.** Ở "Logs" của WebJob, kiểm tra xem nó có chạy mỗi phút không. Về phía Exment, khi thêm `EXMENT_DEBUG_MODE_SCHEDULE=true` vào `.env`, đặt `LOG_LEVEL` là `debug` rồi chạy `php artisan config:clear`, log sẽ được ghi vào `storage/logs/laravel.log` mỗi phút (mục "Xuất log" của [Lịch tác vụ](/vi/additional_task_schedule)). Sau khi kiểm tra, hãy xóa dòng đã thêm, đưa `LOG_LEVEL` về giá trị cũ, rồi chạy lại `php artisan config:clear` (nếu dùng cache thiết lập thì chạy `php artisan config:cache`). Nếu thêm dòng bằng `echo` trong SSH, trước tiên hãy kiểm tra dòng cuối của `.env` có kết thúc bằng xuống dòng không (sau khi cài đặt có thể không có; khi đó giá trị mới sẽ bị nối vào dòng cuối).

Lưu ý về cách này:

- **Cần bật Always on** (bước 2). Nếu Off, ứng dụng dừng sau 20 phút không có truy cập, và WebJob cũng không chạy. Always on dùng được ở gói giá Basic trở lên.
- WebJob chạy theo lịch chỉ chạy trên một instance, kể cả khi Web app chạy trên nhiều instance (cùng một xử lý không chạy hai lần).
- Khi việc deploy được nối với source control như GitHub, không thể thêm WebJob từ portal. Khi đó, hãy đặt `run.sh` và `settings.job` vào `App_Data/jobs/triggered/exment-schedule/` trong thư mục Exment và deploy cùng.
- Kết quả thử (Basic B1): phần lớn các lần chạy xong trong 30 giây đến 1 phút, và hầu hết thời gian tác vụ chạy mỗi phút một lần. Trong lúc có xử lý nặng như deploy hoặc khôi phục, một lần chạy mất khoảng 4 phút hoặc bị dừng giữa chừng. Tùy mức độ tải, cũng có khi 3–4 phút mới chạy một lần. Hãy kiểm tra ở bước (5) trên xem với gói của bạn nó chạy mấy phút một lần. **Nếu cần chạy mỗi phút, hãy chạy `php artisan schedule:run` bằng cron trên một máy ảo Linux nhỏ hoặc bằng Docker.** Khi đó, tệp đính kèm và các tệp khác để trong `/home` của App Service sẽ không đọc được từ máy chủ khác, nên cần để chúng trong Azure Blob Storage (bước 8).

### 8. Tệp và phiên (khi scale out)

#### Tệp
Mặc định, tệp đính kèm, bản sao lưu, template và plugin được lưu dưới `storage` của thư mục Exment (`/home/site/wwwroot/storage`). `/home` được giữ lại khi khởi động lại và được dùng chung khi Web app chạy trên nhiều instance, nên có thể dùng nguyên như vậy.  
Nếu muốn lưu vào Azure Blob Storage, hãy thiết lập theo các bước "Azure Blob" của [Thay đổi nơi lưu tệp](/vi/additional_file_saveplace).

#### Phiên và bộ nhớ đệm
Khi Web app chạy trên một instance, để `SESSION_DRIVER=file` và `CACHE_STORE=file` là được.  
Khi chạy Web app trên nhiều instance (scale out), khuyến nghị lưu phiên và bộ nhớ đệm vào Redis. Trên Azure, hãy dùng Azure Managed Redis. Về thiết lập, vui lòng xem "Phía máy chủ Web" của [Thay đổi driver phiên và bộ nhớ đệm](/vi/additional_session_cache_driver).

- Môi trường PHP của App Service có sẵn extension Redis (phpredis).
- Azure Managed Redis được kết nối bằng kết nối mã hóa (TLS). Trong hướng dẫn của Microsoft, cổng là 10000, và `'scheme' => 'tls',` được thêm vào kết nối Redis trong `config/database.php`. Với Exment, hãy thêm vào cả `default` (phiên dùng) và `cache` (bộ nhớ đệm dùng).

~~~php
        'default' => [
            'scheme' => 'tls',
            'url' => env('REDIS_URL'),
            'host' => env('REDIS_HOST', '127.0.0.1'),
            // (phần còn lại giữ nguyên)
~~~

### Sao lưu
Môi trường PHP của App Service có lệnh `mysql` và `mysqldump` (client MariaDB 10.11, tại thời điểm tháng 12 năm 2026). Khi thử, sao lưu bằng `php artisan exment:backup` và khôi phục bằng `php artisan exment:restore` với MySQL 8.4 đều xong mà không có lỗi (khi hầu như chưa có dữ liệu: sao lưu khoảng 2 phút, khôi phục khoảng 4 phút). Xem [Sao lưu](/vi/backup).  
Ngoài ra, với cơ sở dữ liệu, hãy dùng sao lưu tự động của Azure Database for MySQL (mặc định chạy mỗi ngày và giữ 7 ngày; có thể đổi thành 1 đến 35 ngày; có thể khôi phục về bất kỳ thời điểm nào). Với tệp đính kèm và các tệp khác, hãy lưu riêng `/home/site/wwwroot/storage`, hoặc để chúng trong Azure Blob Storage.

### Cập nhật

<figure class="dg" data-dg="azure_update" role="group" aria-label="Các bước cập nhật Exment trên Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">1</i><i class="dg-i i-zip"></i><div class="dg-t"><b>Tạo bản sao lưu</b><small>Lưu cả .env và storage trên máy chủ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>Chuẩn bị tệp zip của Exment mới</b><small>Không đưa .env và storage vào tệp zip</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>Triển khai tệp zip lên Azure</b><small>Nếu hiện “504”, đừng làm lại ngay mà hãy kiểm tra xem đã xong chưa</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Chạy lệnh qua SSH</b><small>php artisan exment:update --force</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Kiểm tra</b><small>Phiên bản đã mới chưa</small><small>Các màn hình có mở được không</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">Nếu tệp zip không có .env và storage, hai mục này trên máy chủ vẫn giữ nguyên.</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Sao lưu trước, triển khai tệp zip, rồi chạy lệnh sau cùng</figcaption>
</figure>

Khi cập nhật Exment, hãy làm theo thứ tự sau. Chi tiết vui lòng xem thêm [Cập nhật](/vi/update).

1. Trên máy chủ, tạo [bản sao lưu](/vi/backup). Lưu cả `.env` và thư mục `storage` của máy chủ về máy tính.
2. Chạy `composer update` trong thư mục trên máy tính.
3. Nén nội dung thư mục trên máy tính thành zip. **Khi đó, không đưa `.env` và thư mục `storage` vào zip.** Nếu không đưa vào, `.env` và tệp đính kèm trên máy chủ sẽ được giữ nguyên.

~~~
zip -r ../exment-update.zip . -x ".env" "storage/*"
~~~

4. Deploy tệp zip này bằng cùng lệnh ở (3) của bước 5.
5. Chạy các lệnh sau trong SSH.

~~~
cd /home/site/wwwroot
php artisan exment:update --force
~~~

※Các tệp chỉ có ở phiên bản trước vẫn còn lại trên máy chủ.

## Khi gặp sự cố
Về log, mở "Monitoring" → "App Service logs" của Web app, đặt "Application logging" là File System, rồi có thể xem ở "Log stream". Log của Exment cũng được ghi vào `/home/site/wwwroot/storage/logs/laravel.log`.

| Hiện tượng | Điều cần kiểm tra |
| --- | --- |
| Hiện trang mặc định của App Service hoặc 404 thay vì màn hình Exment | Lệnh khởi động ở bước 3 đã được lưu chưa, có `/home/site/wwwroot/default` không, `default` có dùng xuống dòng LF không. Kiểm tra log khởi động trong log stream |
| Hiện "413 Request Entity Too Large" | `client_max_body_size` trong `default`, và `upload_max_filesize`, `post_max_size` ở bước 4 |
| Sau khi thêm `PHP_INI_SCAN_DIR`, mọi trang đều 404 | Giá trị có giữ thư mục ban đầu, ngăn cách bằng `:`, như `/usr/local/etc/php/conf.d:/home/site/ini` không |
| Giá trị php.ini không đổi | Có tệp .ini trong `/home/site/ini` không, đã khởi động lại Web app chưa. SSH không nhận app settings, nên `php -i` trong SSH không đọc `/home/site/ini`. Kiểm tra bằng `PHP_INI_SCAN_DIR=/usr/local/etc/php/conf.d:/home/site/ini php -i` |
| Hiện "Connections using insecure transport are prohibited" | `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt` có trong `.env` hoặc app settings không |
| Khi chọn gói giá, hiện lỗi "additional quota" (thiếu quota) | Số lượng có thể dùng (quota) của subscription đó đang là 0. Hãy yêu cầu tăng cho App Service ở "Quotas" trên portal, hoặc chọn gói giá hay region khác |
| Lệnh deploy kết thúc với "502" hoặc "504" | (3) của bước 5. Đừng làm lại ngay; hãy xem kết quả trong log deploy |
| Không kết nối được cơ sở dữ liệu (hết thời gian chờ) | Thiết lập mạng của MySQL (cho phép truy cập từ dịch vụ Azure, hoặc VNet integration). Thay đổi tường lửa có thể mất khoảng 5 phút mới có hiệu lực |
| URL trên màn hình thành http, giao diện bị vỡ, hoặc bị đưa về sau khi đăng nhập | `APP_URL` có phải https không, và `ADMIN_HTTPS`, `ADMIN_USE_APP_URL`, `ADMIN_TRUST_PROXY_IPS` ([Reverse proxy](/vi/additional_reverse_proxy)) |
| Lỗi như "No application encryption key has been specified." | `APP_KEY` có trong `.env` hoặc app settings không |
| Thông báo hoặc sao lưu tự động không chạy | Always on đã bật chưa, `WEBSITE_SKIP_RUNNING_KUDUAGENT=false` chưa, log của WebJob, và log của `EXMENT_DEBUG_MODE_SCHEDULE=true` và `LOG_LEVEL=debug` (bước 7) |
| Sao lưu bị lỗi | Log trong `storage/app/backup-runs`. Với cơ sở dữ liệu, cũng có thể dùng sao lưu tự động của Azure Database for MySQL (mục "Sao lưu" ở trên) |
| Tệp đã đổi trong SSH trở lại như cũ sau khi khởi động lại | Tệp ngoài `/home` không được giữ lại. Hãy để thiết lập dưới `/home`, và sao chép những gì cần mỗi lần khởi động bằng lệnh khởi động |
| Log có 404 cho `GET /robots933456.txt` | App Service dùng nó để kiểm tra ứng dụng có đang chạy không. Không có vấn đề gì |
