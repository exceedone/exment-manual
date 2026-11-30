# Đơn vị phát hành
Đặt thông tin công ty in trên báo giá, hóa đơn và các chứng từ khác: tên công ty, địa chỉ, điện thoại, số đăng ký của hóa đơn hợp lệ, tài khoản ngân hàng, logo và con dấu.  
Đơn vị phát hành đặt ở đây là đơn vị mà khối "issuer" của [bố cục chứng từ](/vi/document_layout) in ra.  
Trang này dành cho quản trị viên hệ thống đặt đơn vị phát hành.

※ Tính năng này dùng được từ Exment v7.3.0 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Bố cục chứng từ" trong "[Quản lý tính năng](/vi/feature)". Khi tắt, không mở được trang đơn vị phát hành. Đơn vị phát hành đã lưu vẫn được giữ.

## Mở trang đơn vị phát hành
Chỉ quản trị viên hệ thống mới mở được trang này.

1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở trang "Cài đặt hệ thống" và nhấn nút [Cài đặt hệ thống] ở góc trên bên phải.
3. Trong danh sách, nhấn "Bên phát hành chứng từ" (URL là `/admin/document_issuer`).

<!-- Xác nhận: mở từ nút [Cài đặt hệ thống] (danh sách ô) ở góc trên bên phải của trang Cài đặt hệ thống có đúng không? Không có trong menu bên trái -->

Trang hiện "Những gì mỗi chứng từ còn thiếu" ở trên và "Bên phát hành chứng từ" ở dưới.

- Hiện chỉ có một đơn vị phát hành (đơn vị phát hành mặc định). Đơn vị lưu đầu tiên là đơn vị mặc định.
- Mọi bố cục đều dùng đơn vị phát hành mặc định này.

<!-- Xác nhận: hiện chỉ có một đơn vị phát hành (mã "default"). Bố cục có thể ghi mã khác ở "issuer", nhưng không tạo được đơn vị thứ hai trên màn hình. Cách viết này có ổn không? -->
<!-- Ảnh màn hình: trang Bên phát hành chứng từ ("Những gì mỗi chứng từ còn thiếu" ở trên, các trường nhập ở dưới) -->

## Những gì mỗi chứng từ còn thiếu
Với mỗi loại chứng từ, trang hiện những mục đơn vị phát hành chưa có. Chứng từ phát hành khi còn thiếu sẽ để trống mục đó.

| Loại chứng từ | Cần có |
|---|---|
| Báo giá | Tên, Địa chỉ |
| Xác nhận đơn hàng | Tên, Địa chỉ |
| Phiếu giao hàng | Tên, Địa chỉ, Số đăng ký |
| Hóa đơn | Tên, Địa chỉ, Số đăng ký, Tài khoản ngân hàng |
| Biên lai | Tên, Địa chỉ, Số đăng ký |

Khi đủ sẽ hiện "Đã đủ", còn thiếu thì hiện "Còn thiếu: …".

## Đặt đơn vị phát hành
1. Trên trang đơn vị phát hành, nhập các mục dưới đây.
2. Nhấn [Lưu].

<!-- Xác nhận: tên nút lưu (nút mặc định của WidgetForm: [Gửi] hay [Lưu]?) -->

### Công ty
| Mục | Nội dung |
|---|---|
| Tên | Tên công ty (bắt buộc, tối đa 200 ký tự) |
| Mã bưu điện | Tối đa 16 ký tự |
| Địa chỉ | Tối đa 500 ký tự |
| Điện thoại | Tối đa 32 ký tự |
| Fax | Tối đa 32 ký tự |
| Email | Tối đa 255 ký tự |

### Hóa đơn hợp lệ
| Mục | Nội dung |
|---|---|
| Số đăng ký | T và 13 chữ số (ví dụ T1234567890123). In trên hóa đơn, phiếu giao hàng và biên lai |
| Tài khoản ngân hàng | In trên hóa đơn (tối đa 2000 ký tự). Tốt nhất tối đa 3 dòng (ngân hàng, chi nhánh, loại, số, chủ tài khoản) |
| Điều kiện thanh toán | Hạn thanh toán gán cho hóa đơn được lưu mà chưa có hạn, tính từ ngày hóa đơn: Cuối tháng sau, Cuối tháng sau nữa, Cuối tháng này hoặc 30 ngày (mặc định: Cuối tháng sau) |

- Điều kiện thanh toán được dùng cho bảng hóa đơn của "Bán hàng (CRM / SFA)" ([Bán hàng (CRM / SFA)](/vi/feature_sales)). Khi khách hàng có điều kiện riêng, điều kiện đó được dùng trước.
- Hạn thanh toán do người hoặc plugin nhập không bao giờ bị đổi.

<!-- Xác nhận: điều kiện thanh toán và ngày chốt của khách hàng (sales_customer) được dùng trước điều kiện của đơn vị phát hành (DocumentAutoValues), trong khi trợ giúp trên màn hình ghi "điều kiện theo từng khách hàng sẽ có ở bước sau". Tài liệu nên theo bên nào? -->

### Logo và con dấu
| Mục | Nội dung |
|---|---|
| Logo | Logo của công ty ở phía trên chứng từ |
| Con dấu | Con dấu in cạnh đơn vị phát hành. Chỉ các nhóm vai trò bên dưới mới tạo được chứng từ có con dấu |
| Nhóm vai trò được dùng con dấu | Các nhóm vai trò được tạo chứng từ có con dấu. Không chọn: chỉ quản trị viên hệ thống |

- Ảnh là PNG hoặc JPEG, tối đa 2 MB.
- Chỉ quản trị viên hệ thống mới mở được các ảnh này qua URL.
- Sau khi đặt ảnh, tên tệp và công tắc "Bỏ Logo" / "Bỏ Con dấu" hiện ra. Bật công tắc rồi lưu để bỏ ảnh.
- Khi đặt ảnh mới hoặc bỏ ảnh rồi lưu, tệp ảnh cũ bị xóa.
- Con dấu nên là PNG nền trong suốt (mẫu hóa đơn và biên lai đóng con dấu đè lên tên, hơi trong suốt).

<!-- Xác nhận: "con dấu nên là PNG nền trong suốt" là lời khuyên, không phải quy tắc của mã (con dấu đè được vẽ hơi trong suốt bằng opacity). Giữ lại được không? -->
<!-- Ảnh màn hình: phần "Logo và con dấu" của trang Bên phát hành chứng từ (logo, con dấu, nhóm vai trò được dùng con dấu) -->

## Bố cục nào dùng đơn vị phát hành nào
- Khối đơn vị phát hành (`issuer`) và khối con dấu (`seal`) của bố cục in đơn vị phát hành mặc định.
- Ghi `"issuer": "mã"` trong JSON của bố cục để dùng đơn vị phát hành có mã đó. Cũng có thể ghi cho từng khối. Nếu không ghi, dùng đơn vị mặc định.
- Trường nào của đơn vị phát hành được in do `show` của khối `issuer` quyết định (xem "Các khối" ở [Bố cục chứng từ](/vi/document_layout)).
- Với bố cục tạo từ mẫu có sẵn, các trường in theo loại chứng từ.

| Loại chứng từ | Trường in (mẫu có sẵn) |
|---|---|
| Báo giá, Xác nhận đơn hàng | Tên, Mã bưu điện, Địa chỉ, Điện thoại, Email |
| Phiếu giao hàng, Biên lai | Tên, Mã bưu điện, Địa chỉ, Điện thoại, Số đăng ký |
| Hóa đơn | Tên, Mã bưu điện, Địa chỉ, Điện thoại, Email, Số đăng ký. Tài khoản ngân hàng ở dưới |

## Quyền
| Việc | Ai |
|---|---|
| Mở và sửa trang đơn vị phát hành | Quản trị viên hệ thống |
| Mở ảnh logo và con dấu qua URL | Quản trị viên hệ thống |
| Tạo chứng từ có con dấu (xem trước và phát hành) | Quản trị viên hệ thống, và người thuộc "Nhóm vai trò được dùng con dấu" |

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Trang đơn vị phát hành trả về 404 | "Bố cục chứng từ" đã bật chưa ([Quản lý tính năng](/vi/feature)) |
| Trang đơn vị phát hành trả về 403 | Có đăng nhập bằng quản trị viên hệ thống không |
| "Số đăng ký gồm T và 13 chữ số." | Chỉ chữ T hoa và 13 chữ số (không gạch nối, không khoảng trắng) |
| Không lưu được ảnh | Ảnh có phải PNG hoặc JPEG, tối đa 2 MB không |
| Chứng từ báo "Chưa có đơn vị phát hành. Hãy đăng ký một đơn vị." | Lưu đơn vị phát hành |
| Chứng từ báo "Bạn không có quyền dùng con dấu của đơn vị phát hành "…"." | Thêm nhóm vai trò của người đó vào "Nhóm vai trò được dùng con dấu". Hoặc bỏ khối con dấu khỏi bố cục |
| Số đăng ký, tài khoản ngân hàng... bị trống trên chứng từ | Xem "Những gì mỗi chứng từ còn thiếu" và nhập mục còn thiếu. `show` của khối `issuer` trong bố cục có trường đó không? |
| Không có logo hoặc con dấu | Đã lưu ảnh chưa? Bố cục có khối `issuer` với `logo` trong `show`, và khối `seal` không? |

## Mục liên quan
- [Bố cục chứng từ](/vi/document_layout)
- [Quản lý tính năng](/vi/feature)
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
- [Gửi chứng từ qua email](/vi/sales_documents_send)
- [Nhóm vai trò / Thiết lập quyền](/vi/role_group)
