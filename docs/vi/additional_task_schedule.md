# Task schedule
Đây là thiết lập để tự động chạy các xử lý của Exment vào giờ đã định (task schedule).  
Cần thiết lập thêm ở phía máy chủ. Các bước khác nhau giữa Linux và Windows.

Task schedule được dùng cho các việc sau.

- Sao lưu cơ sở dữ liệu và tệp mỗi ngày vào giờ đã định.  
- Gửi email vào giờ đã định cho những người liên quan đến dữ liệu khớp điều kiện, theo thiết lập thông báo.
- Kiểm tra thông tin động đất mỗi phút, nếu có động đất khớp điều kiện thì tự động gửi [xác nhận an toàn](/vi/safety_check) (lệnh "exment:safetywatch").
- Khi dùng công cụ tìm kiếm toàn văn (Meilisearch), tự động sửa sự khác biệt giữa cơ sở dữ liệu và chỉ mục mỗi ngày 1 lần (lệnh "exment:meili-reconcile").  
※Chỉ khi "MEILISEARCH_REPAIR_ENABLED" là true thì mới được chạy vào giờ của "MEILISEARCH_REPAIR_AT". Chi tiết vui lòng xem [trang công cụ tìm kiếm toàn văn (Meilisearch)](/vi/additional_meilisearch).

<figure class="dg" data-dg="cron_how" role="group" aria-label="Cách hoạt động của task schedule">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-clock"></i><div class="dg-t"><b>Bộ hẹn giờ của máy chủ</b><small>Linux: cron</small><small>Windows: Task Scheduler</small></div></div>
<div class="dg-arrow"><span>Mỗi phút<em>schedule:run</em></span></div>
<div class="dg-node c-violet main"><i class="dg-i i-box"></i><div class="dg-t"><b>Exment</b><small>Kiểm tra xem bây giờ có xử lý nào cần chạy không</small></div></div>
<div class="dg-arrow"><span>Vào giờ đã định</span></div>
<div class="dg-col wide">
<div class="dg-node c-green sm"><i class="dg-i i-data"></i><div class="dg-t"><b>Sao lưu tự động</b><small>Mỗi ngày vào giờ đã định</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>Email thông báo</b><small>Gửi cho người liên quan đến dữ liệu khớp điều kiện</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-warn"></i><div class="dg-t"><b>Xác nhận an toàn</b><small>Khi có động đất khớp điều kiện</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Chạy bằng cùng người dùng với máy chủ web</b><span class="dg-chips"><span>Nên</span></span><small>Ví dụ: Ubuntu là www-data</small><small>Máy chủ thuê: người dùng của chính bạn</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Chạy bằng người dùng khác</b><span class="dg-chips"><span>Không nên</span></span><small>Phía màn hình web có thể không ghi được vào các tệp như log</small></div></div>
</div>
<figcaption>Trên máy chủ chỉ cần đặt “gọi Exment mỗi phút”. Chạy gì và khi nào là do Exment quyết định</figcaption>
</figure>

### Các bước thiết lập (Linux)
Hãy chạy bằng cùng người dùng với máy chủ web. Nếu chạy bằng người dùng khác, phía màn hình web có thể không ghi được vào các tệp như log. Ví dụ: Ubuntu là `www-data` (`sudo crontab -u www-data -e`), máy chủ thuê là người dùng của chính bạn.

**(1) Chạy lệnh sau.**

~~~
crontab -e
~~~

**(2) Màn hình thiết lập Cron hiện ra, hãy ghi nội dung sau.**

Nhờ đó, lệnh artisan schedule được chạy mỗi phút. Sau đó, Exment sẽ chạy các task vào giờ đã định.  
※Dưới đây là một ví dụ. Cách ghi và thiết lập có thể khác nhau tùy theo hệ điều hành và dịch vụ.

~~~
# Linux thông thường
* * * * * cd /(thư mục gốc của Exment) && php artisan schedule:run >> /dev/null 2>&1

# Xserver (ghi bằng đường dẫn đầy đủ, cùng phiên bản với PHP đã chọn trên màn hình quản lý. Dưới đây là trường hợp PHP 8.3)
* * * * * cd /(thư mục gốc của Exment) && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1

# Sakura Internet
* * * * * cd /(thư mục gốc của Exment); php artisan schedule:run >> /dev/null 2>&1
~~~

> **Trên máy chủ thuê (Xserver, v.v.)**: `php` của cron có thể là PHP mặc định của máy chủ, khác với PHP đã chọn trên màn hình quản lý. Hãy ghi PHP cùng phiên bản với màn hình quản lý bằng đường dẫn đầy đủ ([máy chủ thuê](/vi/install_rental)).

### Các bước thiết lập (Windows)
- Chạy lệnh sau và sao chép vị trí (đường dẫn) của tệp php.exe.  

~~~
where php
// C:\xampp\php\php.exe
~~~

- Trong menu Windows, nhập "task" và khởi động Task Scheduler.  
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows2.png)

- Trong Task Scheduler, bấm "Create Task".
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows6.png)

- Ở tab "General", thiết lập như sau. ("Name" có thể đặt tên tùy ý)
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows1.png)

- Bấm tab "Triggers". Tạo 2 trigger.  
    (1) Bấm nút "New".  
    Sau đó nhập như sau.  
    - Begin the task: At startup
    - Repeat task every: 1 minute
    - For a duration of: Indefinitely
    - Đánh dấu "Enabled"  
    Xong thì bấm "OK".  
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows3_1.png)

    (2) Bấm nút "New" một lần nữa.  
    Sau đó nhập như sau.  
    - Begin the task: At task creation/modification
    - Repeat task every: 1 minute
    - For a duration of: Indefinitely
    - Đánh dấu "Enabled"  
    Xong thì bấm "OK".  
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows3_2.png)

- Ở tab "Actions", bấm nút "New".  
Sau đó nhập như sau.
    - Action: Start a program
    - Program/script: đường dẫn đến php đã sao chép lúc nãy
    - Add arguments: (thư mục gốc của Exment)/artisan schedule:run
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows4.png)

- Ở tab "Settings", đánh dấu "Run task as soon as possible after a scheduled start is missed".
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows5.png)

- Với máy tính xách tay, ở tab "Conditions", bỏ đánh dấu "Start the task only if the computer is on AC power". 
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows9.png)

- Khi đã xong các thiết lập trên, bấm OK.  
Màn hình nhập thông tin xác thực của người dùng hiện ra, hãy nhập mật khẩu.  
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows7.png)

- Cuối cùng, ở "Task Scheduler Library", chọn task đã tạo và bấm "Run". 
![Thiết lập Task Scheduler của Windows](../img/quickstart/task_windows8.png)

Như vậy là thiết lập xong.


## Kiểm tra khi không hoạt động tốt (từ v4.0.6 trở đi)
Khi không hoạt động tốt, hãy dùng 2 cách sau để xác định nguyên nhân nằm ở đâu.

| Cách | Biết được gì |
| ---- | ---- |
| Xuất log | Schedule có được gọi từ cron hoặc Task Scheduler hay không |
| Chạy lệnh trực tiếp | Bản thân thiết lập thông báo và sao lưu có đúng hay không |

<figure class="dg" data-dg="cron_check" role="group" aria-label="Cách kiểm tra khi không hoạt động">
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-n corner">1</i><i class="dg-i i-file"></i><div class="dg-t"><b>Xuất log</b><small>Thêm dòng sau vào .env</small><small>EXMENT_DEBUG_MODE_<wbr>SCHEDULE=true</small><small>Xem storage/logs/laravel.log</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-clock"></i>Không có log mỗi phút</div>
<div class="dg-node c-red"><i class="dg-i i-gear"></i><div class="dg-t"><b>Xem lại thiết lập cron hoặc Task Scheduler</b><small>Exment không được gọi</small></div></div>
</div>
<div class="dg-group wide c-green"><div class="dg-title"><i class="dg-i i-check"></i>Có log mỗi phút</div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Chạy lệnh trực tiếp</b><small>php artisan exment:schedule</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Không chạy như mong muốn</b><small>Xem lại thiết lập thông báo hoặc sao lưu</small></div></div>
</div>
</div>
<div class="dg-foot box">Khi chạy lệnh trực tiếp, các thông báo trùng khớp sẽ được gửi thật và việc sao lưu cũng bắt đầu thật. Hãy chạy vào thời gian ít ảnh hưởng đến người dùng.</div>
<figcaption>Trước tiên kiểm tra Exment có được gọi mỗi phút không. Nếu có, kiểm tra tiếp thiết lập thông báo hoặc sao lưu</figcaption>
</figure>

### Xuất log
Nên vừa xuất log vừa kiểm tra.  
Từ v4.0.6, đã thêm log debug cho việc chạy schedule. Hãy kiểm tra theo các bước sau.

#### Các bước thiết lập 
- Thêm nội dung sau vào tệp .env rồi lưu.

~~~
EXMENT_DEBUG_MODE_SCHEDULE=true
LOG_LEVEL=debug
~~~

Nếu đã có dòng `LOG_LEVEL` thì hãy sửa dòng đó. Khi `LOG_LEVEL` là `error` chẳng hạn, log này không được ghi (trong tệp zip của cài đặt đơn giản, giá trị ban đầu là `error`).

- Chạy lệnh sau để đọc lại thiết lập.

~~~
php artisan config:clear
~~~

- Nhờ đó, khi định nghĩa schedule và khi chạy schedule, log sẽ được ghi vào /storage/logs/laravel.log.  
Nếu thiết lập task schedule đúng, log sẽ được ghi mỗi phút.


#### Nội dung log được xuất

Hãy kiểm tra lần lượt từ trên xuống theo bảng sau.

| Log | Khi nào được ghi | Điều cần kiểm tra |
| --- | --- | --- |
| `Exment schedule debug defined.` | Khi việc định nghĩa schedule kết thúc | Nếu không được ghi, có thể schedule chưa được gọi đúng. Hãy xem lại thiết lập cron hoặc Task Scheduler |
| `Exment schedule debug everyMinute called.` | Mỗi phút | Như trên |
| `Exment schedule debug hourly called.` | Phút 0 của mỗi giờ (cùng định nghĩa với lệnh schedule thật của Exment) | Trước tiên hãy tìm log này. Nếu được ghi mỗi giờ thì schedule đang hoạt động đúng |
| `Exment schedule command called.` | Khi lệnh schedule của Exment bắt đầu chạy | Khi log này được ghi mà thông báo hoặc sao lưu không chạy như mong muốn, hãy xem lại thiết lập của thông báo hoặc sao lưu |


#### Lưu ý
Log này không phân biệt được "chạy từ schedule hay chạy lệnh thông thường". Khi chạy lệnh thông thường, log cũng được ghi.  
Khi kiểm tra xong, hãy xóa giá trị thiết lập EXMENT_DEBUG_MODE_SCHEDULE, đưa `LOG_LEVEL` về giá trị cũ rồi chạy lại `php artisan config:clear` (nếu dùng cache thiết lập thì chạy `php artisan config:cache`).


### Chạy lệnh trực tiếp
Khi thông báo hoặc sao lưu không hoạt động đúng, cũng có cách tự chạy lệnh schedule của Exment để kiểm tra.  
**Khi chạy, các thông báo trùng khớp sẽ được gửi thật và việc sao lưu cũng bắt đầu thật.** Hãy chạy vào thời gian ít ảnh hưởng đến người dùng.

Hãy chạy lệnh sau.

```
php artisan exment:schedule
```

Lệnh này làm các việc sau. Cả hai vốn chỉ chạy vào phút 00, nhưng khi chạy lệnh trực tiếp thì được chạy ngay.

- Chạy các thông báo (theo thời gian trôi qua) có "Giờ thông báo" trùng khớp.
- Chạy sao lưu tự động có "Giờ bắt đầu sao lưu tự động (giờ)" trùng khớp.

Khi lệnh này chạy như mong muốn, có khả năng phía schedule (cron hoặc Task Scheduler) vì lý do nào đó không hoạt động đúng.  
Hãy dùng làm tham khảo khi tìm nguyên nhân.



[←Quay lại danh sách thiết lập bổ sung](/vi/quickstart_more)
