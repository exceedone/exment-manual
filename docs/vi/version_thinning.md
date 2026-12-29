# Tinh giản phiên bản
Khi thay tệp đính kèm hoặc tệp của chia sẻ tệp, tệp trước đó được giữ lại làm "phiên bản cũ". Chức năng tinh giản phiên bản sẽ xóa dần các phiên bản cũ này mỗi đêm theo quy tắc (chính sách) bạn đặt, để giữ dung lượng lưu trữ nhỏ (giống "giới hạn lịch sử phiên bản" của SharePoint).

※ Chức năng này dùng được từ Exment v7.3.3.  
※ Ban đầu chức năng ở trạng thái "không dùng". Cho đến khi quản trị viên hệ thống bật "Tự động tinh giản các phiên bản cũ của tệp" trong [Quản lý chức năng](/vi/feature), không có gì bị xóa và chức năng không hiện trong menu.  
※ Chỉ quản trị viên hệ thống dùng được.

## Cách hoạt động
- Mỗi đêm (04:25), các phiên bản cũ mà chính sách không còn cần sẽ được chuyển vào **thùng rác**. Phiên bản trong thùng rác không hiện trong danh sách phiên bản cũ và không mở được.
- Sau số ngày đã đặt trong thùng rác (ban đầu là 30 ngày), chúng bị xóa hẳn cùng với tệp. Trước đó vẫn có thể khôi phục.
- Các phiên bản sau không bao giờ bị xóa, với bất kỳ chính sách nào:
  - phiên bản hiện tại (phiên bản chia sẻ tệp đang dùng)
  - phiên bản cũ mới nhất
  - phiên bản có dấu "giữ lại"
  - các phiên bản của tệp đang bị giữ pháp lý (legal hold) hoặc còn trong thời hạn lưu giữ, trong chia sẻ tệp
- Số phiên bản xóa trong một đêm có giới hạn (ban đầu 2.000). Khi nhiều hơn, việc xóa tiếp tục trong vài đêm.

## Màn hình tinh giản phiên bản
Mở "Cài đặt: Hệ thống" → "Tinh giản phiên bản" (URL là `/admin/version_thinning`).

### Chính sách
Chính sách của toàn trang.

![Màn hình tinh giản (chính sách)](../ja/img/version_thinning/top.png)

| Mục | Mô tả |
|---|---|
| Cách tinh giản | Chọn một trong ba cách bên dưới |
| Số lượng giữ | Số phiên bản cũ giữ lại ở cách "Theo số lượng" |
| Số ngày giữ | Ở cách "Theo thời gian", phiên bản cũ hơn số ngày này bị xóa. 0 là không xóa |
| Tối đa | Số phiên bản cũ nhiều nhất giữ lại cho một tệp. Khi thay tệp, phần vượt quá bị xóa hẳn ngay (không vào thùng rác và không khôi phục được) |
| Số xóa mỗi đêm | Số phiên bản nhiều nhất chuyển vào thùng rác trong một đêm |
| Số ngày trong thùng rác | Sau số ngày này, phiên bản bị xóa hẳn cùng với tệp |
| Số ngày trước khi chuyển sang lưu trữ rẻ của S3 | Chỉ hiện khi tệp được lưu trên S3. Xem "Lưu trữ rẻ của S3" bên dưới |

Các cách tinh giản:

| Cách | Phiên bản giữ lại |
|---|---|
| Tự động (khuyến nghị) | Dày ở gần đây, thưa ở xa: tất cả trong 30 ngày, mỗi giờ một bản đến 60 ngày, mỗi ngày một bản đến 180 ngày, trước đó mỗi tuần một bản |
| Theo số lượng | Giữ "Số lượng giữ" bản mới nhất |
| Theo thời gian | Chỉ giữ các bản mới hơn "Số ngày giữ" |

Khi lưu một chính sách sẽ xóa nhiều phiên bản hơn hiện tại, màn hình sẽ hiện trước "bao nhiêu phiên bản sẽ bị xóa". Hãy kiểm tra số lượng, đánh dấu ô xác nhận rồi lưu lại.

### Chính sách theo bảng
Mỗi bảng có thể có chính sách riêng thay cho chính sách của toàn trang. Ví dụ: bảng hợp đồng giữ lại tất cả phiên bản cũ.

![Chính sách theo bảng](../ja/img/version_thinning/tables.png)

| Lựa chọn | Hoạt động |
|---|---|
| Giống toàn bộ | Theo chính sách ở trên |
| Giữ lại tất cả | Các phiên bản cũ của tệp đính kèm trong bảng đó không bao giờ bị xóa (và không có giới hạn tối đa) |
| Tự động, Theo số lượng, Theo thời gian | Chính sách riêng của bảng đó (số lượng, số ngày, tối đa riêng) |

Chính sách của bảng được đưa vào mẫu (template) cùng với cài đặt của bảng.

Khi lưu nhiều bảng cùng lúc, nếu có dù chỉ một phiên bản hiện còn giữ sẽ bị xóa, màn hình sẽ hỏi xác nhận trước (kể cả khi trong cùng lần lưu có bảng khác được nới lỏng).

### Xem trước (chạy thử)
Nút "Xem trước" cho xem trước chính sách hiện tại sẽ xóa bao nhiêu phiên bản của bao nhiêu tệp, bao nhiêu dung lượng (và mất mấy đêm). Không có gì thay đổi. Tệp đính kèm và chia sẻ tệp được tính riêng. Khi không có gì bị xóa, màn hình hiện "Không có phiên bản nào bị giảm."

![Xem trước](../ja/img/version_thinning/preview.png)

Nút "Chạy ngay" chạy công việc của đêm một lần ngay bây giờ.

### Thùng rác
Hiện số phiên bản trong thùng rác và ngày phiên bản cũ nhất bị xóa hẳn. "Khôi phục tất cả từ thùng rác" đưa tất cả trở lại danh sách phiên bản cũ.

### Dung lượng
Các phiên bản cũ đang dùng bao nhiêu dung lượng. Được tính mỗi đêm, và cũng có thể tính bằng "Đếm ngay".
- Số lượng và kích thước phiên bản cũ của tệp đính kèm và của chia sẻ tệp, và của các bản trong thùng rác
- Kích thước theo bảng, theo không gian làm việc, theo người tạo (lớn trước). "Không rõ" là các phiên bản không ghi người tạo, hoặc người dùng đã bị xóa hẳn
- Bản ghi theo tháng (số và kích thước đã chuyển vào thùng rác, đã xóa hẳn, đã khôi phục)

![Dung lượng](../ja/img/version_thinning/storage.png)

Kích thước của các phiên bản cũ tạo trước v7.3.3 được đọc dần mỗi đêm. Cho đến khi xong, số "phiên bản chưa đọc kích thước" sẽ được hiện.

### Nhật ký
Nhật ký của các đêm, và của việc chạy và khôi phục bằng tay (khi nào, bao nhiêu bản, bao nhiêu dung lượng, ai). Cột "Theo chính sách nào" cho biết các phiên bản bị xóa theo chính sách nào (toàn trang, tên bảng, thư mục) và số lượng.

![Nhật ký](../ja/img/version_thinning/log.png)

## Dấu "giữ lại"
Hãy đánh dấu "giữ lại" cho phiên bản quan trọng hoặc phiên bản phải giữ theo luật. Phiên bản có dấu này không bị xóa bởi bất kỳ chính sách nào.
- **Tệp đính kèm**: trên màn hình dữ liệu, bấm "Phiên bản n" của tệp đính kèm để mở danh sách phiên bản cũ, rồi bấm "Giữ lại". Người có quyền xóa dữ liệu đó có thể đánh dấu.
- **Chia sẻ tệp**: trong danh sách "Phiên bản" của tệp, bấm nút ghim. Người có quyền quản lý tệp đó có thể đánh dấu.

![Phiên bản cũ của tệp đính kèm và "giữ lại"](../ja/img/version_thinning/attachment_versions.png)

## Chính sách của thư mục trong chia sẻ tệp
Trong chia sẻ tệp, mỗi thư mục có thể có chính sách riêng. Trong "Quy tắc" của thư mục, chọn "Phiên bản cũ của các tệp trong thư mục này" rồi lưu (các lựa chọn giống như của bảng).

![Chính sách của thư mục](../ja/img/version_thinning/folder_policy.png)

Chỉ quản trị viên hệ thống đặt được (giống giữ pháp lý và thời hạn lưu giữ, vì nó xóa phiên bản tệp của mọi người trong các thư mục bên dưới). Quản trị viên của không gian làm việc chỉ xem được. Mỗi lần thay đổi được ghi vào nhật ký kiểm toán của chia sẻ tệp với loại "cài đặt", kèm chính sách trước và sau.

Chính sách cũng áp dụng cho các thư mục bên trong. Thư mục gần nhất phía trên tệp có chính sách sẽ quyết định. Nếu không thư mục nào có, chính sách của toàn trang được áp dụng.

## Lưu trữ rẻ của S3
Khi tệp được lưu trên S3, các phiên bản cũ đã quá số ngày đặt trước có thể chuyển sang STANDARD_IA (truy cập không thường xuyên) của S3, chi phí lưu trữ thấp hơn.
- Đặt "Số ngày trước khi chuyển sang lưu trữ rẻ của S3" từ 1 trở lên thì chuyển mỗi đêm. 0 (ban đầu) là không chuyển. Khuyến nghị 90 ngày.
- Tệp nhỏ hơn 128 KB, phiên bản trong thùng rác và phiên bản hiện tại không được chuyển.
- Phiên bản đã chuyển vẫn mở được như trước. Mỗi lần mở tốn một ít phí.

## Giới hạn khi thay tệp
Khi đang dùng chức năng tinh giản, số phiên bản cũ giữ lại khi thay tệp là "Tối đa" của chính sách (khi không dùng, theo số lượng như trước). Nếu chính sách của bảng hoặc thư mục là "Giữ lại tất cả" thì không có giới hạn.
