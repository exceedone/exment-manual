# Sao chép, gộp và tạo chứng từ hằng tháng
Sao chép các chứng từ của [Bán hàng (CRM / SFA)](/vi/feature_sales) (báo giá, đơn hàng, phiếu giao hàng, hóa đơn, biên lai) sang chứng từ tiếp theo, và để Exment tự tạo hóa đơn hằng tháng.  
Trang này dành cho người soạn chứng từ, và cho quản trị viên hệ thống cài đặt các tính năng này.

※ Tính năng này dùng được từ Exment v7.3.1 trở lên.  
※ Hãy bật "Bán hàng (CRM / SFA)" trong [Quản lý tính năng](/vi/feature). Với hóa đơn hằng tháng, bật thêm "Tự động tạo hóa đơn".  
※ Phần được ghi "ExmentSales" trong trang này cần plugin chính thức "Exment Plugin Sales" (ExmentSales). Phần còn lại là tính năng của chính Exment. <!-- Cần xác nhận: phiên bản phát hành ExmentSales, và phiên bản Exment cần có (README ghi 7.3.2 trở lên) -->

| Việc | Dùng |
|---|---|
| Sao chép sang chứng từ tiếp theo (báo giá → đơn hàng → phiếu giao hàng → hóa đơn → biên lai) | Exment |
| Sửa chứng từ đã phát hành và phát hành lại | Exment |
| Gộp nhiều phiếu giao hàng vào một hóa đơn | ExmentSales |
| Tạo hóa đơn hằng tháng | Exment (nút tạo lịch từ một hóa đơn là của ExmentSales) |

## Sao chép sang chứng từ tiếp theo
Trang dữ liệu của chứng từ có các nút tạo chứng từ tiếp theo. Nhấn nút sẽ tạo chứng từ tiếp theo với khách hàng, tiêu đề, các dòng... được sao chép.

| Từ | Nút | Tạo ra | Nội dung sao chép |
|---|---|---|---|
| Báo giá | Tạo đơn đặt hàng | Đơn hàng | Khách hàng, cơ hội, tiêu đề, ghi chú, các dòng. Báo giá gốc vào ô "Báo giá" |
| Báo giá | Tạo hóa đơn | Hóa đơn | Khách hàng, tiêu đề, ghi chú, các dòng |
| Đơn hàng | Tạo phiếu giao hàng | Phiếu giao hàng | Khách hàng, tiêu đề, ghi chú, các dòng. Đơn hàng gốc vào ô "Đơn hàng" |
| Đơn hàng | Tạo hóa đơn | Hóa đơn | Khách hàng, tiêu đề, ghi chú, các dòng. Đơn hàng gốc vào ô "Đơn hàng" |
| Phiếu giao hàng | Tạo hóa đơn | Hóa đơn | Khách hàng, tiêu đề, ghi chú, các dòng. Phiếu giao hàng gốc và đơn hàng của nó vào ô "Phiếu giao hàng" và "Đơn hàng" |
| Hóa đơn | Tạo biên nhận | Biên lai | Khách hàng, hóa đơn gốc vào ô "Hóa đơn", thành tiền (tổng gồm thuế của hóa đơn), "Nội dung" (tiêu đề của hóa đơn) |

Các dòng được sao chép gồm mặt hàng, mã hàng, tên hàng, số lượng, đơn vị, đơn giá, thành tiền, thuế suất, loại dòng, ghi chú và thứ tự.

### Cách sao chép
1. Mở trang dữ liệu của chứng từ gốc (ví dụ một báo giá).
2. Nhấn "Tạo đơn đặt hàng" (hoặc nút khác) ở góc trên bên phải.
3. Nhấn OK ở thông báo xác nhận.
4. Chứng từ mới (đơn hàng) được tạo và trang của nó mở ra.
5. Kiểm tra, và sửa bằng [Chỉnh sửa] nếu cần.

<!-- Ảnh màn hình: trang dữ liệu của một báo giá với các nút "Tạo đơn đặt hàng" và "Tạo hóa đơn" ở góc trên bên phải -->

- Số chứng từ (Q-202612-0001...), tạm tính, thuế và tổng được Exment điền khi lưu chứng từ mới.
- Các ngày (ngày đặt hàng, ngày giao hàng, ngày hóa đơn...) không được sao chép. Hãy mở chứng từ mới và nhập. <!-- Cần xác nhận: chứng từ sao chép có được lưu khi ngày bắt buộc còn trống không; khi đó năm tháng trong số chứng từ là ngày sao chép -->
- Người nhấn được nút là người xem được chứng từ gốc và tạo được chứng từ tiếp theo.
- Sau khi sao chép, hai chứng từ là dữ liệu riêng. Sửa một bên không làm thay đổi bên kia.
- Tên nút hiện theo ngôn ngữ của người dùng ("Make an order" bằng tiếng Anh, "Tạo đơn đặt hàng" bằng tiếng Việt...). Tên nút mà trang web đã đổi thì giữ nguyên.
- Có thể đổi nội dung sao chép và các nút trong [Cài đặt sao chép dữ liệu](/vi/copy). Các dòng được sao chép bởi các cài đặt "Sao chép các dòng", được dùng từ cài đặt sao chép chứng từ.
- Trang web đã dùng "Bán hàng (CRM / SFA)" ở v7.3.0 sẽ nhận các cài đặt sao chép này một lần khi cập nhật lên v7.3.1. Cài đặt mà trang web đã xóa thì không được thêm lại. <!-- Cần xác nhận: khi nào trang web cập nhật từ 7.3.0 nhận các cài đặt sao chép và bảng "Tự động tạo hóa đơn" (có migration khi cập nhật không) -->

### Sao chép bằng ExmentSales
Màn hình soạn của ExmentSales có các nút "Tạo đơn đặt hàng", "Tạo phiếu giao hàng", "Tạo hóa đơn" và "Tạo biên nhận" ở phía trên. Nhấn nút sẽ tạo chứng từ tiếp theo và mở nó trong màn hình soạn ("Đã sao chép. Hãy kiểm tra rồi lưu.").  
Nút "Lưu và tạo hóa đơn" trên màn hình soạn báo giá, đơn hàng hoặc phiếu giao hàng cũng tạo hóa đơn có cùng khách hàng, tiêu đề, ghi chú và các dòng.

## Sửa chứng từ đã phát hành
Chứng từ đã phát hành (PDF) **giữ nguyên như lúc phát hành**. Sửa dữ liệu sau đó không làm thay đổi PDF đã phát hành, email đã gửi hay [trang nhận](/vi/sales_documents_send).

Để sửa và phát hành lại:

1. Sửa chứng từ bằng [Chỉnh sửa] trên trang dữ liệu (với ExmentSales là màn hình soạn) rồi lưu.
2. Kiểm tra bằng "Chứng từ" > "Xem trước".
3. Phát hành lại bằng "Chứng từ" > "Phát hành và lưu làm tệp đính kèm". PDF mới được thêm vào tệp đính kèm; các PDF đã phát hành trước vẫn được giữ.
4. Muốn gửi lại, mở "Chứng từ" > "Gửi qua email" và gửi từ ô của lần phát hành mới.
5. Liên kết đã gửi trước vẫn cho PDF cũ. Nếu không cần nữa, nhấn [Dừng liên kết] trong ô của lần phát hành cũ.

- Chỉ người có quyền sửa dữ liệu mới phát hành được. Người chỉ xem được vẫn xem trước được.
- Cột "Trạng thái" của hóa đơn có "Đã hủy". Có thể dùng để đánh dấu hóa đơn đã được thay thế (không tự đổi).

## Gộp nhiều phiếu giao hàng vào một hóa đơn
※ Đây là tính năng của ExmentSales.

Chọn một số phiếu giao hàng của cùng một khách hàng và gộp vào một hóa đơn (bản nháp). Dùng khi giao hàng nhiều lần trong tháng và lập một hóa đơn vào cuối tháng.

1. Trong ExmentSales, mở danh sách phiếu giao hàng.
2. Lọc theo khoảng thời gian hoặc khách hàng, rồi đánh dấu các phiếu cần gộp.
3. Nhấn "Gộp các phiếu giao hàng đã chọn vào một hóa đơn".
4. Hóa đơn được lưu dưới dạng bản nháp và mở trong màn hình soạn. Kiểm tra, nếu sửa thì lưu, rồi phát hành.

<!-- Ảnh màn hình: danh sách phiếu giao hàng của ExmentSales, đã đánh dấu các phiếu và nút "Gộp các phiếu giao hàng đã chọn vào một hóa đơn" -->
<!-- Ảnh màn hình: các dòng của hóa đơn đã gộp (dòng "Giao ngày 2026/12/05 (D-202612-0003)" và các dòng của phiếu đó bên dưới) -->

Hóa đơn được tạo:

| Mục | Giá trị |
|---|---|
| Khách hàng | Khách hàng của các phiếu giao hàng |
| Tiêu đề | Tiêu đề của phiếu giao hàng có ngày sớm nhất |
| Ngày hóa đơn | Ngày gộp |
| Trạng thái | Bản nháp |
| Ghi chú | "Gộp các phiếu giao hàng D-…, D-…" |
| Các dòng | Với mỗi phiếu giao hàng, theo thứ tự ngày (cùng ngày thì theo số), một dòng văn bản "Giao ngày 2026/12/05 (D-202612-0003)" và các dòng của phiếu đó |

- Chỉ gộp được phiếu giao hàng của **cùng một khách hàng**, **từ 2 đến 50** phiếu.
- Cần quyền tạo hóa đơn. Chỉ chọn được các phiếu giao hàng mà bạn xem được.
- Các phiếu giao hàng giữ nguyên; trạng thái của chúng không đổi.
- Ô "Phiếu giao hàng" của hóa đơn để trống (vì gộp nhiều phiếu). Ghi chú và các dòng tiêu đề cho biết đã gộp những phiếu nào.

| Thông báo | Cần làm |
|---|---|
| Hãy chọn từ hai phiếu giao hàng trở lên. | Chọn từ 2 phiếu trở lên |
| Mỗi lần gộp tối đa 50 phiếu. | Chia thành nhóm 50 phiếu trở xuống |
| Chỉ gộp được phiếu giao hàng của cùng một khách hàng. | Lọc theo khách hàng trước |

## Tạo hóa đơn hằng tháng
Khi tạo lịch trong "Tự động tạo hóa đơn", hóa đơn **bản nháp** được tạo vào một ngày cố định mỗi tháng. Dùng cho phí bảo trì, phí dùng hằng tháng và các hóa đơn giống nhau mỗi tháng.

- Chỉ tạo bản nháp. **Chỉ gửi khi có người kiểm tra và gửi.**
- Khi tạo xong, người tạo lịch được báo trong thông báo ở phía trên màn hình.

### Bắt đầu (quản trị viên hệ thống)
1. Trong "Cài đặt hệ thống" > "[Quản lý tính năng](/vi/feature)", bật "Bán hàng (CRM / SFA)" và "Tự động tạo hóa đơn", rồi lưu. Ban đầu chúng tắt.
2. Bảo đảm cron của máy chủ đang chạy ([Tác vụ theo lịch](/vi/scheduled_jobs)).
3. Thêm người tạo lịch vào nhóm vai trò "Bán hàng" ([Nhóm vai trò / Thiết lập quyền](/vi/role_group)). "Bán hàng" xem, tạo và sửa được cả "Tự động tạo hóa đơn" và "Hóa đơn". Nếu dùng nhóm vai trò khác, hãy cấp quyền tạo dữ liệu cho hai bảng này.

Khi "Tự động tạo hóa đơn" tắt, vẫn soạn được lịch nhưng không có hóa đơn nào được tạo.

### Tạo lịch
1. Mở "Bán hàng & khách hàng" > "Tự động tạo hóa đơn" trong menu và nhấn [Tạo mới].
2. Nhập các mục bên dưới.
3. Trong "Chi tiết tự động tạo hóa đơn", nhập các dòng của mỗi tháng (tên hàng, số lượng, đơn giá, thuế suất...).
4. Lưu.

<!-- Ảnh màn hình: biểu mẫu "Tự động tạo hóa đơn" (tên lịch, khách hàng, ngày bắt đầu, ngày lập hóa đơn, mấy tháng một lần, hạn thanh toán, và các dòng bên dưới) -->

| Mục | Nội dung |
|---|---|
| Tên lịch | Bắt buộc. Hiện trong thông báo |
| Khách hàng | Bắt buộc. Khách hàng của hóa đơn |
| Hợp đồng | Hợp đồng liên quan (không bắt buộc) |
| Tiêu đề hóa đơn | Tiêu đề của hóa đơn. Để trống: tên lịch |
| Ngày bắt đầu | Bắt buộc. Tạo hóa đơn từ ngày này |
| Ngày kết thúc | Không tạo hóa đơn có ngày lập sau ngày này. Để trống: không có ngày kết thúc |
| Ngày lập hóa đơn | Ngày 1 đến 28, hoặc cuối tháng. Ban đầu là cuối tháng |
| Mấy tháng một lần | Từ 1 đến 12. Ban đầu là 1 (mỗi tháng) |
| Hạn thanh toán (sau mấy tháng) | Sau tháng của ngày lập hóa đơn mấy tháng. Ban đầu là 1 (tháng sau). Để trống: theo điều khoản thanh toán của khách hàng, như hóa đơn lưu trên màn hình |
| Hạn thanh toán (ngày) | Ngày 1 đến 28, hoặc cuối tháng. Ban đầu là cuối tháng |
| Tạo trước mấy ngày | Tạo trước ngày lập hóa đơn mấy ngày. Ban đầu là 0 (đúng ngày) |
| Sử dụng | Tắt: không tạo |
| Thuế | Chưa gồm thuế hoặc đã gồm thuế |
| Ghi chú | Ghi chú của hóa đơn |
| Ngày lập hóa đơn kế tiếp | Tự điền (xem bên dưới) |
| Hóa đơn tạo gần nhất, Thời điểm tạo gần nhất | Tự điền |

### Hóa đơn được tạo
Tác vụ lúc 5:00 mỗi ngày (`exment:invoice-schedule`) tìm các lịch đã đến ngày và tạo hóa đơn.

- Ngày hóa đơn: ngày lập hóa đơn của lịch (ví dụ 31 tháng 12)
- Hạn thanh toán: "Hạn thanh toán (ngày)" của tháng sau tháng lập hóa đơn "Hạn thanh toán (sau mấy tháng)" tháng (cuối tháng sau: 31 tháng 1)
- Khách hàng, tiêu đề, ghi chú, thuế và các dòng: lấy từ lịch
- Trạng thái: Bản nháp
- Số, tạm tính, thuế và tổng: Exment điền, như hóa đơn lưu trên màn hình
- Người tạo: người đã tạo lịch

Sau đó, "Ngày lập hóa đơn kế tiếp" của lịch chuyển sang lần sau (31 tháng 1), và "Hóa đơn tạo gần nhất" hiện hóa đơn vừa tạo.

Người tạo lịch được báo trong thông báo (chuông) ở phía trên: "Đã tạo hóa đơn tự động: (tên lịch)". Mở hóa đơn từ liên kết, kiểm tra, phát hành rồi [gửi qua email](/vi/sales_documents_send).

<!-- Ảnh màn hình: thông báo ở phía trên màn hình với "Đã tạo hóa đơn tự động: …" -->

### Ngày lập hóa đơn đầu tiên
- Khi "Ngày lập hóa đơn kế tiếp" còn trống, lần đầu là ngày lập hóa đơn trong tháng của ngày bắt đầu. Nếu ngày đó trước ngày bắt đầu thì lần đầu là ngày lập hóa đơn của tháng sau.  
  Ví dụ: ngày bắt đầu 10 tháng 12, ngày lập hóa đơn ngày 5 → lần đầu là 5 tháng 1.
- Khi nhập ngày vào "Ngày lập hóa đơn kế tiếp", hóa đơn được tạo từ ngày đó.

### Khi không tạo hóa đơn
| Khi | Kết quả |
|---|---|
| "Sử dụng" đang tắt | Không tạo |
| Ngày lập hóa đơn kế tiếp sau ngày kết thúc | Không tạo (lịch đã kết thúc) |
| Lịch nằm trong thùng rác | Không tạo |
| Người tạo lịch không có quyền tạo hóa đơn hoặc không xem được lịch | Không tạo. Người đó được báo "Không tạo được hóa đơn: (tên lịch)". Không báo lại khi thông báo đó còn chưa đọc |
| "Tự động tạo hóa đơn" hoặc "Bán hàng (CRM / SFA)" đang tắt | Không làm gì |

- Hóa đơn được tạo với quyền của người tạo lịch. Ví dụ khi người đó nghỉ việc, người có quyền nên tạo lại lịch.
- Không bao giờ tạo hai hóa đơn cho cùng một kỳ, kể cả khi tác vụ chạy trễ hoặc hai tác vụ chạy cùng lúc.

### Khi tác vụ không chạy một thời gian
Nếu đã qua nhiều ngày lập hóa đơn (ví dụ máy chủ bị dừng), **chỉ tạo hóa đơn của kỳ mới nhất**. Các kỳ trước không được tạo, và thông báo ghi "(… kỳ trước đã qua ngày không được tạo; hãy tạo bằng tay nếu cần)". Không bao giờ tạo nhiều hóa đơn cùng lúc.

### Kiểm tra tác vụ (quản trị viên hệ thống)
- Trang [Tác vụ theo lịch](/vi/scheduled_jobs) có "Bán hàng: tự động tạo hóa đơn", kèm lần chạy cuối và kết quả. Khi "Tự động tạo hóa đơn" tắt, tác vụ không chạy.
- Muốn chạy bằng tay, dùng lệnh dưới đây. Lệnh in ra số hóa đơn đã tạo và số lần thất bại.

~~~
php artisan exment:invoice-schedule
~~~

### Tạo lịch bằng ExmentSales
Nút "Tạo tự động hằng tháng" trên màn hình soạn hóa đơn của ExmentSales tạo lịch từ hóa đơn đó.

- Khách hàng, tiêu đề, thuế, ghi chú và các dòng được sao chép. Tên lịch là tiêu đề của hóa đơn (hoặc số hóa đơn).
- Ngày bắt đầu là một tháng sau ngày hóa đơn; ngày lập hóa đơn là ngày của ngày hóa đơn (cuối tháng nếu sau ngày 28 hoặc là ngày cuối tháng); mỗi tháng; hạn thanh toán là cuối tháng sau.
- Lịch được tạo ở **trạng thái dừng ("Sử dụng" tắt)**. Trang của lịch mở ra: kiểm tra, bật "Sử dụng" rồi lưu.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Không thấy các nút như "Tạo đơn đặt hàng" | "Bán hàng (CRM / SFA)" đã bật chưa. Bạn có quyền tạo chứng từ tiếp theo không. Cài đặt sao chép còn trong [Cài đặt sao chép dữ liệu](/vi/copy) không |
| Ngày của chứng từ sao chép bị trống | Ngày không được sao chép. Mở chứng từ và nhập |
| Không có hóa đơn nào được tạo | "Tự động tạo hóa đơn" đã bật chưa. cron có chạy không ([Tác vụ theo lịch](/vi/scheduled_jobs)). "Sử dụng" đã bật chưa. Ngày kết thúc đã qua chưa. Kiểm tra "Tạo trước mấy ngày" |
| Nhận thông báo "Không tạo được hóa đơn" | Người tạo lịch có quyền tạo hóa đơn và xem lịch không |
| Thiếu hóa đơn của tháng trước | Các kỳ trong lúc tác vụ dừng không được tạo. Hãy tạo bằng tay |
| Hóa đơn đã tạo chưa được gửi | Không có gì tự gửi. Kiểm tra, phát hành rồi gửi |

## Mục liên quan
- [Gửi chứng từ qua email](/vi/sales_documents_send)
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
- [Cài đặt sao chép dữ liệu](/vi/copy)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
- [Quản lý tính năng](/vi/feature)
- [Plugin chính thức](/vi/plugin_official)
