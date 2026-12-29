# Dựng môi trường bằng Windows Server
Đây là các bước cài Exment trên IIS (máy chủ Web có sẵn trong Windows) của Windows Server.  
Bắt đầu từ việc cài máy chủ Web, dựng từ chỗ chưa có gì.

Trình tự chung như sau.

1. Cài máy chủ Web (IIS)
2. Chuẩn bị PHP
3. Cài MySQL
4. Chuẩn bị IIS
5. Cài Composer
6. Tải Exment và chuẩn bị chạy

<figure class="dg" data-dg="iis_flow" role="group" aria-label="Thứ tự cài trên Windows Server và cách kiểm tra">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Cài IIS</b><small>Kiểm tra: mở được http://localhost</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-code"></i><div class="dg-t"><b>Chuẩn bị PHP</b><small>Kiểm tra: php -v hiện phiên bản</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Cài MySQL</b><small>Kiểm tra: đăng nhập được vào MySQL</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">4</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Chuẩn bị IIS</b><small>URL Rewrite và handler mapping cho PHP</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Cài Composer</b><small>Kiểm tra: cuối cùng hiện màn hình Finish</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h main"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Cài Exment</b><small>Kiểm tra: mở được màn hình cài đặt</small></div></div>
</div>
<figcaption>Xong mỗi bước, hãy kiểm tra rồi mới sang bước sau</figcaption>
</figure>

## Môi trường
Các bước ở trang này được dựng với môi trường sau.
- Windows Server 2019 Standard bản tiếng Nhật
- IIS 10
- PHP 8.3.X
- MySQL 8.4.X

Những điểm khác khi dùng Windows 10 để kiểm thử được ghi ở từng chỗ.

## Lưu ý

- Tùy theo môi trường và phiên bản bạn dùng, có thể không thiết lập được đúng theo các bước này. Mong bạn thông cảm.

- Trang này chỉ ghi các bước để chạy Exment trên Windows Server.  
Các kiến thức IT chung như quản trị Windows Server, tạo cơ sở dữ liệu, các lệnh không được ghi ở đây. Mong bạn thông cảm.

- **Các bước này cần quyền quản trị. Khi cần, hãy chạy Command Prompt, PowerShell và các tệp thực thi bằng "Run as administrator" (hoặc nâng quyền bằng User Account Control)**.

## Các bước cài đặt trên Windows Server

> Trước khi bắt đầu, nên thiết lập Explorer của Windows Server để hiển thị "File name extensions"

### Cài máy chủ Web (IIS)

<figure class="dg" data-dg="iis_step1" role="group" aria-label="Bước 1 trên 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>1 / 6 IIS</b>　<span style="opacity:.75">Tiếp theo: PHP</span></div>
</figure>

Nếu chức năng IIS chưa được bật trên máy chủ, trước tiên hãy cài chức năng IIS.
1. Mở wizard \[Add Roles and Features\] từ \[Manage\] của Server Manager  
   ![Add Roles and Features](../img/iis/iis_s01.png)
2. Ở \[Installation Type\], chọn "Role-based or feature-based installation"; ở \[Server Selection\], chọn máy chủ sẽ cài IIS (thường là máy chủ đang thao tác) rồi tiếp tục.
3. Ở \[Server Roles\], chọn "Web Server (IIS)" và thêm cả các chức năng được hiển thị  
   ![Thêm máy chủ Web](../img/iis/iis_s02.png)
4. Ở các màn hình \[Features\] và \[Web Server Role (IIS)\], cứ để nguyên và tiếp tục
5. Ở \[Role Services\], mở rộng \[Application Development\], đánh dấu "CGI" rồi tiếp tục  
   ![Thêm CGI](../img/iis/iis_s03.png)  
   Các role khác (xác thực, nén, v.v.) hãy thêm khi cần (bản thân Exment không cần thêm gì để hoạt động)
6. Ở \[Confirmation\], bấm "Install" và chờ cài đặt hoàn tất
7. Khi cài đặt xong, khởi động trình duyệt (Microsoft Edge, v.v.), truy cập http://localhost và kiểm tra rằng trang mặc định của IIS hiển thị được

> Khi cài trên Windows 10, hãy bật "Internet Information Services" ở \[Control Panel\] - \[Programs\] - \[Programs and Features\] - \[Turn Windows features on or off], rồi bật "CGI" ở \[Application Development Features\].

### Chuẩn bị PHP

<figure class="dg" data-dg="iis_step2" role="group" aria-label="Bước 2 trên 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>2 / 6 PHP</b>　<span style="opacity:.75">Tiếp theo: MySQL</span></div>
</figure>

Tải và cài PHP
1. Mở https://windows.php.net/downloads/releases/ (danh sách các tệp ZIP của PHP cho Windows)
2. Tải tệp ZIP `php-8.3.xx-nts-Win32-vs16-x64.zip` (loại Non Thread Safe; "xx" là số mới nhất trong danh sách). Không chọn PHP 8.5 trở lên: không cài được Exment 7.3  
   > Nếu dùng Windows bản 32 bit trong môi trường Windows 10, hãy tải `php-8.3.xx-nts-Win32-vs16-x86.zip`
3. Bấm chuột phải vào tệp ZIP đã tải để mở Properties, đánh dấu "Unblock" ở \[Security\] trong tab \[General\] rồi bấm \[OK\]  
   ![Unblock](../img/iis/iis_s04.png)
4. Giải nén nội dung tệp ZIP vào một thư mục thích hợp (ví dụ C:\PHP)
5. Thiết lập biến môi trường để chạy PHP  
   Chạy sysdm.cpl ở \[Run\] để hiển thị \[System Properties\]
6. Mở \[Environment Variables\] ở tab \[Advanced\]  
   ![System Properties](../img/iis/iis_s05.png)
7. Tìm và chọn mục có tên biến "Path" trong danh sách \[System variables\]  
   ![Biến môi trường](../img/iis/iis_s06.png)
8. Bấm \[Edit\] rồi bấm \[New\]  
   ![Sửa biến môi trường](../img/iis/iis_s07.png)
9.  Nhập đường dẫn của thư mục đã giải nén PHP (ví dụ C:\PHP) rồi bấm \[OK\] 3 lần  
    ![Nhập biến môi trường](../img/iis/iis_s08.png)
10. Trong Command Prompt, chạy  
    ```
    set path
    ```
    và kiểm tra rằng đường dẫn đến thư mục PHP đã được thiết lập
11. Tạo tệp thiết lập của PHP  
    Sao chép tệp "php.ini-production" trong thư mục đã giải nén PHP để tạo tệp php.ini
12. Sửa tệp php.ini rồi lưu
    1.  Trong phần "Paths and Directories", đổi  
        ```
        ;extension_dir = "ext"
        ```
        thành
        ```
        extension_dir = "C:\PHP\ext"
        ```
        (bỏ dấu ; ở đầu dòng để bỏ chú thích; đổi "C:\PHP\ext" theo thư mục đã giải nén PHP)
    2. Trong phần "Dynamic Extension", đổi
        ```
        ;extension=curl
        ;extension=gd
        ;extension=mbstring
        ;extension=openssl
        ;extension=pdo_mysql
        ;extension=sodium
        ;extension=zip
        ```
        thành
        ```
        extension=curl
        extension=gd
        extension=mbstring
        extension=openssl
        extension=pdo_mysql
        extension=sodium
        extension=zip
        ```
        (bỏ dấu ; ở đầu dòng để bỏ chú thích)
    3.  Trong phần "File Uploads", đổi  
        ```
        ;upload_tmp_dir=
        ```
        thành
        ```
        upload_tmp_dir = "C:\Temp"
        ```
        (bỏ dấu ; ở đầu dòng để bỏ chú thích)  
        ※Thư mục đã chỉ định sẽ là nơi lưu tạm khi tải tệp lên.
    4. Thêm dòng sau vào cuối tệp.
        ```
        extension=php_fileinfo.dll
        ```
    5. Tiếp theo, thêm các giá trị khuyến nghị cho Exment ("[Thiết lập khuyến nghị](/vi/server?id=Thiết-lập-khuyến-nghị)" ở trang thiết lập máy chủ).
        ```
        memory_limit = 512M
        max_input_vars = 10000
        upload_max_filesize = 10M
        post_max_size = 10M
        max_file_uploads = 100
        max_execution_time = 180
        ```

13. Chạy lệnh sau trong Command Prompt và kiểm tra rằng PHP hoạt động  
    ```
    php -v
    ```
    Nếu hiện phiên bản như "PHP 8.x.x (cli)" là đã chạy được PHP

    Nếu gặp lỗi không tìm thấy runtime Visual C++ 14.0, hãy tải và cài Visual C++ Redistributable Package cho Visual Studio 2015, 2017 và 2019 (vc_redist.x64.exe) từ [The latest supported Visual C++ downloads](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist)  
    ![vc_redist](../img/iis/VCredist_01.png)

### Cài MySQL

<figure class="dg" data-dg="iis_step3" role="group" aria-label="Bước 3 trên 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>3 / 6 MySQL</b>　<span style="opacity:.75">Tiếp theo: Chuẩn bị IIS</span></div>
</figure>

Cài MySQL dùng cho Exment và cấu hình ban đầu  
Ở đây cài MySQL 8.4.X

1. Truy cập trang [MySQL Community Downloads](https://dev.mysql.com/downloads/mysql/)
2. Bấm \[General Availability (GA) Releases\]  
   ![MySQL Community Downloads](../img/iis/iis_mysql01.png)
3. Chọn "8.4.X" ở \[Select Version\], chọn "Microsoft Windows" ở \[Select Operating System\], chọn "Windows (x86, 64bit)" ở \[Select OS Version\]
   ![Chọn bản tải về](../img/iis/iis_mysql02.png)  
   > Nếu dùng Windows bản 32 bit trong môi trường Windows 10, hãy chọn "Windows (x86, 32bit)" ở \[Select OS Version\]
4. Bấm nút \[Download\] ở dòng "ZIP Archive" của \[Other Downloads\] và tải tệp mysql-8.4.xx-winx64.zip
   ![Tải về](../img/iis/iis_mysql03.png)
5. Khi \[Login Now or Sign Up for a free account.\] hiện ra, bấm \[No thanks, just start my download.\] ở dưới cùng. Việc tải về bắt đầu
6. Bấm chuột phải vào tệp ZIP đã tải để mở Properties, đánh dấu "Unblock" ở \[Security\] trong tab \[General\] rồi bấm \[OK\]  
7. Giải nén nội dung tệp ZIP vào một thư mục thích hợp (ví dụ C:\MySQL)
8. Khởi động Command Prompt với quyền quản trị và chuyển đến thư mục mysql-8.4.xx-winx64\bin trong thư mục đã giải nén tệp ZIP
   Ví dụ: `cd C:\MySQL\mysql-8.4.xx-winx64\bin`
9.  Chạy lệnh sau để khởi tạo MySQL
    ```
    mysqld --initialize
    ```
    Nếu không hiện gì và dấu nhắc lệnh xuất hiện trở lại thì việc khởi tạo đã xong

    Nếu gặp lỗi không tìm thấy runtime Visual C++ 12.0, hãy xem [The latest supported Visual C++ downloads](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), rồi tải và cài bản tiếng Nhật (Japanese) của Microsoft Visual C++ Redistributable Package cho Visual Studio 2013 (vc_redist.x64.exe) từ \[Update for Visual C++ 2013 Redistributable Package\](https://support.microsoft.com/ja-jp/help/4032938/update-for-visual-c-2013-redistributable-package)  
    ![vc_redist](../img/iis/VCredist_02.png)
10. Chạy lệnh sau để kiểm tra MySQL khởi động. Nếu "mysqld: ready for connections." hiện ra thì đã khởi động đúng
    ```
    mysqld --console
    ```
11. Nhấn Ctrl + C để tạm dừng MySQL
12. Cài MySQL thành dịch vụ của Windows. Khi cài thành dịch vụ, MySQL được tự động chạy khi Windows khởi động
    ```
    mysqld --install
    ```
    Khi hiện "Service successfully installed." là xong
13. Để khởi động MySQL ngay, chạy lệnh sau
    ```
    net start mysql
    ```
    Khi hiện thông báo dịch vụ MySQL đã được khởi động thì MySQL đang chạy
14. Xem giá trị ban đầu của mật khẩu quản trị (root) để dùng MySQL  
    Nếu thư mục đã giải nén MySQL là C:\MySQL, trong C:\MySQL\mysql-8.4.xx-winx64\data có tệp có phần mở rộng .err; hãy mở tệp này bằng trình soạn thảo văn bản như Notepad  
    > Trong hình dưới, tên tệp là ExmentServer2.err  
    ![Tệp err](../img/iis/iis_mysql10.png)
15. Gần đầu tệp có dòng ghi "\[Note\] A temporary password is generated for root@localhost:". Chuỗi ký tự ghi sau đó là mật khẩu ban đầu. Hãy ghi lại mật khẩu này
16. Quay lại Command Prompt với quyền quản trị, chạy lệnh sau để thiết lập ban đầu cho MySQL
    ```
    mysql_secure_installation
    ```
    1. Khi được hỏi "Enter password for user root:", nhập mật khẩu ban đầu đã ghi lại rồi nhấn Enter
    2. "The existing password for the user account root has expired. Please set a new password." hiện ra  
       Khi được hỏi mật khẩu mới bằng "New password:", nhập mật khẩu mới rồi nhấn Enter; khi được xác nhận bằng "Re-enter new password:", nhập lại mật khẩu mới rồi nhấn Enter
       > Hãy dùng mật khẩu mạnh và khó đoán. Nên đáp ứng các yêu cầu: từ 8 ký tự trở lên; dùng từ 3 loại trở lên trong số chữ hoa / chữ thường / chữ số / ký hiệu; không dùng nguyên các từ có trong từ điển
    3. Bạn được hỏi có dùng VALIDATE PASSWORD PLUGIN không  
       Nếu đã đặt mật khẩu mạnh và khó đoán, hãy nhập một phím khác "y" rồi nhấn Enter
    4. Khi được hỏi "Change the password for root ?", nhập một phím khác "y" rồi nhấn Enter
    5. Với tất cả các câu hỏi xác nhận còn lại, nhập "y" rồi nhấn Enter
    6. Khi "All done!" hiện ra là thiết lập ban đầu đã xong
17. Chạy lệnh sau để đăng nhập MySQL
    ```
    mysql -u root -p
    ```
18. Khi được hỏi mật khẩu bằng "Enter password:", nhập mật khẩu vừa đặt rồi nhấn Enter
    ![MySQL login](../img/iis/iis_mysql12.png)
19. Khi dấu nhắc "MySQL>" hiện ra, chạy lần lượt các lệnh sau
    > Ở đây người dùng MySQL dùng cho Exment là "exment_user", mật khẩu là "M!p3~S$W7fLm"  
      Tên người dùng và mật khẩu thực tế hãy tự quyết định (hãy dùng mật khẩu mạnh và khó đoán)  
      Tên người dùng và mật khẩu này được dùng trong thiết lập ban đầu của Exment
    ```
    CREATE DATABASE exment_database;
    CREATE USER 'exment_user' IDENTIFIED BY 'M!p3~S$W7fLm';
    GRANT ALL ON exment_database.* TO 'exment_user';
    FLUSH PRIVILEGES;
    ```
20. Nhập như sau rồi nhấn Enter để đăng xuất khỏi MySQL
    ```
    \q
    ```

### Chuẩn bị IIS

<figure class="dg" data-dg="iis_step4" role="group" aria-label="Bước 4 trên 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>4 / 6 Chuẩn bị IIS</b>　<span style="opacity:.75">Tiếp theo: Composer</span></div>
</figure>

Chuẩn bị IIS để chạy Exment
1. Cài module URL Rewrite.  
   Truy cập https://www.iis.net/downloads/microsoft/url-rewrite và bấm \[Install this extension\]
2. urlrewrite2.exe được tải về; hãy chạy và cài đặt theo hướng dẫn trên màn hình
   1. Bấm \[Install\]  
      ![Cài đặt](../img/iis/IIS_WebPI01.png)
   2.  Bấm \[I Accept\]  
      ![Cài đặt](../img/iis/IIS_WebPI02.png)
   3.  Việc cài đặt bắt đầu  
      ![Cài đặt](../img/iis/IIS_WebPI03.png)
   4.  Bấm \[Finish\]  
      ![Cài đặt](../img/iis/IIS_WebPI04.png)
   5.  Bấm \[Exit\]  
      ![Cài đặt](../img/iis/IIS_WebPI05.png)
3. Mở \[Internet Information Services (IIS) Manager\] từ \[Tools\] của Server Manager  
   ![IIS Manager](../img/iis/iis_s09.png)
4. Ở pane Connections, mở rộng \[(tên máy chủ)\] - \[Sites\] rồi chọn \[Default Web Site\]
5. Ở Features View, bấm đúp \[Handler Mappings\]
6. Ở pane Actions, bấm \[Add Module Mapping\]
7. Nhập như sau vào \[Add Module Mapping\] rồi bấm \[OK\]  
   - Request path: *.php  
   - Module: FastCgiModule  
   - Executable: (đường dẫn của thư mục đã giải nén PHP)\php-cgi.exe (ví dụ C:\PHP\php-cgi.exe)  
   - Name: tùy ý (ví dụ: PHP)  
   ![Add Module Mapping](../img/iis/iis_s10.png)
8. Khi thông báo xác nhận hiện ra, bấm \[Yes\]

### Cài Composer

<figure class="dg" data-dg="iis_step5" role="group" aria-label="Bước 5 trên 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>5 / 6 Composer</b>　<span style="opacity:.75">Tiếp theo: Exment</span></div>
</figure>

Cài công cụ quản lý thư viện PHP (Composer) mà Exment cần
1. Truy cập [trang tải Composer (https://getcomposer.org/download/)](https://getcomposer.org/download/) và tải Composer-Setup.exe từ phần ghi "Download and run Composer-Setup.exe - it will install the latest composer version whenever it is executed"  
   ![Trang tải Composer](../img/iis/iis_composer01.png)
2.  Chạy Composer-Setup.exe đã tải
3.  Chọn "Install for all users"  
4.  Không đánh dấu "Developer Mode" và tiếp tục  
   ![Cài Composer](../img/iis/iis_composer03.png)
5. Kiểm tra rằng đường dẫn PHP hiển thị ở "Setting Check" là đúng rồi tiếp tục  
   ![Cài Composer](../img/iis/iis_composer04.png)
6. Nếu "PHP Configuration Error" hiện ra, đánh dấu \[Create a php.ini file\] hoặc \[Update this php.ini\] rồi tiếp tục  
   ![Cài Composer](../img/iis/iis_composer05.png)
7. Ở "Proxy Settings", chỉ định proxy dùng để kết nối Internet. Nếu không dùng proxy thì cứ tiếp tục  
   ![Cài Composer](../img/iis/iis_composer06.png)
8. Màn hình xác nhận hiện ra, bấm \[Install\]  
   ![Cài Composer](../img/iis/iis_composer07.png)
9. Khi "Information" hiện ra, cứ tiếp tục  
10. Bấm \[Finish\] để hoàn tất  

### Tải Exment và chuẩn bị chạy

<figure class="dg" data-dg="iis_step6" role="group" aria-label="Bước 6 trên 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>6 / 6 Exment</b>　<span style="opacity:.75">Đây là bước cuối cùng</span></div>
</figure>

<figure class="dg" data-dg="iis_place" role="group" aria-label="Nơi đặt thư mục Exment (IIS)">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>Nên</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\exment</b><small>Chỉ định riêng thư mục public bên trong làm thư mục ảo của IIS</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>Bên ngoài không xem được tệp cấu hình</b><small>URL mở lần đầu: http://localhost/<wbr>exment/admin</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>Không nên</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>Ngay dưới inetpub\wwwroot</b><small>Bên ngoài xem được nội dung thư mục</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>Bên ngoài xem được tệp cấu hình</b><small>Thiết lập cơ sở dữ liệu, mật khẩu email, v.v.</small></div></div>
</div>
</div>
<figcaption>Hãy quyết định trước nơi giải nén tệp ZIP</figcaption>
</figure>

<figure class="dg" data-dg="iis_perm" role="group" aria-label="Thứ tự thay đổi quyền ghi">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-folder"></i><div class="dg-t"><b>Cấp quyền cho thư mục exment</b><small>Cho phép IIS_IUSRS quyền “Write”</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">2</i><i class="dg-i i-window"></i><div class="dg-t"><b>Cài trên màn hình</b><small>Trên trình duyệt</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-lock"></i><div class="dg-t"><b>Bỏ quyền khỏi thư mục exment</b><small>Bỏ chọn “Write”</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Chỉ cấp quyền ở nơi cần thiết</b><small>storage và bootstrap/cache</small><small>Thư mục tạm cho tệp tải lên (ví dụ: C:\Temp)</small></div></div>
</div>
<figcaption>Sau khi cài đặt, hãy thu hẹp những nơi được phép ghi. Các nơi cần thiết khác có trong bảng ở các bước bên dưới</figcaption>
</figure>

1. Tải tệp zip của Exment (exment.zip) từ trang các bước cài đặt Exment ([https://exment.net/docs/#/vi/quickstart](https://exment.net/docs/#/vi/quickstart))
2. Bấm chuột phải vào tệp ZIP đã tải để mở Properties, đánh dấu "Unblock" ở \[Security\] trong tab \[General\] rồi bấm \[OK\]  
3. Giải nén nội dung thư mục exment trong tệp ZIP vào một thư mục thích hợp (ví dụ C:\exment)  
   Nếu ngay bên dưới C:\exment có các thư mục như app, config, public, storage, vendor thì đã giải nén đúng  
   **Tuyệt đối không giải nén ngay bên dưới thư mục "inetpub\wwwroot". Các tệp thiết lập có ghi giá trị thiết lập cơ sở dữ liệu, mật khẩu email, v.v. sẽ bị nhìn thấy từ bên ngoài, dẫn đến rò rỉ thông tin nghiêm trọng**
4. Tạo virtual directory  
   Mở Internet Information Services (IIS) Manager, ở pane \[Connections\] mở rộng \[(tên máy chủ)\] - \[Sites\], bấm chuột phải vào \[Default Web Site\] rồi chọn \[Add Virtual Directory\]  
   ![Default Web Site](../img/iis/iis_s11.png)
5. Cấu hình virtual directory như sau  
   Trong ví dụ, alias (đường dẫn của URL để truy cập Exment) là "exment"  
   Ở physical path, đặt đường dẫn của thư mục public trong thư mục đã giải nén tệp ZIP của Exment (ví dụ C:\exment\public)
   - Alias: exment  
   - Physical path: C:\exment\public  
   ![Add Virtual Directory](../img/iis/iis_s12.png)
6. Thêm "index.php" vào default document  
   Chọn \[Default Web Site\] rồi bấm đúp để mở \[Default Document\]  
   ![Default Document](../img/iis/iis_s13.png)
7. Ở pane \[Actions\], bấm \[Add\]
8. Thêm index.php  
   ![Thêm index.php](../img/iis/iis_s14.png)
9.  Thêm quy tắc thay thế URL (Rewrite) vào Web.config  
   Ở pane \[Connections\], chọn virtual directory đã thêm ở trên (trong ví dụ là exment) rồi bấm đúp để mở \[URL Rewrite\]  
   ![Trang chủ của virtual directory](../img/iis/iis_s15.png)
10. Ở pane \[Actions\], bấm \[Add Rule(s)\]  
   ![URL Rewrite](../img/iis/iis_s16.png)
11. Ở \[Add Rule(s)\], chọn \[Blank rule\] của \[Inbound rules\] rồi bấm \[OK\]  
   ![Add Rule(s)](../img/iis/iis_s17.png)
12. Ở \[Edit Inbound Rule\], tạo quy tắc như sau  
    ![Edit Inbound Rule](../img/iis/iis_s18.png)
    - Name: tên tùy ý
    - \[Match URL\]
      - Requested URL: Matches the Pattern
      - Using: Regular Expressions
      - Pattern: (.*)$
    - Conditions
      - Logical grouping: Match All
      - Bấm \[Add\] và thêm 2 điều kiện sau
        - Condition input: {REQUEST_FILENAME}  
        Type: Is Not a File
        - Condition input: {REQUEST_FILENAME}  
        Type: Is Not a Directory
    - Action
      - Action type: Rewrite
      - Action Properties
      - Rewrite URL: index.php/{R:1}
      - Append query string: ON
      - Log rewritten URL: OFF
    - Stop processing of subsequent rules: ON
13. Ở pane \[Actions\], bấm \[Apply\]
14. Khi "The changes have been successfully saved" hiện ra, bấm \[Back to Rules\]

15. Thiết lập quyền truy cập của thư mục để Laravel ghi được
    Cấp quyền ghi cho người dùng chạy IIS (IIS_IUSRS) đối với thư mục đã giải nén ZIP của Exment và đã cấu hình virtual directory  
    > Trong ví dụ là C:\exment
    
16. Thêm quyền truy cập ghi vào thư mục exment cho người dùng chạy IIS (IIS_IUSRS)
    1. Bấm chuột phải vào thư mục exment và chọn \[Properties\]
    2. Mở tab \[Security\] và bấm \[Edit\]
    3. Ở \[Permissions for exment\], bấm nút \[Add\] để hiển thị \[Select Users or Groups\]
    4. Nhập IIS_IUSRS vào ô \[Enter the object names to select\] rồi bấm \[Check Names\]
    5. Khi phần hiển thị đổi thành (tên máy tính)\IIS_IUSRS, bấm \[OK\]  
       ![Thêm người dùng](../img/iis/iis_s20_1.png)
    6. Màn hình quay lại \[Permissions for exment\]; bấm IIS_IUSRS ở ô \[Group or user names\], rồi đánh dấu \[Allow\] của \[Write\] ở ô \[Permissions\]  
    ![Sửa quyền truy cập](../img/iis/iis_s20.png)
    1. Bấm \[OK\] 2 lần để đóng Properties

<!--
Thực tế, có vẻ quyền ghi của IIS_IUSRS cần không chỉ cho thư mục storage mà cả cho các tệp và thư mục khác trong thư mục exment.
Vì chưa biết tối thiểu tài nguyên nào thực sự cần quyền đến mức nào, nên ở môi trường thử nghiệm, chúng tôi cấp quyền ghi của IIS_IUSRS cho toàn bộ thư mục C:\exment và kiểm tra rằng ứng dụng Web Exment hoạt động.
Khi biết được quyền truy cập tối thiểu, phần này sẽ được sửa lại cho khớp.

14. Thiết lập quyền truy cập của thư mục để Laravel ghi được
    > Cấp quyền ghi cho người dùng chạy IIS (IIS_IUSRS) đối với thư mục đã giải nén ZIP của Exment và đã cấu hình virtual directory (ví dụ C:\exment)
15. Cấu hình quyền truy cập
    1. Bấm chuột phải vào thư mục exment và chọn \[Properties\]
    2. Mở tab \[Security\] và bấm \[Edit\]
    3. Ở \[Permissions for exment\], bấm nút \[Add\] để hiển thị \[Select Users or Groups\]
    4. Nhập IIS_IUSRS vào ô \[Enter the object names to select\] rồi bấm \[Check Names\]
    5. Khi phần hiển thị đổi thành (tên máy tính)\IIS_IUSRS, bấm \[OK\]  
    6. Màn hình quay lại \[Permissions for exment\]; bấm IIS_IUSRS ở ô \[Group or user names\], rồi đánh dấu \[Allow\] của \[Write\] ở ô \[Permissions\]  
    7. Bấm \[OK\] 2 lần để đóng Properties
-->

17.  Khởi động trình duyệt (Chrome hoặc Microsoft Edge) và truy cập http://localhost/(alias của virtual directory)/admin (ví dụ `http://localhost/exment/admin`). Nếu không mở được với `/admin`, hãy mở không có phần đó.  
    Trang cài đặt của Exment hiện ra.
> Exment không hỗ trợ hiển thị trên Internet Explorer. Hãy dùng Chrome hoặc Microsoft Edge để truy cập Exment

   1. Kiểm tra Language và Timezone (trong ví dụ, Language là \[English\], Timezone là \[(GMT+09:00) 日本\]) rồi bấm \[Next\] (tùy ngôn ngữ hiển thị, nút là \[Tiếp\] hoặc \[次へ\])
   ![Các bước cài đặt](../img/iis/iis_s22.webp)

   2. Nhập các thiết lập về cơ sở dữ liệu đã tạo rồi bấm \[Tiếp\]
   > Trong ví dụ: <br />Cơ sở dữ liệu \[exment_database\] <br />Tên người dùng \[exment_user\] <br />Mật khẩu \[M!p3~S$W7fLm\] 

   ![Các bước cài đặt](../img/iis/iis_s23.webp)

   3. Ở màn hình "Kiểm tra yêu cầu hệ thống", xem kết quả rồi bấm \[Tiếp\]  
   Nếu có lỗi (✗), bạn không sang được màn hình tiếp theo. Hãy sửa lỗi rồi kiểm tra lại.  
   Nếu chỉ có cảnh báo (⚠), màn hình hiện "Có mục đang ở trạng thái cảnh báo. Bạn có chắc chắn muốn tiếp tục cài đặt không?". Hãy đọc nội dung cảnh báo, nếu không có vấn đề thì bấm \[OK\].  
   Giải thích từng mục có ở [Kiểm tra yêu cầu hệ thống](/vi/server?id=kiểm-tra-yêu-cầu-hệ-thống)

   4. Bấm \[Thực hiện cài đặt\]  
   ![Các bước cài đặt](../img/iis/iis_s24.webp)
   Màn hình chuyển sang "Đang cài đặt" và hiển thị tiến độ.  
   Nếu cài đặt hoàn tất bình thường, màn hình thiết lập ban đầu của Exment sẽ hiện ra.  
   Về thiết lập ban đầu, vui lòng xem [tại đây](/vi/first_setting?id=màn-hình-thiết-lập-ban-đầu).

18.  Khi cài đặt xong, gỡ quyền truy cập đã đặt cho thư mục exment

   1. Bấm chuột phải vào thư mục exment và chọn \[Properties\]
   > Trong ví dụ là C:\exment  
   2. Mở tab \[Security\] và bấm \[Edit\]
   3. Chọn \[IIS_IUSRS\] ở ô \[Group or user names\]
   4. Ở ô \[Permissions\], bỏ đánh dấu \[Allow\] của \[Write\]
   5. Bấm \[OK\] 2 lần để đóng Properties   

19.  Thêm quyền truy cập ghi cho một số thư mục. Các thư mục và tệp cần thêm như sau.

| Loại | Tên tệp / thư mục | Chức năng cần đến |
| ---- | ---- | ---- |
| Thư mục | storage | Tất cả chức năng |
| Thư mục | bootstrap/cache | Tất cả chức năng |
| Tệp | .env | Cài đặt đơn giản, khôi phục |
| Thư mục | config | Cài đặt đơn giản, khôi phục |
| Thư mục | app | Cài đặt đơn giản |
| Thư mục | public | Cài đặt đơn giản |
| Thư mục | resources | Cài đặt đơn giản |

Lưu ý: nếu thiếu thư mục `bootstrap/cache` hoặc không ghi được vào đó, Laravel dừng trước các trang của Exment, và IIS hiện lỗi 500 với trang trống. Nếu thiếu thư mục, hãy tạo nó rồi thêm quyền.

Ví dụ dưới đây là các bước thêm quyền cho thư mục storage.

   1. Bấm chuột phải vào thư mục storage và chọn \[Properties\]
   > Trong ví dụ là C:\exment\storage
   2. Mở tab \[Security\] và bấm \[Edit\]
   3. Ở \[Permissions for storage\], bấm nút \[Add\] để hiển thị \[Select Users or Groups\]
   4. Nhập IIS_IUSRS vào ô \[Enter the object names to select\] rồi bấm \[Check Names\]
   5. Khi phần hiển thị đổi thành (tên máy tính)\IIS_IUSRS, bấm \[OK\]  
       ![Thêm người dùng](../img/iis/iis_s20_1.png)
   6. Màn hình quay lại \[Permissions for storage\]; bấm IIS_IUSRS ở ô \[Group or user names\], rồi đánh dấu \[Allow\] của \[Write\] ở ô \[Permissions\]  
   7. Bấm \[OK\] 2 lần để đóng Properties

20.  Để lưu tạm được các tệp tải lên, thêm quyền truy cập ghi cho thư mục đã chỉ định ở upload_tmp_dir của php.ini
   1. Bấm chuột phải vào thư mục đó và chọn \[Properties\]
   > Trong ví dụ là C:\Temp
   2. Mở tab \[Security\] và bấm \[Edit\]
   3. Ở \[Permissions for Temp\], bấm nút \[Add\] để hiển thị \[Select Users or Groups\]
   4. Nhập IIS_IUSRS vào ô \[Enter the object names to select\] rồi bấm \[Check Names\]
   5. Khi phần hiển thị đổi thành (tên máy tính)\IIS_IUSRS, bấm \[OK\]  
       ![Thêm người dùng](../img/iis/iis_s20_1.png)
   6. Màn hình quay lại \[Permissions for Temp\]; bấm IIS_IUSRS ở ô \[Group or user names\], rồi đánh dấu \[Allow\] của \[Write\] ở ô \[Permissions\]  
   7. Bấm \[OK\] 2 lần để đóng Properties

   > Về thiết lập ban đầu sau khi cài đặt, vui lòng xem [tại đây](/vi/first_setting?id=màn-hình-thiết-lập-ban-đầu)

   
## Xử lý khi nâng phiên bản PHP
Khi đổi phiên bản PHP, hãy nâng phiên bản theo các bước sau.  
※Trong lúc nâng phiên bản, không truy cập được Exment.  
※Ví dụ dưới đây là các bước nâng từ PHP 8.2 lên PHP 8.3.  
※Cách nâng phiên bản có thể khác nhau tùy theo môi trường, thời điểm đưa vào, phiên bản và cách cài đặt.  

- Trước tiên, dừng IIS.

- Sao lưu thư mục chạy của PHP đang dùng. Có thể làm theo cách tùy ý, như đổi tên thư mục hoặc sao chép sang nơi khác.

- Tải PHP mới.  

   1. Mở https://windows.php.net/downloads/releases/ (danh sách các tệp ZIP của PHP cho Windows)
   2. Tải tệp ZIP `php-8.3.xx-nts-Win32-vs16-x64.zip` (loại Non Thread Safe; "xx" là số mới nhất trong danh sách). Không chọn PHP 8.5 trở lên: không cài được Exment 7.3  
      > Nếu dùng Windows bản 32 bit trong môi trường Windows 10, hãy tải `php-8.3.xx-nts-Win32-vs16-x86.zip`
   3. Giải nén nội dung tệp ZIP vào cùng đường dẫn với PHP trước đó.  
   ※ Giả định rằng PATH đã được thiết lập bằng biến môi trường.  

- Sao chép tệp php.ini từ thư mục PHP phiên bản trước đã sao lưu sang thư mục PHP phiên bản mới.

- Nếu cần, hãy sửa tệp php.ini.
   1. Nếu thư viện GD trong phần "Dynamic Extension" đang bị chú thích, hãy bật lên. Đổi
        ```
        ;extension=gd
        ```
        thành
        ```
        extension=gd
        ```
        (bỏ dấu ; ở đầu dòng để bỏ chú thích)

   ※ Tùy theo phiên bản PHP ban đầu, có thể đang là extension=gd2. Hãy đổi thành extension=gd.  

- Khởi động IIS.  

- Trong Command Prompt, v.v., kiểm tra rằng phiên bản PHP là 8.3.X.

~~~
php -v
~~~
