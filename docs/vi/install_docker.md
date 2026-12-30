# Dựng môi trường bằng Docker
Đây là các bước chạy Exment bằng Docker (cơ chế chạy ứng dụng trong một vật chứa gọi là "container").  
※Thông tin chi tiết hơn vui lòng xem [GitHub](https://github.com/exceedone/docker-exment).

Trình tự chung như sau.

1. (Chỉ với máy tính Windows) Cài WSL2 và Docker
2. Lấy các tệp định nghĩa
3. Dựng và thiết lập môi trường bằng lệnh phù hợp với cơ sở dữ liệu
4. Thực hiện thiết lập ban đầu của Exment trên trình duyệt

<figure class="dg" data-dg="docker_shape" role="group" aria-label="Cấu hình hoàn chỉnh với Docker">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Trình duyệt</b><small>PC, điện thoại của người dùng</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-box"></i>Máy tính hoặc máy chủ có Docker</div>
<div class="dg-node c-blue"><i class="dg-i i-globe"></i><div class="dg-t"><b>nginx</b><small>Nhận truy cập</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet main"><i class="dg-i i-code"></i><div class="dg-t"><b>PHP và Exment</b><small>Tạo màn hình và xử lý</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Cơ sở dữ liệu</b><small>Chọn một trong ba loại</small></div></div>
</div>
</div>
<figcaption>Trong một máy có các “container”, mỗi cái một nhiệm vụ. Tên máy chủ nhập ở thiết lập ban đầu là tên container cơ sở dữ liệu</figcaption>
</figure>

<!-- mv:server_docker -->
**Xem video (77 giây)**  
Toàn bộ các bước, từ chuẩn bị Docker đến lần đăng nhập đầu tiên.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_docker_en.webp" width="1280" height="720" aria-label="Dựng môi trường bằng Docker" style="max-width:100%;height:auto"><source src="/media/howto/server_docker_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="vi" label="Tiếng Việt" src="/docs/media/howto/server_docker_vi.vtt?v=b1" default></video>

<small>Giọng đọc: tiếng Anh, Kokoro (giọng tổng hợp), có phụ đề tiếng Việt. Dữ liệu và tên trên màn hình là giả định.</small>
<!-- /mv:server_docker -->

## Special thanks!
Docker image được tạo dựa trên [repository docker của oreno4649](https://github.com/oreno4649/docker-exment). Xin chân thành cảm ơn!

## Môi trường
Các bước ở trang này được dựng với môi trường sau.  
- nginx 1.30
- PHP 8.3 (mặc định; để dùng PHP 8.4, đặt `EXMENT_DOCKER_PHP_VERSION=8.4` trong `.env`)
- Debian 13 (trixie)
- MySQL 8.4 / MariaDB 10.11 / SQL Server 2022

## Lưu ý

- Tùy theo môi trường và phiên bản bạn dùng, có thể không thiết lập được đúng theo các bước này. Mong bạn thông cảm.

- Trang này chỉ ghi các bước để chạy Exment bằng Docker.  
Các kiến thức IT chung như SSH, tạo cơ sở dữ liệu, lệnh Docker không được ghi ở đây. Mong bạn thông cảm.  

## Khi dùng trên máy tính Windows (WSL2)
Trên Windows, hãy cài Docker bên trong Ubuntu của WSL2 (cơ chế chạy Linux bên trong Windows) rồi chạy. Đây là các bước dành cho phát triển và kiểm thử.

### 1. Cài WSL2 và Ubuntu
- Mở PowerShell bằng "Run as administrator", chạy lệnh sau rồi khởi động lại máy tính.

```
wsl --install -d Ubuntu
```

- Sau khi khởi động lại, mở "Ubuntu" từ menu Start, rồi đặt tên người dùng và mật khẩu của Linux.
- Chạy `wsl -l -v` trong PowerShell và kiểm tra rằng "VERSION" của Ubuntu là "2".

> Nếu gặp lỗi cho biết ảo hóa đang tắt, hãy kiểm tra xem thiết lập ảo hóa (Intel VT-x, AMD-V) trong BIOS (UEFI) đã được bật chưa.

### 2. Cài Docker bên trong Ubuntu
- Trên màn hình Ubuntu, chạy các lệnh sau.

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 git make
sudo usermod -aG docker $USER
```

- Chạy `wsl --shutdown` trong PowerShell, rồi mở lại Ubuntu.
- Chạy `docker run --rm hello-world`, nếu hiện "Hello from Docker!" là xong.

> Nếu Docker không khởi động, hãy ghi nội dung sau vào `/etc/wsl.conf`, chạy `wsl --shutdown` rồi mở lại Ubuntu, sau đó chạy `sudo systemctl enable --now docker`.
> ```
> [boot]
> systemd=true
> ```

> Docker Desktop for Windows cũng chạy được. Docker Desktop tính phí khi dùng trong doanh nghiệp từ một quy mô nhất định trở lên (vui lòng xem điều khoản sử dụng của công ty Docker).

### 3. Chạy Exment
- Đặt các tệp bên trong Ubuntu (ví dụ: `~/exment`), rồi thực hiện phần "Các bước cài đặt bằng Docker" ở dưới trên màn hình Ubuntu. Nếu đặt ở ổ C (`/mnt/c/...`), hoạt động sẽ rất chậm.
- Mở http://localhost trên trình duyệt của Windows.

### Chú ý
- WSL2 tự động dừng khi không dùng một lúc, và các container của Docker cũng dừng theo. Khi dùng, hãy mở Ubuntu và chạy `make mysql-up` (tùy theo cơ sở dữ liệu bạn dùng).
- Nếu cổng 80 của Windows đang được phần mềm khác dùng, hãy đổi `EXMENT_DOCKER_HTTP_PORTS` trong `.env` của docker-exment thành `8080`, v.v. Khi đó hãy mở bằng http://localhost:8080.

## Các bước cài đặt bằng Docker

> ※Ở đây ghi các bước cho cấu hình cơ bản nhất gồm "máy chủ Web" và "MySQL".  
Ngoài ra còn có thể chỉ định chi tiết hơn, như "thêm cấu hình dự phòng và load balancer", "thêm https".  
Chi tiết vui lòng xem Readme của [docker-exment](https://github.com/exceedone/docker-exment).


### Lấy tệp định nghĩa
- Lấy [docker-exment](https://github.com/exceedone/docker-exment), rồi lấy [exment-boilerplate](https://github.com/exceedone/exment-boilerplate) vào bên trong đó. Hãy giữ nguyên tên thư mục là "exment-boilerplate".

```bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git
```

- Nếu không dùng git, hãy tải cả hai dưới dạng zip và giải nén, đổi tên thư mục của exment-boilerplate thành "exment-boilerplate" (khi giải nén sẽ là "exment-boilerplate-master"), rồi đặt vào trong thư mục docker-exment.
- Các lệnh dưới đây được chạy trong thư mục docker-exment. Hãy chạy lệnh của cơ sở dữ liệu bạn dùng.

### Tạo và khởi động container
Chạy các lệnh ở hàng của cơ sở dữ liệu bạn dùng, theo thứ tự "1. Tạo", "2. Khởi động". Chạy lệnh thứ hai sau khi lệnh thứ nhất kết thúc.

| Cơ sở dữ liệu | 1. Tạo | 2. Khởi động |
| ---- | ---- | ---- |
| MySQL | `make mysql-init` | `make mysql-up` |
| MariaDB | `make mariadb-init` | `make mariadb-up` |
| SQL Server | `make sqlsrv-init` | `make sqlsrv-up` |

Ví dụ với MySQL:

```bash
make mysql-init
make mysql-up
```

- Lần đầu, việc tạo mất khoảng 5 đến 10 phút (tùy tốc độ đường truyền). Khi cuối cùng hiển thị "Encryption keys generated successfully." là xong.
- Ngay sau khi tạo, các container đã chạy sẵn, nên lệnh khởi động hiển thị "Running".
- Kiểm tra đã khởi động chưa. Nếu "STATUS" của các container có tên bắt đầu bằng `docker-exment` là "Up …" là được.

```bash
docker ps
```

- **Khi máy tính hoặc máy chủ khởi động lại, Exment không tự khởi động.** Hãy chạy lệnh ở "2. Khởi động" (ví dụ `make mysql-up`) trong thư mục docker-exment. Dữ liệu vẫn còn.

### Cài đặt Exment
- Mở URL sau và cài đặt Exment. (※Nếu đã đổi cổng của máy chủ Web, hãy mở bằng cổng đó)  
http://localhost


- Thông tin cơ sở dữ liệu như sau. (※Cổng là số cổng bên trong container. Dù đã đổi cổng bằng env thì vẫn là 3306)

| Mục | Giá trị thiết lập |
| ---- | ---- |
| Loại cơ sở dữ liệu | MySQL |
| Tên máy chủ | mysql |
| Cổng | 3306 |
| Cơ sở dữ liệu | exment_database |
| Tên người dùng | exment_user |
| Mật khẩu | secret |

Tên máy chủ là `mysql` (tên container của cơ sở dữ liệu), không phải `127.0.0.1` hay `localhost`.

- Khi sửa `exment-boilerplate/.env`, cần có `sudo` (ví dụ `sudo vi exment-boilerplate/.env`), vì lệnh tạo đã đổi chủ sở hữu của các tệp.
- Với thiết lập ban đầu, email không được gửi đến nơi. Hãy thiết lập theo trang [Thiết lập gửi email](/vi/mailsend_setting).
- Trong môi trường Docker này, cron (cơ chế chạy xử lý vào giờ đã định) không chạy. Khi dùng thông báo và sao lưu tự động, hãy chuẩn bị cron riêng ([Task schedule](/vi/additional_task_schedule)).


## Các bước kết nối vào máy chủ
- Dùng lệnh sau để hiện danh sách container.

```
docker ps
# Ví dụ kết quả
123412341234        docker-exment-php   "docker-php-entrypoi…"   8 minutes ago       Up 8 minutes        9000/tcp                             docker-exment-php-1
```

- Trong kết quả, sao chép giá trị "CONTAINER ID" của image có tên "docker-exment-php". Trong ví dụ trên là "123412341234".  

- Chạy lệnh sau.

```
docker exec -it (CONTAINER ID) /bin/bash
#Ví dụ
docker exec -it 123412341234 /bin/bash
```

- Như vậy là kết nối được vào máy chủ Web đang chạy Exment.


## Khi không hoạt động

| Hiện tượng | Điều cần kiểm tra |
| ---- | ---- |
| Hiển thị "permission denied" và lệnh docker không chạy | Sau khi chạy `sudo usermod -aG docker $USER`, đã đăng xuất khỏi Ubuntu (Linux) và mở lại chưa |
| Hiển thị "Cannot connect to the Docker daemon" | Docker có đang chạy không. Chạy `sudo systemctl start docker` |
| Hiển thị "failed to bind host port 0.0.0.0:80/tcp" | Phần mềm khác đang dùng cổng 80. Ghi `EXMENT_DOCKER_HTTP_PORTS=8080` vào `.env` của docker-exment, khởi động lại và mở http://localhost:8080 |
| Chạy rất chậm (Windows) | Có đặt tệp ở ổ C (`/mnt/c/...`) không. Hãy đặt lại bên trong Ubuntu (`~/`) |
| Không kết nối được cơ sở dữ liệu | Tên máy chủ có phải là tên container như `mysql` không, và cổng có phải là số bên trong container không |


## Khác
Docker image này hiện vẫn đang được tiếp tục kiểm thử và thêm chức năng.  
GitHub vui lòng xem tại [docker-exment](https://github.com/exceedone/docker-exment).
