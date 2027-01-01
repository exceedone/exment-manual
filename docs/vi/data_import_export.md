# Nhập / xuất dữ liệu
Trang này giải thích màn hình dùng để xuất dữ liệu của bảng ra tệp (export) và nhập dữ liệu từ tệp (import). Tệp là csv hoặc xlsx.

> **Dành cho người mới bắt đầu**: [ví dụ ở dưới](?id=example-customer-import) dùng bảng "Khách hàng" đã tạo ở trang trước. Nếu chưa tạo, vui lòng xem trước [Ví dụ: tạo bảng khách hàng](/vi/table?id=example-customer-table).

| Việc muốn làm | Nơi xem |
|---|---|
| Xuất dữ liệu ra tệp (tất cả các cột) | [Xuất dữ liệu](/vi/data_import_export?id=xuất-dữ-liệu) |
| Xuất ra tệp theo dạng của view đang xem | "Xuất dữ liệu (view)" |
| Nhập dữ liệu từ tệp | "Nhập dữ liệu" |
| Nhập và xuất bằng lệnh | [Nhập / xuất dữ liệu bằng lệnh](/vi/data_cmd_import_export) |
| Đưa lượng lớn dữ liệu vào cùng lúc bằng lệnh | [Nạp hàng loạt dữ liệu lớn](/vi/data_bulk_insert) |

<!-- mv:import -->
**Xem video (52 giây)**  
Từ khi điền vào mẫu đến khi nhập trên màn hình.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/import_en.webp" width="1280" height="720" aria-label="Nhập / xuất dữ liệu" style="max-width:100%;height:auto"><source src="/media/howto/import_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="vi" label="Tiếng Việt" src="/docs/media/howto/import_vi.vtt?v=b1" default></video>

<small>Giọng đọc: tiếng Anh, Kokoro (giọng tổng hợp), có phụ đề tiếng Việt. Dữ liệu và tên trên màn hình là giả định.</small>
<!-- /mv:import -->

## Các loại chức năng xuất và nhập dữ liệu
- Chức năng xuất và nhập hiện có các loại sau.
    - <span class="heading_smaller_than_h5">Xuất</span>  
    Xuất (export) dữ liệu của bảng đã lưu, với tất cả các cột.  

    - <span class="heading_smaller_than_h5">Xuất (view)</span>  
    Xuất (export) dữ liệu của bảng theo dạng của view đang hiển thị.  

    - <span class="heading_smaller_than_h5">Nhập</span>  
    Nhập (import) dữ liệu của bảng từ tệp csv hoặc xlsx.  

- Khi nhấp vào nút [Nhập/Xuất] trên màn hình danh sách dữ liệu của bảng, menu sau hiển thị.
![Màn hình dữ liệu](../img/data/data_export_import_button1.png)  

>Các mục không dùng có thể cho ẩn đi bằng [giá trị thiết lập](/vi/config).


## Xuất dữ liệu
Xuất (export) dữ liệu của bảng ra tệp.  
Định dạng tệp là csv hoặc xlsx (khuyến nghị).  

### Cách thao tác
- Hiển thị màn hình danh sách dữ liệu.
![Màn hình dữ liệu](../img/data/data_grid1.png)  

- Nút [Nhập/Xuất] hiển thị ở phía trên bên phải của trang, hãy nhấp vào.  
![Màn hình dữ liệu](../img/data/data_export1.png)  


- Menu hiển thị, hãy chọn mục muốn xuất.  
![Màn hình dữ liệu](../img/data/data_export2.png)  
    - <span class="heading_smaller_than_h5">Tất cả</span>  
    Xuất tất cả dữ liệu của bảng đó.  
    ※Tuy nhiên, **dữ liệu mà người dùng đăng nhập không có quyền sẽ không được xuất**.  
    
    - <span class="heading_smaller_than_h5">Trang hiện tại</span>  
    Xuất danh sách dữ liệu của trang đang mở.

    - <span class="heading_smaller_than_h5">Tất cả (kèm bình luận)</span>  
    Xuất tất cả dữ liệu của bảng đó và bình luận của từng dữ liệu.  
    Bình luận được xuất vào sheet "comment" với định dạng Excel, và vào tệp "comment" với định dạng CSV.  
    ※Chỉ hiển thị với bảng có "Sử dụng bình luận" là YES trong thiết lập bảng tùy chỉnh.  
    ※Bình luận được xuất ra là để xem. Khi nhập, sheet (tệp) "comment" không được đưa vào.

- Khi nhấp vào nút [CSV] hoặc [Excel], dữ liệu được tải xuống dưới dạng tệp.  
![Tệp xuất](../img/data/data_export3.webp)

### Danh sách các mục xuất
##### ID  
Số nguyên dương, được tự động đánh số liên tiếp khi đăng ký dữ liệu.

##### ID hệ thống (20 ký tự)
Chuỗi 20 ký tự chữ và số, được tự động gán khi đăng ký dữ liệu. Ít khi hiển thị trên màn hình. Dùng để phân biệt các dữ liệu.  

##### ID dữ liệu cha  
Là id của bảng cha, khi bảng đó được đăng ký là n của "1:n" trong cài đặt quan hệ. Khi không có cài đặt quan hệ thì để trống.  

##### Tên bảng của dữ liệu cha  
Là tên bảng cha (chữ và số), khi bảng đó được đăng ký là n của "1:n" trong cài đặt quan hệ. Khi không có cài đặt quan hệ thì để trống.  

##### Danh sách cột tùy chỉnh  
Các giá trị đăng ký làm cột tùy chỉnh được xuất theo từng cột.  

##### Ngày giờ tạo, Ngày giờ cập nhật, Ngày giờ xóa  
Ngày giờ tạo, ngày giờ cập nhật và ngày giờ xóa dữ liệu được xuất tương ứng.  

### Xuất quan hệ 1:n
- Khi xuất dữ liệu ở bảng được đăng ký là "1" của "1:n" trong cài đặt quan hệ, **danh sách dữ liệu của "n" có quan hệ cũng được xuất cùng lúc**.  

Ví dụ: khi đã lưu cài đặt quan hệ với "Thông tin hợp đồng" là 1 và "Thông tin chi tiết hợp đồng" là n  
![Quan hệ 1:n](../img/data/data_export4.webp)  
- Khi thực hiện xuất dữ liệu ở màn hình "Thông tin hợp đồng" (※"Khách hàng" trong hình là dữ liệu thử)  
![Quan hệ 1:n](../img/data/data_export5.png)  
- Cả dữ liệu của "Thông tin hợp đồng" và "Thông tin chi tiết hợp đồng" đều được xuất.
![Quan hệ 1:n](../img/data/data_export6.webp)  
![Quan hệ 1:n](../img/data/data_export7.webp)  
- Ở "ID dữ liệu cha" và "Tên bảng của dữ liệu cha" của danh sách dữ liệu "n", ID và tên bảng của bảng cha có quan hệ được xuất.

### Xuất quan hệ n:n
- Khi xuất dữ liệu ở bảng được đăng ký là n gốc của "n:n" trong cài đặt quan hệ, **thông tin liên kết với "n" có quan hệ cũng được xuất cùng lúc**.  

Ví dụ: khi đã lưu cài đặt quan hệ n:n giữa "Thông tin tổ chức" và "Thông tin người dùng"  
![Quan hệ n:n](../img/data/data_export8.webp)  
- Khi thực hiện xuất dữ liệu ở màn hình "Thông tin tổ chức",  
![Quan hệ n:n](../img/data/data_export9.png)  
- Dữ liệu của "Thông tin tổ chức" được xuất. Ngoài ra, dữ liệu liên kết "Thông tin người dùng" với "Thông tin tổ chức" cũng được xuất.
![Quan hệ n:n](../img/data/data_export10.webp)  
![Quan hệ n:n](../img/data/data_export11.webp)  
- "parent_id" là ID của thông tin tổ chức làm cha, "child_id" là ID của thông tin người dùng làm con.  


### Các lưu ý khác
- Với cả định dạng CSV và Excel, dòng 1 là tên cột (chữ và số), dòng 2 là tên hiển thị của cột (tiếng Nhật). Với định dạng CSV, tiêu đề cũng gồm 2 dòng. Mong bạn thông cảm.  
- Tệp xuất với định dạng CSV có mã ký tự UTF-8, mã xuống dòng LF, không có BOM.  
- Khi nhiều dữ liệu được xuất do cài đặt quan hệ, định dạng Excel sẽ có nhiều sheet, còn định dạng CSV sẽ gom nhiều tệp csv vào một tệp zip.  
- Với bảng có nhiều dòng, nên xuất bằng định dạng CSV. Định dạng Excel (xlsx) được tạo toàn bộ trong bộ nhớ trước khi ghi ra tệp, nên với bảng rất lớn có thể bị thiếu bộ nhớ.  


### Thay đổi giá trị xuất khi xuất dữ liệu
Khi xuất, ở các cột "ID dữ liệu cha", "Lựa chọn (từ bảng khác)", "Người dùng" và "Tổ chức", thông thường ID của dữ liệu ở bảng tham chiếu được xuất. Có thể đổi thành **giá trị của cột tùy chỉnh ở bảng tham chiếu**.  
Các bước được ghi ở dưới.  


#### Trường hợp parent_id (ID dữ liệu cha)
1. Mở màn hình cài đặt quan hệ.

2. Ở "Cột khóa khi xuất", thiết lập cột tùy chỉnh muốn xuất khi xuất dữ liệu, rồi lưu.  
![Màn hình dữ liệu](../img/data/data_import_column1.png)

3. Sau đó, khi xuất dữ liệu, giá trị xuất là giá trị của cột tùy chỉnh đã chọn, thay cho id. 

※Thông thường
![Màn hình dữ liệu](../img/data/data_import_column2.webp)  
  
※Khi chỉ định "Cột khóa khi xuất"
![Màn hình dữ liệu](../img/data/data_import_column3.webp)  

#### Trường hợp "Lựa chọn (từ bảng khác)", "Người dùng", "Tổ chức"
1. Mở màn hình cài đặt cột tùy chỉnh của cột đó.

2. Ở "Cột khóa khi xuất", thiết lập cột tùy chỉnh muốn xuất khi xuất dữ liệu, rồi lưu.  
![Màn hình dữ liệu](../img/data/data_export_column1.png)

3. Sau đó, khi xuất dữ liệu ở bảng nguồn tham chiếu, giá trị xuất là giá trị của cột tùy chỉnh đã chọn, thay cho id. 

※Thông thường
![Màn hình dữ liệu](../img/data/data_export_column2.webp)  
  
※Khi chỉ định "Cột khóa khi xuất"
![Màn hình dữ liệu](../img/data/data_export_column3.webp)  







## Xuất dữ liệu (view)
Xuất (export) dữ liệu của bảng ra tệp, theo dạng của view đang hiển thị.  
Định dạng tệp là csv hoặc xlsx (khuyến nghị).  

### Cách thao tác
- Hiển thị màn hình danh sách dữ liệu.
![Màn hình dữ liệu](../img/data/data_grid1.png)  

- Nút [Nhập/Xuất] hiển thị ở phía trên bên phải của trang, hãy nhấp vào.  
![Màn hình dữ liệu](../img/data/data_export1.png)  


- Menu hiển thị, hãy chọn mục muốn xuất.
![Màn hình dữ liệu](../img/data/data_viewexport1.png)  
    - <span class="heading_smaller_than_h5">Tất cả</span>  
    Xuất tất cả dữ liệu của bảng đó.  
    ※Tuy nhiên, **dữ liệu mà người dùng đăng nhập không có quyền sẽ không được xuất**.  

    - <span class="heading_smaller_than_h5">Trang hiện tại</span>  
    Xuất danh sách dữ liệu của trang đang mở.

- Khi nhấp vào nút [CSV] hoặc [Excel], dữ liệu được tải xuống dưới dạng tệp. Các mục của view đang hiển thị được xuất nguyên như vậy.  
![Tệp xuất](../img/data/data_viewexport2.webp)






## Nhập dữ liệu
Nhập (import) dữ liệu của bảng từ tệp.  
Định dạng tệp là csv hoặc xlsx (khuyến nghị). Dữ liệu cần được tạo trước, theo định dạng do Exment quy định.

Các bước như sau.

1. Xuất mẫu ("Xuất mẫu")  
2. Ghi dữ liệu muốn nhập vào mẫu ("Danh sách các mục nhập")  
3. Thực hiện nhập ("Thực hiện nhập dữ liệu")

![1 Xuất mẫu, 2 Ghi dữ liệu, 3 Nhập, 4 Kiểm tra kết quả](img/data/fig-import.webp)

Khi nhập xong, danh sách được tải lại. Nếu có lỗi, hãy sửa các dòng đó rồi nhập lại.

> Hiện tại, vì lý do hiệu năng, số lượng nhập được trong 1 lần là tối đa 5000 dữ liệu.  
Khi cần đăng ký hơn 5000 dữ liệu trong 1 lần, hãy cân nhắc [nạp dữ liệu lớn](/vi/data_bulk_insert).

**Trước khi nhập, hãy kiểm tra 4 điểm sau.**

- Hãy [sao lưu](/vi/backup) trước.
- Hãy dùng tệp mẫu được xuất từ màn hình. Thứ tự các cột khác nhau tùy bảng.
- **Ô trống có nghĩa là "làm cho trống".** Khi cập nhật dữ liệu đã đăng ký, giá trị đang có sẽ mất. Cột nào không muốn thay đổi, hãy xóa cả cột đó khỏi tệp ([Cách nhập cột tùy chỉnh khi nhập dữ liệu](?id=cách-nhập-cột-tùy-chỉnh-khi-nhập-dữ-liệu)).
- Hãy xóa các dòng trống ở giữa tệp. Các dòng phía sau có thể không được nhập.

### Cách thao tác

#### Xuất mẫu
Xuất tệp mẫu dùng để nhập dữ liệu.

- Hiển thị màn hình danh sách dữ liệu.
![Màn hình dữ liệu](../img/data/data_grid1.png)  

- Nút [Nhập/Xuất] hiển thị ở phía trên bên phải của trang, hãy nhấp vào.  
![Màn hình dữ liệu](../img/data/data_export1.png)  

- Trong phần xuất mẫu của nhập dữ liệu, nhấp vào [CSV] hoặc [Excel].
![Màn hình dữ liệu](../img/data/data_import1.png)  

- Tệp CSV hoặc Excel dùng để nhập dữ liệu được tải xuống. Nếu CSV nằm trong tệp zip, hãy giải nén rồi mở tệp CSV có tên của bảng (ví dụ `customer.csv`).  
![Màn hình dữ liệu](../img/data/data_import2.webp)  
※Định dạng tệp giống với khi xuất bằng "Xuất".  
Mẫu được xuất với 0 dữ liệu.

- Hãy ghi dữ liệu muốn nhập vào mẫu đã xuất.

### Danh sách các mục nhập
##### ID  
Số nguyên dương, được tự động đánh số liên tiếp khi đăng ký dữ liệu.  
Chỉ ghi khi muốn tự quyết định ID này lúc nhập.  
Khi không cần quyết định, hãy để trống. Khi nhập, hệ thống tự động đặt giá trị.  

##### ID hệ thống (20 ký tự)  
Chuỗi 20 ký tự chữ và số, được tự động gán khi đăng ký dữ liệu. Ít khi hiển thị trên màn hình.  
Chỉ ghi khi muốn tự quyết định ID hệ thống này lúc nhập.  
Khi không cần quyết định, hãy để trống. Hệ thống tự động đặt giá trị.  

##### ID dữ liệu cha  
Thông thường để trống.  
Khi bảng cần nhập được đăng ký là n của "1:n" trong cài đặt quan hệ, hãy nhập id của bảng cha.  
![Màn hình dữ liệu](../img/data/data_import11.webp)  
※Với thiết lập ban đầu, ID của dữ liệu ở bảng cha được chỉ định, nhưng **cũng có thể chỉ định cột tùy chỉnh để nhập**. Chi tiết vui lòng xem "[Thay đổi cách chỉ định dữ liệu của bảng khác](/vi/data_import_export?id=thay-đổi-cách-chỉ-định-dữ-liệu-của-bảng-khác)".  

##### Tên bảng của dữ liệu cha  
Thông thường để trống.  
Khi bảng đó được đăng ký là n của "1:n" trong cài đặt quan hệ, hãy nhập tên bảng cha (chữ và số).  
![Màn hình dữ liệu](../img/data/data_import12.webp)  

##### Danh sách cột tùy chỉnh  
Hãy ghi các giá trị cần đăng ký làm cột tùy chỉnh.  
※Cách ghi giá trị khác nhau tùy theo loại cột. Vui lòng xem "[Cách nhập cột tùy chỉnh khi nhập dữ liệu](/vi/data_import_export?id=cách-nhập-cột-tùy-chỉnh-khi-nhập-dữ-liệu)" ở dưới.

##### Ngày giờ tạo, Ngày giờ cập nhật, Ngày giờ xóa  
Thông thường để trống.  
Chỉ ghi khi muốn tự quyết định ngày giờ tạo, ngày giờ cập nhật, ngày giờ xóa dữ liệu.  
Khi để trống, hệ thống tự động đặt giá trị lúc nhập.


### Thực hiện nhập dữ liệu
Thực hiện nhập từ màn hình.

- Hiển thị màn hình danh sách dữ liệu.
![Màn hình dữ liệu](../img/data/data_grid1.png)  

- Nút [Nhập/Xuất] hiển thị ở phía trên bên phải của trang, hãy nhấp vào.  
![Màn hình dữ liệu](../img/data/data_export1.png)  

- Trong "Nhập (CSV)" hoặc "Nhập (Excel)", nhấp vào "Nhập".
![Màn hình dữ liệu](../img/data/data_import6.png)  

- Hộp thoại nhập hiển thị.  
![Màn hình dữ liệu](../img/data/data_import7.png)  

- Ở "Tệp nhập", chọn tệp mẫu đã ghi dữ liệu.  
  **Nếu giữa tệp có dòng chỉ gồm dấu phẩy (`,,,,`) hoặc chỉ gồm khoảng trắng, các dòng phía sau có thể không được nhập.** Màn hình không báo lỗi mà chỉ hiển thị "Nhập thành công!". Khi lưu bảng có dòng trống thành CSV trong Excel, có thể xuất hiện dòng chỉ gồm dấu phẩy. Trước khi nhập, hãy xóa các dòng trống ở giữa; sau khi nhập, hãy kiểm tra cả số lượng dữ liệu.

- Ở "Khóa chính", chọn cột dùng để nhận biết dữ liệu có trùng với dữ liệu đã đăng ký hay không. Nếu có dữ liệu trùng thì cập nhật, nếu không thì thêm mới.  
Chi tiết vui lòng xem "Các loại khóa chính" ở dưới.

- Sau khi thiết lập, nhấp vào [Gửi] của hộp thoại.

- Khi dữ liệu nhập có vấn đề, "Thông báo lỗi" hiển thị số dòng tính từ sau tiêu đề và nội dung lỗi.
![Lỗi nhập](../img/data/data_import8.png)  
※Bảng "Customer information" trong ảnh có các cột khác với "Khách hàng" trong ví dụ của trang này (có thêm mã khách hàng).  
※ Nếu mục được đặt là "[Bắt buộc](/vi/column?id=chi-tiết-các-mục-nhập-chung)" trong thiết lập cột tùy chỉnh không có giá trị, việc nhập sẽ không thành công. Hãy kiểm tra xem tệp mẫu có thiếu nội dung nhập không.
- Khi nhập xong bình thường, hộp thoại đóng lại và dữ liệu được tải lại.


### Khi nhập tệp được xuất từ trang khác
Không nhập nguyên tệp được xuất từ trang khác vào bảng đã có dữ liệu. Số ID ở mỗi trang là khác nhau, nên dữ liệu không liên quan có thể bị ghi đè, hoặc ID của dữ liệu hiện có bị thay đổi và các dòng chi tiết bị tách khỏi dữ liệu cha. Dù dữ liệu bị ghi đè, màn hình vẫn có thể không báo lỗi mà chỉ hiển thị "Nhập thành công!". Trước khi nhập, hãy luôn sao lưu.

Bạn có thể nhập vào bảng trống với khóa chính là "ID" (khi các bảng chi tiết, bảng đối ứng của "n:n" và thùng rác cũng trống). Hãy nhập các bảng được tham chiếu trước. Cột tệp không được nhập. Cột chọn người dùng có thể thành người khác, vì số ở mỗi trang là khác nhau.

Khi chuyển toàn bộ trang sang môi trường khác, hãy xem [Sao lưu / Khôi phục](/vi/backup). Khi chỉ chuyển thiết lập của bảng, hãy dùng [mẫu](/vi/template), rồi nhập dữ liệu vào các bảng trống được tạo ra.

### Cách xác định dữ liệu thêm mới và dữ liệu cập nhật
Khi nhập, với từng dòng, hệ thống phân biệt đó là dữ liệu thêm mới hay dữ liệu cập nhật cho dữ liệu đang có.  
Cách phân biệt như sau.

- Trên màn hình khi nhập, chỉ định cột "Khóa chính" dùng để phân biệt. (Ở đây lấy là "ID")  
※Khóa chính được chọn khi nhập. Vui lòng xem "Các loại khóa chính" ở dưới

- Khi nhập, hệ thống xem giá trị của cột ID trong dữ liệu nhập.
![Màn hình dữ liệu](../img/data/data_import3.webp)  

    - Khi ID của dữ liệu nhập để trống, dữ liệu được xử lý là dữ liệu thêm mới.
![Màn hình dữ liệu](../img/data/data_import4.webp)  

    - Khi ID của dữ liệu nhập có giá trị, hệ thống tìm xem trong các dữ liệu đã đăng ký có dữ liệu cùng ID không.  
![Màn hình dữ liệu](../img/data/data_import5.webp)  
    Nếu có dữ liệu cùng ID, dữ liệu đó được cập nhật bằng nội dung của dữ liệu nhập.  
    Nếu không có, dữ liệu nhập được thêm mới. Khi đó, ID là ID của dữ liệu nhập.  


### Các loại khóa chính

- ##### ID (khuyến nghị)  
Số nguyên do hệ thống tự động gán. Cũng được dùng cho quan hệ với bảng khác, v.v.  
Đây là mục tiện lợi và dễ nhập trước giá trị. Tuy nhiên, vì là mục được đánh số tự động, số ở mỗi trang là khác nhau. Trước khi nhập tệp được xuất từ trang khác, hãy xem "[Khi nhập tệp được xuất từ trang khác](?id=khi-nhập-tệp-được-xuất-từ-trang-khác)".

- ##### ID hệ thống (20 ký tự)  
Chuỗi 20 ký tự chữ và số do hệ thống tự động gán khi lưu dữ liệu.  
Trước khi nhập tệp được xuất từ trang khác, hãy xem "[Khi nhập tệp được xuất từ trang khác](?id=khi-nhập-tệp-được-xuất-từ-trang-khác)".  

- ##### Cột duy nhất  
Cột được đặt là "Duy nhất" trong thiết lập cột tùy chỉnh có thể chọn làm khóa chính. (Ví dụ: địa chỉ email, mã người dùng)    

### Cách nhập cột tùy chỉnh khi nhập dữ liệu
Cách ghi giá trị khi nhập khác nhau tùy theo loại cột tùy chỉnh.  
Vui lòng xem nội dung dưới đây.

**Ô trống có nghĩa là "xóa trống".** Khi cập nhật dữ liệu đã đăng ký, nếu ô để trống thì giá trị hiện tại bị xóa. Với cột tệp hoặc hình ảnh, tệp sẽ bị gỡ khỏi dữ liệu.  
Nếu không muốn thay đổi giá trị của cột nào, hãy xóa cả cột đó khỏi tệp nhập. Cột không có trong tệp sẽ giữ nguyên giá trị hiện tại.

##### Lựa chọn (lưu giá trị và nhãn)  
Hãy nhập "giá trị" đăng ký trong cơ sở dữ liệu, hoặc "nhãn" hiển thị trên màn hình.  

##### Lựa chọn (từ bảng khác), Người dùng, Tổ chức  
Hãy nhập **ID của bảng tham chiếu**.  
![Màn hình dữ liệu](../img/data/data_import10.webp)  
※Với thiết lập ban đầu, ID của dữ liệu ở bảng tham chiếu được chỉ định, nhưng **cũng có thể chỉ định cột tùy chỉnh để nhập**. Chi tiết vui lòng xem "[Thay đổi cách chỉ định dữ liệu của bảng khác](/vi/data_import_export?id=thay-đổi-cách-chỉ-định-dữ-liệu-của-bảng-khác)".  

##### YES/NO  
Hãy nhập "YES" hoặc "NO", hoặc "1" hoặc "0".  

##### Lựa chọn 2 giá trị  
Hãy nhập chữ hiển thị hoặc giá trị của "Lựa chọn 2 giá trị" đã nhập ở màn hình cột tùy chỉnh.  
![Màn hình dữ liệu](../img/data/data_import9.png)  

##### Các loại khác  
Hãy nhập nguyên giá trị cần đăng ký.  

### Thay đổi cách chỉ định dữ liệu của bảng khác
Khi nhập, ở các cột "ID dữ liệu cha", "Lựa chọn (từ bảng khác)", "Người dùng" và "Tổ chức", thông thường ghi ID của dữ liệu ở bảng tham chiếu. Có thể **chỉ định bằng giá trị của cột tùy chỉnh để nhập**.  
Các bước được ghi ở dưới.  


#### Trường hợp parent_id (ID dữ liệu cha)
1. Mở màn hình cài đặt quan hệ.

2. Ở "Cột khóa khi nhập", thiết lập cột tùy chỉnh dùng để tìm giá trị khi nhập, rồi lưu.  
※Chỉ chỉ định được cột đã đặt "Chỉ mục tìm kiếm" trong cài đặt cột tùy chỉnh.  
![Màn hình dữ liệu](../img/data/data_import13.png)

3. Sau đó, tải xuống tệp Excel dùng để nhập ở bảng con. Sheet "##setting##" có sẵn tên bảng con, "parent_id" và tên cột tùy chỉnh đã chỉ định của bảng cha.  
![Màn hình dữ liệu](../img/data/data_import14.webp)  

4. Không đổi nội dung của sheet này, hãy ghi dữ liệu nhập vào sheet của bảng con.  
Khi đó, ở cột "parent_id", ghi giá trị của cột tùy chỉnh đã đăng ký ở **Cột khóa khi nhập**.  
Trong ví dụ dưới đây, nhập giá trị "Mã hợp đồng" của bảng cha "Thông tin hợp đồng".
![Màn hình dữ liệu](../img/data/data_import15.webp)  
![Màn hình dữ liệu](../img/data/data_import16.webp)  

5. Sau đó, thực hiện nhập.

#### Trường hợp "Lựa chọn (từ bảng khác)", "Người dùng", "Tổ chức"
1. Mở màn hình cài đặt cột tùy chỉnh của cột đó.

2. Ở "Cột khóa khi nhập", thiết lập cột tùy chỉnh dùng để tìm giá trị khi nhập, rồi lưu.  
※Chỉ chỉ định được cột đã đặt "Chỉ mục tìm kiếm" trong cài đặt cột tùy chỉnh.  
![Màn hình dữ liệu](../img/data/data_import17.png)

3. Sau đó, tải xuống tệp Excel dùng để nhập ở bảng nguồn tham chiếu. Sheet "##setting##" có sẵn tên bảng nguồn tham chiếu, "value." + tên cột tùy chỉnh của bảng nguồn tham chiếu, và tên cột tùy chỉnh của bảng tham chiếu.  
![Màn hình dữ liệu](../img/data/data_import18.webp)  

4. Không đổi nội dung của sheet này, hãy ghi dữ liệu nhập vào sheet của bảng nguồn tham chiếu.  
Khi đó, ở cột tùy chỉnh của bảng nguồn tham chiếu, ghi giá trị của cột tùy chỉnh ở bảng tham chiếu đã đăng ký ở **Cột khóa khi nhập**.  
Trong ví dụ dưới đây, nhập giá trị "Mã khách hàng" của bảng tham chiếu "Master khách hàng".
![Màn hình dữ liệu](../img/data/data_import19.webp)  
![Màn hình dữ liệu](../img/data/data_import20.webp)  

5. Sau đó, thực hiện nhập.

#### Lưu ý
- Chỉ hỗ trợ nhập với định dạng Excel. Hiện chưa hỗ trợ định dạng CSV.

<a id="example-customer-import"></a>

## Ví dụ: đưa danh sách khách hàng vào từ CSV
Thêm 2 dữ liệu từ CSV vào "Khách hàng" (tên bảng `customer`) đã tạo ở [Ví dụ: tạo bảng khách hàng](/vi/table?id=example-customer-table).

1. Ở danh sách dữ liệu của "Khách hàng", nhấp vào [Nhập/Xuất], rồi nhấp vào [CSV] trong "Xuất mẫu" của phần nhập dữ liệu.
2. Một tệp zip được tải xuống. Giải nén rồi mở `customer.csv` ở bên trong (ví dụ này không dùng `##setting##.csv`). Dòng 1 là tên cột, dòng 2 là tên hiển thị của cột. Không xóa 2 dòng này và nhập từ dòng 3. Để trống các cột hệ thống như ID. "Người phụ trách" là cột nhập ID của người dùng nên ở đây hãy để trống.

   ~~~
   id,suuid,parent_id,parent_type,value.customer_name,value.tel,value.owner,created_at,updated_at,deleted_at
   ID,ID hệ thống (20 ký tự),ID dữ liệu cha,Tên bảng của dữ liệu cha,Tên khách hàng,Số điện thoại,Người phụ trách,Ngày giờ tạo,Ngày giờ cập nhật,Ngày giờ xóa
   ,,,,Thương mại Ví dụ,03-0000-0001,,,,
   ,,,,Công nghiệp Mẫu,03-0000-0002,,,,
   ~~~
   ※Số lượng và thứ tự cột tùy chỉnh khác nhau tùy bảng. Hãy luôn dùng tệp mẫu do chính bạn xuất ra. Nếu đã thêm [cột "Trạng thái"](/vi/column?id=example-status-column) thì sẽ có thêm 1 cột "Trạng thái". Có thể để trống khi nhập.

   ※Nếu mở trực tiếp `customer.csv` bằng Excel, chữ có thể bị lỗi hiển thị. Nếu dùng Excel, ở bước 1 hãy nhấp vào [Excel] thay cho [CSV]. Nội dung cần nhập giống nhau.

3. Lưu tệp. Với CSV, hãy lưu với bảng mã UTF-8.
4. Nhấp vào [Nhập/Xuất] → "Nhập", rồi chọn tệp đã lưu ở "Tệp nhập".
5. Ở "Khóa chính", chọn "ID". Dòng có ID trống được thêm thành dữ liệu mới. **Nếu nhập cùng một tệp 2 lần, mỗi khách hàng sẽ có 2 dữ liệu giống nhau.** Hãy chỉ nhập một lần và nhấp vào [Gửi].
6. Nếu có lỗi, hãy sửa dòng có số được ghi ở "Thông báo lỗi" rồi nhập lại.

Khi muốn sửa cùng lúc các khách hàng đã đăng ký, trước tiên xuất dữ liệu bằng "Xuất (tất cả cột hệ thống/cột tùy chỉnh)", giữ nguyên ID, sửa giá trị rồi nhập theo cùng cách.  
Khi muốn phân biệt bằng số như mã khách hàng, có thể dùng cột đó làm khóa chính (xem [Các loại khóa chính](?id=các-loại-khóa-chính)).

## Trang tiếp theo
- **Nếu mới bắt đầu, xem tiếp**: [Tổng quan về vai trò và quyền](/vi/permission)
