# Sao lưu và khôi phục (SQL Server)
Đây là các bước sao lưu / khôi phục (đưa về trạng thái cũ) dữ liệu của Exment bằng tay khi dùng SQL Server làm cơ sở dữ liệu.  

## Tổng quan
Khi dùng SQL Server, không thể sao lưu / khôi phục từ màn hình Exment. Hãy làm 2 việc sau bằng tay.

| Đối tượng | Cách làm |
| ---- | ---- |
| Cơ sở dữ liệu | Sao lưu và khôi phục bằng Microsoft SQL Server Management Studio (SSMS) |
| Tệp (4 loại bên dưới) | Dùng Explorer, v.v. để lưu cả thư mục sang nơi khác. Khi cần thì đưa trở lại |

- Tệp plugin
- Tệp đính kèm
- Tệp log
- Tệp thiết lập

<figure class="dg" data-dg="bsql_what" role="group" aria-label="Những thứ cần sao lưu khi dùng SQL Server">
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-data"></i>1. Cơ sở dữ liệu</div>
<div class="dg-node c-blue"><i class="dg-i i-window"></i><div class="dg-t"><b>Sao lưu bằng SSMS</b><small>Không thực hiện được từ màn hình Exment</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>Tệp .bak</b><small>Kiểm tra xem đã được tạo chưa</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-folder"></i>2. Tệp</div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Sao chép cả thư mục</b><small>Tệp đính kèm, plugin</small><small>Log, cấu hình, .env</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-download"></i><div class="dg-t"><b>Thư mục khác hoặc thiết bị lưu trữ ngoài</b><small>Bằng Explorer, v.v.</small></div></div>
</div>
</div>
<div class="dg-foot box">Tệp đính kèm và plugin đi cùng dữ liệu trong cơ sở dữ liệu. Hãy sao lưu cả hai vào cùng một thời điểm.</div>
<figcaption>Cần cả cơ sở dữ liệu và tệp</figcaption>
</figure>

## Sao lưu cơ sở dữ liệu
Đây là các bước sao lưu SQL Server.  
Hãy thực hiện vào lúc bạn muốn.  

- Khởi động Microsoft SQL Server Management Studio (SSMS).  
**※Nhất định phải đăng nhập bằng thành viên có một trong các vai trò: server role sysadmin, database role db_owner, database role db_backupoperator.**
![Màn hình sao lưu](../img/backup/sqlserver1.png)  

- Bấm chuột phải vào cơ sở dữ liệu cần sao lưu, chọn Tasks → Back Up.  
![Màn hình sao lưu](../img/backup/sqlserver2.png)  

- Ở màn hình Back Up Database, chọn "Backup type: Full" rồi bấm Add ở phần nơi lưu bản sao lưu.  
![Màn hình sao lưu](../img/backup/sqlserver3.png)  

- Hộp thoại chọn nơi lưu bản sao lưu hiện ra, hãy quyết định thư mục và tên tệp tùy ý rồi bấm nút OK.  
![Màn hình sao lưu](../img/backup/sqlserver4.png)  

- Quay lại màn hình Back Up Database và bấm nút OK. Việc sao lưu bắt đầu. Khi xong, một thông báo sẽ hiện ra.   
![Màn hình sao lưu](../img/backup/sqlserver5.png)  

- Hãy kiểm tra xem tệp sao lưu (.bak) đã được tạo ở nơi lưu đã chọn chưa.

## Sao lưu các loại tệp
Các tệp sau nằm trong những thư mục cố định trên máy chủ. Hãy dùng Explorer, v.v. để lưu cả thư mục sang thư mục khác hoặc thiết bị lưu trữ ngoài.
  
~~~
Tệp plugin    : (thư mục gốc của dự án)/storage/app/plugins
Tệp đính kèm  : (thư mục gốc của dự án)/storage/app/admin
Tệp lưu trữ   : (thư mục gốc của dự án)/storage/app/data_archive (nếu dùng [Lưu trữ dữ liệu])
Tệp log       : (thư mục gốc của dự án)/storage/logs
Tệp thiết lập : (thư mục gốc của dự án)/config
Tệp .env      : (thư mục gốc của dự án)/.env
~~~
    
**※Tệp .env là tệp chứa các thiết lập quan trọng của Laravel. Nên sao lưu tệp này. Tuy nhiên, khi khôi phục, đừng thay thế nguyên tệp đó**.

## Khôi phục cơ sở dữ liệu

<figure class="dg" data-dg="bsql_restore" role="group" aria-label="Thứ tự khôi phục">
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-n corner">1</i><i class="dg-i i-data"></i><div class="dg-t"><b>Sao lưu trạng thái hiện tại</b><small>Cơ sở dữ liệu và tệp, với tên khác</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">2</i><i class="dg-i i-check"></i><div class="dg-t"><b>Kiểm tra tên và ngày của tệp</b><small>Và không có ai đang dùng Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-restore"></i><div class="dg-t"><b>Khôi phục cơ sở dữ liệu</b><small>Bằng SSMS</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-folder"></i><div class="dg-t"><b>Đưa tệp về chỗ cũ</b><small>Bản sao lưu cùng thời điểm</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-update"></i><div class="dg-t"><b>Nếu khác phiên bản thì cập nhật</b><small>php artisan exment:update</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Lưu tệp log với tên khác</b><span class="dg-chips"><span>Nên</span></span><small>Log hiện tại được giữ lại</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Ghi đè nguyên tệp .env</b><span class="dg-chips"><span>Không nên</span></span><small>Vì có các thiết lập quan trọng</small></div></div>
</div>
<figcaption>Khi khôi phục, dữ liệu nhập sau lần sao lưu sẽ mất. Luôn bắt đầu từ bước 1</figcaption>
</figure>

Đây là các bước đưa bản sao lưu SQL Server trở lại.  
Nhất định phải kiểm tra rằng không có người dùng nào đang dùng Exment rồi mới thực hiện.  

<span class="red bold">Khi khôi phục, dữ liệu hiện tại sẽ được thay bằng dữ liệu tại thời điểm sao lưu. Dữ liệu đã nhập hoặc thay đổi sau khi sao lưu sẽ bị mất.</span>

Trước khi khôi phục, hãy làm các việc sau.

1. **Sao lưu trạng thái hiện tại.** Lưu cả [bản sao lưu cơ sở dữ liệu](?id=sao-lưu-cơ-sở-dữ-liệu) và [bản sao lưu các loại tệp](?id=sao-lưu-các-loại-tệp) ở trên với tên khác. Nếu không thành công, khôi phục bản này sẽ trở về trạng thái hiện tại.
2. **Kiểm tra tên và ngày của tệp sẽ khôi phục, cùng tên cơ sở dữ liệu đích.**

- Khởi động Microsoft SQL Server Management Studio (SSMS).  
**※Nhất định phải đăng nhập bằng thành viên có server role sysadmin hoặc dbcreator, hoặc bằng chủ sở hữu cơ sở dữ liệu (dbo).**
![Màn hình sao lưu](../img/backup/sqlserver1.png)  

- Bấm chuột phải vào cơ sở dữ liệu cần khôi phục, chọn Tasks → Restore → Database.  
![Màn hình sao lưu](../img/backup/sqlserver6.png)  

- Ở màn hình Restore Database, chọn "Source: Device", bấm "..." để mở hộp thoại Select backup devices.  
![Màn hình sao lưu](../img/backup/sqlserver7.png)  

- Khi bấm nút Add, hộp thoại Locate Backup File hiện ra. Chọn tệp sao lưu muốn khôi phục rồi bấm OK.  
![Màn hình sao lưu](../img/backup/sqlserver8.png)  

- Kiểm tra rằng tệp đã chọn được thêm vào hộp thoại Select backup devices, rồi bấm OK một lần nữa.  
![Màn hình sao lưu](../img/backup/sqlserver9.png)  

- Quay lại màn hình Restore Database. Chọn "Select a page: Options" để mở tab Options. Đánh dấu "Restore options: Overwrite the existing database" và "Server connections: Close existing connections to destination database", rồi bấm OK.  
![Màn hình sao lưu](../img/backup/sqlserver10.png)  

- Khi khôi phục xong, một thông báo sẽ hiện ra.  
![Màn hình sao lưu](../img/backup/sqlserver11.png)  


### Lưu ý khi khôi phục
- Khi phiên bản Exment lúc sao lưu khác với phiên bản Exment đang được cài, sau khi khôi phục cần cập nhật cơ sở dữ liệu lên mới.  
Ví dụ: phiên bản lúc sao lưu: v1.1.6, phiên bản hiện tại: v1.2.0 → cần cập nhật cơ sở dữ liệu lên mới nhất  
Khi đó, sau khi khôi phục, hãy chạy lệnh sau.  

~~~
php artisan exment:update
~~~
    
**※Không thể khôi phục cơ sở dữ liệu đã sao lưu bằng Exment phiên bản mới vào Exment phiên bản cũ**.


## Khôi phục các loại tệp
Dùng Explorer, v.v. để đưa cả thư mục các tệp đã lưu trở lại chỗ cũ.  

- Tệp plugin và tệp đính kèm gắn với dữ liệu trong cơ sở dữ liệu. Hãy khôi phục những tệp được sao lưu cùng lúc, cùng với cơ sở dữ liệu.
- Với tệp log, không nên ghi đè trực tiếp mà nên đặt tên khác rồi lưu vào cùng thư mục.
- Khi khôi phục sang máy chủ khác, hãy đặt `APP_KEY` trong `.env` của máy chủ đó giống giá trị trong `.env` trước. Nếu dùng mã hóa cột, hãy đặt cả `DATA_ENCRYPTION_KEYS` cùng giá trị. Nếu giá trị khác, không đọc được dữ liệu đã mã hóa.
  
~~~
Tệp plugin    : (thư mục gốc của dự án)/storage/app/plugins
Tệp đính kèm  : (thư mục gốc của dự án)/storage/app/admin
Tệp lưu trữ   : (thư mục gốc của dự án)/storage/app/data_archive (nếu dùng [Lưu trữ dữ liệu])
Tệp log       : (thư mục gốc của dự án)/storage/logs
Tệp thiết lập : (thư mục gốc của dự án)/config
~~~

## Xin đừng dùng Lưu trữ dữ liệu (SQL Server)
Ở phiên bản hiện tại, nếu cơ sở dữ liệu là SQL Server thì không thể khôi phục dữ liệu đã lưu bằng [Lưu trữ dữ liệu]. **Xin đừng dùng chức năng lưu trữ cho đến khi có phiên bản đã sửa.** Dữ liệu vẫn còn trong tệp lưu trữ, kể cả khi màn hình hiện "Không có tệp lưu trữ.". Chúng tôi dự định sửa ở một phiên bản sau. Sau khi cập nhật lên phiên bản đã sửa, có thể khôi phục dữ liệu từ các tệp lưu trữ hiện có.

- Ở tất cả các đối tượng, hãy để trống số ngày của "Tự động lưu trữ (cũ hơn số ngày)" rồi nhấn [Lưu]. Với dữ liệu của bảng, hãy mở [Đổi cài đặt] trong danh sách, để trống số ngày ở đó rồi nhấn [Lưu]. Nếu còn số ngày, dữ liệu sẽ được lưu trữ mỗi đêm.
- Hãy giữ lại các bản lưu trữ đã có, và cũng đừng đưa chúng vào thùng rác ([Vào thùng rác]). Với bản đã ở trong thùng rác, hãy nhấn [Lấy ra khỏi thùng rác] trước ngày ghi ở "Xóa hẳn vào".
- Khi sao lưu, hãy chép cả thư mục của tệp lưu trữ (`storage/app/data_archive`).
