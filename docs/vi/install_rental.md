# Xây dựng môi trường trên máy chủ thuê
Đây là các bước cài Exment trên máy chủ thuê (rental server). Đây là một lựa chọn khi bạn muốn tạo môi trường và vận hành một cách đơn giản.  
Trang này giải thích các bước cho Xserver và Sakura Internet.

> Để cài không cần SSH, chỉ bằng cách tải lên một tệp, xem [Cài đặt dễ dàng (máy chủ thuê)](/vi/install_rental_easy).

| Máy chủ bạn dùng | Phần cần xem |
|---|---|
| Xserver | [Trường hợp Xserver](/vi/install_rental?id=trường-hợp-xserver) |
| Sakura Internet | [Trường hợp Sakura Internet](/vi/install_rental?id=trường-hợp-sakura-internet) |

Cả hai đều có trình tự chung giống nhau.

1. Tạo MySQL (cơ sở dữ liệu) cho Exment
2. Kết nối tới máy chủ bằng SSH và cài composer
3. Cài Exment vào thư mục không được công khai trên Web
4. Chỉ công khai thư mục "public" của Exment trên Web
5. [Cài đặt dữ liệu ban đầu](/vi/quickstart_easy?id=cài-đặt-dữ-liệu-ban-đầu) bằng trình duyệt
6. Thiết lập lịch tác vụ (cron)

<figure class="dg" data-dg="rental_shape" role="group" aria-label="Cấu hình hoàn chỉnh trên máy chủ thuê">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Trình duyệt</b><small>PC, điện thoại của người dùng</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Máy chủ thuê</div>
<div class="dg-node c-green main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Thư mục công khai</b><small>public_html hoặc trong www</small><small>Chỉ cho thấy public của Exment</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-lock"></i><div class="dg-t"><b>Thư mục không công khai</b><small>Exment, thiết lập, tệp đính kèm</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Cơ sở dữ liệu</b><small>Tạo ở màn hình quản lý máy chủ</small></div></div>
</div>
</div>
<figcaption>Từ internet chỉ thấy thư mục public. Thiết lập có mật khẩu nằm trong thư mục không công khai</figcaption>
</figure>

## Lưu ý khi xây dựng trên máy chủ thuê
- Exment cần môi trường sau.
    1. PHP 8.2 đến 8.4
    1. MySQL 8.0 trở lên (khuyến nghị: 8.4)  
    hoặc MariaDB 10.11 trở lên  
  <span class="red">Đặc biệt, tùy máy chủ thuê mà phiên bản MySQL có thể không đáp ứng điều kiện.  
  Hãy kiểm tra trước xem máy chủ thuê của bạn có đáp ứng điều kiện hay không.</span>

- Máy chủ thuê có sẵn thư mục được công khai trên Web (/home/username/www, /public_html, v.v.).  
<span class="red bold big">Đừng đặt nguyên thư mục đã cài Exment ngay bên dưới thư mục này. Các tệp thiết lập có ghi giá trị thiết lập cơ sở dữ liệu, mật khẩu email, v.v. sẽ bị công khai ra bên ngoài và dẫn đến rò rỉ thông tin nghiêm trọng.</span>  
Các bước trong trang này được viết để chỉ công khai trên Web thư mục cần công khai. Hãy công khai theo đúng các bước này.

- Trên máy chủ thuê, sau khi kết nối bằng SSH, trước tiên cài composer, sau đó mới cài Exment.

- Tùy môi trường của máy chủ thuê, phiên bản phía máy chủ, v.v., có trường hợp không thiết lập được bình thường theo các bước trong trang này.

- Trang này chỉ viết các bước để chạy Exment trên máy chủ thuê.  
Trang này không viết về kiến thức IT chung như SSH, tạo cơ sở dữ liệu, lệnh Linux. Mong bạn thông cảm.

## Các bước cài đặt trên máy chủ thuê

### Trường hợp Xserver
※ Đã kiểm tra hoạt động với gói X10.

**(1) Tạo MySQL**

Tạo trước một cơ sở dữ liệu MySQL **trống** cho Exment. Trong "MySQL設定" của bảng điều khiển máy chủ, hãy tạo cơ sở dữ liệu và người dùng, rồi cấp cho người dùng quyền truy cập cơ sở dữ liệu.

Hãy ghi lại bốn thông tin sau. Bạn sẽ nhập chúng ở màn hình cài đặt trong bước (6).

| Cần ghi lại | Ví dụ |
|---|---|
| Tên host | Tên hiển thị trong "MySQL設定" |
| Tên cơ sở dữ liệu | Tên của cơ sở dữ liệu đã tạo |
| Tên người dùng | Tên của người dùng đã tạo |
| Mật khẩu | Mật khẩu đã đặt khi tạo người dùng |

**(2) Đặt PHP dùng trong lệnh về cùng phiên bản với màn hình quản lý**

Trên Xserver, phiên bản PHP thiết lập ở màn hình quản lý và phiên bản PHP khi kết nối SSH rồi chạy lệnh có thể khác nhau.  
Vì vậy, hãy thiết lập phiên bản PHP dùng trong lệnh.

1. Ở màn hình quản lý của Xserver, bấm "PHP Ver.切替" (chuyển phiên bản PHP).  
Sau đó chọn tên miền cần thiết lập.  
![Thiết lập Xserver](../img/install/install_xserver2.png)  
![Thiết lập Xserver](../img/install/install_xserver3.png)  

2. Ở "PHPバージョン切替" (chuyển phiên bản PHP) có ghi phiên bản hiện tại, hãy ghi lại.  
![Thiết lập Xserver](../img/install/install_xserver4.png)  

3. Kết nối tới Xserver bằng SSH.

4. Dùng lệnh sau để tìm các PHP có trên Xserver.  
Trong kết quả, hãy sao chép đường dẫn của PHP có phiên bản bạn đã ghi lại. Trong ví dụ dưới đây, hãy thay `8.3.x` bằng số thực tế hiển thị.

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php ← trong ví dụ này là dòng này
~~~

5. Tạo thư mục, rồi tạo symbolic link tới PHP (symbolic link giống như một lối tắt, trỏ tới tệp nằm ở nơi khác).

~~~
mkdir -p $HOME/bin
ln -s /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

6. Thêm một dòng vào tệp .bashrc để đưa PHP này vào đường dẫn.

~~~ bash
## Chỉ khi cuối tệp chưa có ký tự xuống dòng: thêm xuống dòng trước
[ -z "$(tail -c1 ~/.bashrc)" ] || echo >> ~/.bashrc

## Thêm một dòng vào cuối tệp
echo 'export PATH=$HOME/bin:$PATH' >> ~/.bashrc

## Áp dụng thay đổi
source ~/.bashrc
~~~

7. Kiểm tra phiên bản PHP. Nếu là phiên bản ghi ở màn hình quản lý thì đã xong.

~~~ bash
php --version
~~~

**(3) Cài composer**

~~~ bash
cd ~
curl -sS https://getcomposer.org/installer | php -- --install-dir=$HOME/bin/
## Đổi tên
mv $HOME/bin/composer.phar $HOME/bin/composer
## Kiểm tra
composer --version
# Nếu phiên bản hiển thị, chẳng hạn "Composer version 2.…", là đã xong
~~~

**(4) Cài Exment**

<span class="red bold big">Tuyệt đối không cài ngay bên dưới thư mục "$HOME/(tên miền)/public_html". Các tệp thiết lập có ghi giá trị thiết lập cơ sở dữ liệu, mật khẩu email, v.v. sẽ bị công khai ra bên ngoài và dẫn đến rò rỉ thông tin nghiêm trọng.</span>  
Ở đây, ta tạo thư mục "$HOME/(tên miền)/laravel" và cài Exment vào trong đó.

~~~ bash
cd ~/(tên miền)
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(5) Chỉ công khai thư mục public**

Đổi "$HOME/(tên miền)/public_html" thành symbolic link tới thư mục "$HOME/(tên miền)/laravel/exment/public" vừa tạo.  
Làm như vậy, phần chính của Laravel và các giá trị thiết lập vẫn nằm ngoài thư mục được công khai trên Web, chỉ có thư mục public của laravel nằm ở public_html.

<span class="red bold">Nếu tên miền này đang có trang web, các trang đó sẽ không còn hiển thị.</span> Trước tiên hãy kiểm tra nội dung của "public_html" và lưu lại các tệp cần thiết. Các lệnh dưới đây không xóa "public_html" hiện tại mà giữ lại với tên "public_html_old".

~~~ bash
## Giữ lại public_html hiện tại với tên khác
mv $HOME/(tên miền)/public_html $HOME/(tên miền)/public_html_old
ln -s $HOME/(tên miền)/laravel/exment/public $HOME/(tên miền)/public_html
~~~

Để trở lại trang cũ, hãy chạy các lệnh dưới đây. Dòng đầu chỉ xóa liên kết; các tệp của Exment vẫn còn.

~~~ bash
unlink $HOME/(tên miền)/public_html
mv $HOME/(tên miền)/public_html_old $HOME/(tên miền)/public_html
~~~

**(6) Tiếp tục cài đặt**

Đến đây đã sẵn sàng để mở Exment.  
Hãy mở trang bằng trình duyệt và làm theo các bước ở [mục "Cài đặt dữ liệu ban đầu" của cài đặt đơn giản](/vi/quickstart_easy?id=cài-đặt-dữ-liệu-ban-đầu).  
<span class="red bold">Hãy chọn "MariaDB" làm cơ sở dữ liệu.</span> Cơ sở dữ liệu của Xserver là MariaDB; chọn "MySQL" sẽ dừng với thông báo "Cơ sở dữ liệu của bạn là MariaDB nhưng bạn đã chọn MySQL...".  
※ Khi cài đặt lần đầu, hãy mở URL của site với "/admin" ở cuối. Nếu không mở được với "/admin", hãy mở không có phần đó. URL sau khi cài đặt do mục "Tiền tố URL" trên màn hình cài đặt quyết định (để trống thì không có "/admin").  


**(7) Thiết lập lịch tác vụ (cron)**

Nếu không thiết lập cron, thông báo và sao lưu tự động sẽ không hoạt động. Hãy nhớ thiết lập sau khi cài đặt.

Trên Xserver, PHP của Web (PHP đã chọn ở "PHP Ver.切替" trên màn hình quản lý) và PHP khi gõ `php` trong SSH hoặc cron là <span class="red bold">khác nhau</span>.

- Khi gõ `php` trong SSH, `~/bin/php` (PHP đã liên kết ở trên) sẽ chạy. Nếu chưa liên kết, PHP mặc định của máy chủ (có thể là phiên bản cũ) sẽ chạy.
- cron không đọc `~/.bashrc`. Nếu chỉ ghi `php` thì PHP mặc định của máy chủ (8.0, v.v.) sẽ chạy và Exment không chạy được.

Vì vậy, với các lệnh artisan và cron, hãy chạy **PHP cùng phiên bản với màn hình quản lý, bằng đường dẫn đầy đủ**.

- Ví dụ (khi dùng PHP 8.3): `/usr/bin/php8.3`, hoặc `/opt/php-8.3.x/bin/php` tìm được bằng lệnh `find` ở trên
- Khi đổi phiên bản PHP ở màn hình quản lý, hãy đổi cả liên kết `~/bin/php` và đường dẫn trong cron sang cùng phiên bản.

[Lịch tác vụ](/vi/additional_task_schedule) được thiết lập ở "Cron設定" (thiết lập Cron) trên màn hình quản lý của Xserver như sau (thay `(ID máy chủ)` và `(tên miền)` bằng của bạn).

~~~
* * * * * cd /home/(ID máy chủ)/(tên miền)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1
~~~

Với hàng đợi ([thực thi trễ xử lý thông báo](/vi/additional_queue)), trên máy chủ thuê không thể đặt worker chạy thường trực. Hãy giữ `QUEUE_CONNECTION` trong `.env` là `sync` (giá trị lúc cài đặt). Nếu đặt là `database`, hãy dùng cron để mỗi phút xử lý các job đang tồn.

~~~
* * * * * cd /home/(ID máy chủ)/(tên miền)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
~~~


#### Việc cần làm khi nâng phiên bản PHP
Khi đổi phiên bản PHP, hãy làm theo các bước sau.

- Trong lúc nâng phiên bản, không truy cập được Exment.
- Ví dụ dưới đây là trường hợp đổi từ PHP 8.2 sang PHP 8.3.
- Tùy môi trường, thời điểm cài, phiên bản và cách cài đặt mà các bước có thể khác.

1. Ở màn hình quản lý của Xserver, bấm "PHP Ver.切替".  
Sau đó chọn tên miền cần thiết lập.

2. Ở "PHPバージョン切替", chuyển sang phiên bản mới rồi bấm "変更" (thay đổi).  
![Thiết lập Xserver](../img/install/install_xserver6.png)  

3. Kết nối tới Xserver bằng SSH.

4. Dùng lệnh sau để kiểm tra phiên bản PHP hiện tại.  
(Tại thời điểm này, phiên bản cũ được hiển thị.)

~~~ 
php --version
~~~

5. Tìm đường dẫn của phiên bản đã chọn ở "PHPバージョン切替".

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php  ← trong ví dụ này là dòng này
~~~

6. Đổi symbolic link tới PHP sang đường dẫn vừa tìm được.

~~~
ln -sfn /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

7. Kiểm tra phiên bản PHP. Nếu là phiên bản mới thì đã xong. Hãy đổi cả đường dẫn PHP ghi trong cron sang phiên bản mới.

~~~ 
php --version
~~~

### Trường hợp Sakura Internet
※ Đã kiểm tra hoạt động với gói Standard.  
※ Trên Sakura Internet, việc chạy "composer" có thể bị kết thúc giữa chừng.  
Vì vậy, hãy chạy kèm "nice -n 20", ví dụ "nice -n 20 composer".  
※ Đến Exment 7.3, khi chạy `composer update`, `composer install` hoặc `composer require` trong thư mục Exment, hãy thêm cả `--ignore-platform-req=ext-sodium` (ví dụ: `nice -n 20 composer update --ignore-platform-req=ext-sodium`), vì PHP của máy chủ thuê Sakura không có extension sodium.  

**(1) Tạo MySQL**

Tạo trước một cơ sở dữ liệu MySQL **trống** cho Exment. Trong bảng điều khiển, mở phần cơ sở dữ liệu và thêm mới (bộ ký tự utf8mb4).

Hãy ghi lại bốn thông tin sau. Bạn sẽ nhập chúng ở màn hình cài đặt trong bước (7).

| Cần ghi lại | Ví dụ |
|---|---|
| Tên host | `mysqlNNN.db.sakura.ne.jp` hiển thị trong danh sách |
| Tên cơ sở dữ liệu | Tên của cơ sở dữ liệu đã tạo |
| Tên người dùng | Tên tài khoản |
| Mật khẩu | Mật khẩu đã đặt khi tạo cơ sở dữ liệu |

**(2) Đổi thư mục công khai**

1. Ở "ドメイン/SSL設定" (thiết lập tên miền/SSL) trong menu quản lý của Sakura Internet, chọn tên miền muốn đổi.  
![Thiết lập Sakura Internet](../img/install/install_rental1.png)  

2. Ở "マルチドメインの対象のフォルダ" (thư mục đích của multi-domain), đổi thư mục chỉ định. Ở đây ta đặt là "/exment".  
![Thiết lập Sakura Internet](../img/install/install_rental2.png)  

**(3) Kết nối bằng SSH, thiết lập shell và PATH**

1. Kết nối bằng SSH với ID và mật khẩu của bạn.

2. Đổi shell.

~~~
which bash
#  /usr/local/bin/bash

chsh -s /usr/local/bin/bash
# Password:  ## Nhập mật khẩu
# chsh: user information updated
~~~

3. Thêm một dòng vào .bash_profile.

~~~ bash
## Chỉ khi chưa có .bash_profile: tạo tệp trước (để .profile vẫn được đọc)
[ -f ~/.bash_profile ] || echo '[ -f ~/.profile ] && . ~/.profile' > ~/.bash_profile

## Chỉ khi cuối tệp chưa có ký tự xuống dòng: thêm xuống dòng trước
[ -z "$(tail -c1 ~/.bash_profile)" ] || echo >> ~/.bash_profile

## Thêm một dòng vào cuối tệp
echo 'export PATH=$PATH:$HOME/bin:$HOME/usr/local/bin' >> ~/.bash_profile
~~~

4. Ngắt SSH một lần, rồi kết nối lại bằng SSH.

**(4) Cài composer**

~~~ bash
cd ~
mkdir -p usr/local/bin/
curl -sS https://getcomposer.org/installer | php -- --install-dir=usr/local/bin/
## Đổi tên
mv usr/local/bin/composer.phar usr/local/bin/composer
## Kiểm tra
nice -n 20 composer --version
# Nếu phiên bản hiển thị, chẳng hạn "Composer version 2.…", là đã xong
~~~

**(5) Cài Exment**

<span class="red bold big">Tuyệt đối không cài ngay bên dưới thư mục "$HOME/www/". Các tệp thiết lập có ghi giá trị thiết lập cơ sở dữ liệu, mật khẩu email, v.v. sẽ bị công khai ra bên ngoài và dẫn đến rò rỉ thông tin nghiêm trọng.</span>  
Ở đây, ta tạo thư mục "$HOME/laravel" và cài Exment vào trong đó.

~~~ bash
cd ~
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(6) Chỉ công khai thư mục public**

Tạo "$HOME/www/exment" làm symbolic link tới thư mục "$HOME/laravel/exment/public" vừa tạo.  
Làm như vậy, phần chính của Laravel và các giá trị thiết lập vẫn nằm ngoài thư mục được công khai trên Web, chỉ có thư mục public của laravel nằm trong thư mục www.

~~~
ln -s $HOME/laravel/exment/public $HOME/www/exment
~~~

**(7) Tiếp tục cài đặt**

Đến đây đã sẵn sàng để mở Exment.  
Hãy mở trang bằng trình duyệt và làm theo các bước ở [mục "Cài đặt dữ liệu ban đầu" của cài đặt đơn giản](/vi/quickstart_easy?id=cài-đặt-dữ-liệu-ban-đầu).  
※ Khi cài đặt lần đầu, hãy mở URL của site với "/admin" ở cuối. Nếu không mở được với "/admin", hãy mở không có phần đó. URL sau khi cài đặt do mục "Tiền tố URL" trên màn hình cài đặt quyết định (để trống thì không có "/admin").  



**(8) Thiết lập lịch tác vụ (cron)**

Nếu không thiết lập cron, thông báo và sao lưu tự động sẽ không hoạt động. Hãy thiết lập theo ví dụ của "Sakura Internet" ở trang [Task schedule](/vi/additional_task_schedule).  
Trên Sakura Internet, không dùng được lệnh `crontab` qua SSH. Hãy đăng ký ở bảng điều khiển, mục "スクリプト" (script) → "CRON設定" (thiết lập CRON).

#### Việc cần làm khi nâng phiên bản PHP
Khi đổi phiên bản PHP, hãy làm theo các bước sau.

- Trong lúc nâng phiên bản, không truy cập được Exment.
- Tùy môi trường, thời điểm cài, phiên bản và cách cài đặt mà các bước có thể khác.

1. Ở màn hình quản lý của Sakura Internet, bấm "スクリプト設定" (thiết lập script) → "言語のバージョン設定" (thiết lập phiên bản ngôn ngữ).  
![Thiết lập Sakura Internet](../img/install/install_sakura1.png)  

2. Ở "PHPのバージョン" (phiên bản PHP), chuyển sang phiên bản mới rồi bấm "保存" (lưu).  
![Thiết lập Sakura Internet](../img/install/install_sakura2.png)  

3. Kết nối tới Sakura Internet bằng SSH.

4. Kiểm tra phiên bản PHP. Nếu là phiên bản mới thì đã thành công.

~~~ bash
php --version
~~~
