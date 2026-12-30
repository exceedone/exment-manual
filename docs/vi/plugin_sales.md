# Chứng từ (ExmentSales, plugin chính thức)
"Chứng từ" là màn hình lập báo giá, xác nhận đơn hàng, phiếu giao hàng, hóa đơn và biên lai. Bạn nhập ở bên trái và vừa lập vừa xem trang A4 hiện ngay bên phải. Dữ liệu được lưu vào các bảng của gói bán hàng của Exment, nên có thể dùng nguyên danh sách, API, tìm kiếm, quyền và quy trình làm việc thông thường. Miễn phí.  
Trang này dành cho quản trị viên hệ thống cài đặt và thiết lập màn hình chứng từ, và cho người lập chứng từ hằng ngày.

※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

- Mã nguồn và tài liệu: [exceedone/exment-plugins (sales)](https://github.com/exceedone/exment-plugins/tree/main/sales)
- Tên: Exment Plugin Sales（帳票）. Tên nội bộ là `ExmentSales`, URL là `/plugins/exment_sales`.
- Đang phát triển. Hiện có màn hình tạo và sửa, và danh sách các chứng từ gần đây.

## Chức năng
| Chức năng | Nội dung |
| --- | --- |
| Nhập bên trái, A4 bên phải | Mỗi lần nhập, trang A4 vẽ theo bố cục chứng từ của Exment hiện ra bên phải (chưa lưu). Trên điện thoại, chuyển bằng các tab "Nhập" và "Xem trước" |
| Chi tiết | Nhập tên hàng, số lượng, đơn vị, đơn giá, thuế suất thì thành tiền (số lượng × đơn giá, phần lẻ dưới 1 yên bị bỏ) hiện ngay. Chọn "Từ mặt hàng" thì mã hàng, tên hàng, đơn vị, đơn giá, thuế suất được điền vào |
| Tạm tính, thuế, tổng | Phần lẻ chỉ được làm tròn xuống một lần cho mỗi thuế suất. Đây là cùng con số Exment ghi khi lưu, nên trước và sau khi lưu không thay đổi |
| Đơn giản / Chi tiết hơn | Ban đầu là "Đơn giản". Chọn "Chi tiết hơn" thì hiện thêm mặt hàng, mã hàng, loại dòng, ghi chú của dòng, cơ hội, trạng thái, v.v. |
| Số và hạn thanh toán | Số do Exment cấp khi lưu (ví dụ INV-202612-0001). Nếu lưu hóa đơn với hạn thanh toán để trống, hạn sẽ được điền từ ngày chốt và điều kiện thanh toán của khách hàng (nếu không có thì cuối tháng sau) |
| Kiểm tra thông tin công ty | Nếu thiếu thông tin công ty cần cho chứng từ (với hóa đơn là mã số đăng ký, tài khoản ngân hàng, v.v.), sẽ hiện ▲ |
| Tạo cả hóa đơn | Từ báo giá, xác nhận đơn hàng, phiếu giao hàng, tạo và mở hóa đơn có cùng khách hàng, tiêu đề, ghi chú, chi tiết |
| PDF | Sau khi lưu, có thể mở PDF của chứng từ đó bằng "PDF" ở trên |

## Phù hợp với công ty nào
- Công ty đang lập báo giá và hóa đơn bằng Excel hoặc Word, và không muốn sai số chứng từ hay cách tính thuế.
- Công ty muốn lưu hóa đơn đúng chế độ hóa đơn (invoice) của Nhật (mã số đăng ký, thuế theo từng thuế suất) cùng với dữ liệu khách hàng và cơ hội.

## Quy trình công việc
```
Lập báo giá (nhập khách hàng và chi tiết, kiểm tra trên trang A4 bên phải) → lưu (số được cấp)
  → khi có đơn hàng: xác nhận đơn hàng, phiếu giao hàng
  → "Lưu và tạo hóa đơn" để tạo hóa đơn (hạn thanh toán theo điều khoản của khách hàng)
  → kiểm tra PDF → phát hành bằng nút "Chứng từ" trên màn hình dữ liệu và lưu thành tệp đính kèm
```

## Yêu cầu
- Exment 7.3.1 trở lên (các bảng chứng từ của gói bán hàng và [Bố cục chứng từ](/vi/document_layout))

## Cách cài đặt và thiết lập ban đầu
1. Đưa Exment lên 7.3.1 trở lên.
2. Trong "Cài đặt quản trị" → "Quản lý tính năng", bật "Bán hàng (CRM / SFA)" và "Bố cục chứng từ" thành "Sử dụng".
3. Trên màn hình "Bố cục chứng từ", bấm [Tạo chứng từ của gói bán hàng], kiểm tra nội dung rồi bấm [Kích hoạt] (cần cho trang A4 bên phải).
4. Trong "Bên phát hành chứng từ", nhập tên công ty, địa chỉ, mã số đăng ký, tài khoản ngân hàng và hình con dấu.
5. Cài plugin này ([Danh sách plugin chính thức và gói](/vi/plugin_official)) rồi mở `/plugins/exment_sales`.

Ai dùng được là theo quyền của Exment. Người tạo được chứng từ là người có quyền tạo trên bảng đó; người sửa được là người sửa được dữ liệu đó. Khách hàng và mặt hàng chọn được chỉ là những gì người đó được xem.

## Cách sử dụng
### Lập báo giá

![Sửa báo giá (nhập bên trái, A4 bên phải)](../ja/img/plugin_sales/sales_editor.png)
1. Trên màn hình chứng từ, chọn loại "Báo giá" và tạo mới.
2. Bên trái, nhập khách hàng, tiêu đề, chi tiết. Chọn "Từ mặt hàng" thì nhập chi tiết nhanh hơn.
3. Kiểm tra cách trình bày và số tiền trên trang A4 bên phải.
4. Lưu. Số được cấp.

### Lập hóa đơn

![Hóa đơn (gợi ý hạn thanh toán)](../ja/img/plugin_sales/sales_invoice.png)
1. Trên màn hình báo giá, xác nhận đơn hàng hoặc phiếu giao hàng, bấm [Lưu và tạo hóa đơn].
2. Trên màn hình hóa đơn vừa mở, kiểm tra hạn thanh toán (nếu lưu khi để trống, hạn được điền theo điều khoản của khách hàng. Màn hình hiện như "Theo điều khoản của khách hàng này: 2027-01-31.").
3. Lưu, rồi kiểm tra bằng "PDF" ở trên.
4. Khi phát hành và lưu thành tệp đính kèm, dùng nút "Chứng từ" trên màn hình dữ liệu.

## Cập nhật và hoàn tác
- Phiên bản mới được cập nhật từ thông báo trong Quản lý tính năng ([Danh sách plugin chính thức và gói](/vi/plugin_official)).
- Khi cập nhật lên phiên bản Exment có thêm bảng hoặc cột cho gói bán hàng, thêm chúng bằng [Cập nhật gói] trong Quản lý tính năng ([Gói](/vi/pack)).

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Trang A4 bên phải không hiện | Đã tạo chứng từ của gói bán hàng trong "Bố cục chứng từ" và kích hoạt chưa |
| Hiện ▲ | Đã nhập thông tin công ty cần cho chứng từ đó (mã số đăng ký, tài khoản ngân hàng, v.v.) vào "Bên phát hành chứng từ" chưa |
| Lưu xong thì số tiền thay đổi | Màn hình và khi lưu dùng cùng một cách tính để không thay đổi. Nếu vẫn thay đổi, hãy kiểm tra cài đặt tính thuế (đã gồm thuế / chưa gồm thuế) |
| Không chọn được khách hàng hoặc mặt hàng | Người đó có quyền xem bảng khách hàng và mặt hàng không |

## Mục liên quan
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
- [Bán hàng (ExmentCRM)](/vi/plugin_crm)
- [Bố cục chứng từ](/vi/document_layout)
- [Gói](/vi/pack)
