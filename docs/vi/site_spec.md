# Xuất tài liệu thiết kế
Xuất cấu trúc hiện tại của site thành tài liệu thiết kế dạng Excel, PDF hoặc Markdown. Dùng cho bàn giao, kiểm toán, giao cho khách hàng, và kiểm tra trước khi làm lại.

※Tính năng này dùng được từ Exment v8.0.0. Ban đầu không dùng. Trong "[Quản lý tính năng](/vi/feature)", hãy đặt "Xuất tài liệu thiết kế" thành "Sử dụng".  
※Chỉ quản trị viên hệ thống dùng được.

## Cách mở
Bấm [Xuất tài liệu thiết kế] ở dòng "Xuất tài liệu thiết kế" trong Quản lý tính năng (URL là `/site_spec`).

## Những gì có thể chọn
| Mục | Nội dung |
|---|---|
| Phạm vi | Toàn bộ site, hoặc chỉ các bảng đã chọn |
| Nội dung | Chọn từ bảng và cột, quan hệ, biểu mẫu, chế độ xem, quy trình, thông báo, quyền, menu, plugin, quản lý tính năng, cài đặt hệ thống |
| Định dạng | Excel (trang bìa và mỗi phần một trang tính), PDF (để in; cùng các bảng như Excel, không có sơ đồ), hoặc Markdown (bảng và sơ đồ) |

## Nội dung
| Phần | Những gì có trong đó |
|---|---|
| Trang bìa | Tên site, phiên bản Exment, thời điểm xuất, người xuất, số bảng |
| Bảng và cột | Tên cột, tên hiển thị, loại, bắt buộc, duy nhất, chỉ mục tìm kiếm, nhiều giá trị, mã hóa, lựa chọn và bảng tham chiếu, công thức, mô tả |
| Quan hệ | Một-nhiều, nhiều-nhiều, và các cột tham chiếu bảng khác (sơ đồ trong Markdown) |
| Biểu mẫu | Các khối và thứ tự các mục |
| Chế độ xem | Loại, cột hiển thị, bộ lọc, sắp xếp |
| Quy trình | Chuyển từ trạng thái này sang trạng thái khác (sơ đồ trong Markdown) |
| Thông báo | Khi nào, bảng nào, có hiệu lực hay không, cách gửi và nơi nhận |
| Quyền | Số thành viên của từng nhóm vai trò, quyền toàn hệ thống, quyền trên từng bảng |
| Menu, plugin, quản lý tính năng, cài đặt hệ thống | Thứ tự menu, phiên bản và trạng thái có hiệu lực của plugin, có dùng từng tính năng hay không, giá trị của các cài đặt |

Không gồm các bảng hệ thống như người dùng và tổ chức. Sơ đồ trong Markdown được viết bằng Mermaid, xem được dưới dạng sơ đồ trên GitHub và nhiều trình soạn thảo. Trong PDF, khi một phần có hơn 2.000 dòng thì chỉ xuất 2.000 dòng đầu (Excel có đầy đủ).

## Không xuất thông tin bí mật
- Các cài đặt bí mật như mật khẩu, khóa, token không được đọc giá trị; chỉ hiện "(đã đặt)". Khi để trống thì không hiện.
- Với URL của webhook, chỉ hiện máy chủ (host).
- Việc xuất (ai, xuất gì, định dạng nào) được ghi vào [nhật ký thao tác](/log_management).
