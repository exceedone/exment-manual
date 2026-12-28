# Gói đề nghị và phê duyệt
Gói này quản lý các đề nghị tờ trình, thanh toán chi phí, công tác, thanh toán và nghỉ phép, cùng việc phê duyệt chúng (thêm từ "Quản lý tính năng" dùng được từ 8.0). Bật "Sử dụng" cho "Đề nghị và phê duyệt" trong "Cài đặt quản trị" → "Quản lý tính năng" thì gói được thêm vào. Cách thêm, cập nhật và hoàn tác, vui lòng xem [Gói](/vi/pack).

> **Với Exment 7.3 hiện tại, vui lòng chọn "Gói yêu cầu" trên [màn hình mẫu](/vi/template) để thêm gói.** Việc thêm từ "Quản lý tính năng" và màn hình "Tổng quan chi phí" dùng được từ 8.0. Gói của 7.3 có thể có ít cột hơn bảng trên trang này.

## Những gì được thêm
| Bảng | Nội dung |
| --- | --- |
| Tờ trình phê duyệt (request_ringi) | Tiêu đề, số tiền, ngày mong muốn, nội dung và lý do, tệp đính kèm |
| Thanh toán chi phí (request_expense) | Tiêu đề, ngày đề nghị, tổng cộng, ghi chú, phòng ban |
| Chi tiết chi phí (request_expense_detail) | Ngày, khoản mục, trả cho, số tiền, hóa đơn (con của thanh toán chi phí) |
| Yêu cầu công tác (request_trip) | Nơi đến, mục đích, ngày bắt đầu, ngày kết thúc, phương tiện, chi phí dự kiến, ghi chú |
| Yêu cầu thanh toán (request_payment) | Trả cho, số tiền, hạn thanh toán, hóa đơn, nội dung |
| Đơn xin nghỉ phép (request_leave) | Loại nghỉ phép, ngày bắt đầu, ngày kết thúc, số ngày, lý do |

Nhóm vai trò: "Người yêu cầu", "Người phê duyệt".  
Quy trình làm việc: "Yêu cầu và phê duyệt (tiêu chuẩn)" (đang đề nghị → đã duyệt / trả lại).  
Thông báo: báo khi đề nghị được gửi, được duyệt hoặc bị trả lại.

## Phù hợp với công ty nào
- Công ty đang chuyển tờ trình, phiếu thanh toán chi phí, đơn nghỉ phép bằng giấy hoặc Excel và không biết đề nghị đang dừng ở đâu.
- Công ty muốn lưu lại hồ sơ phê duyệt và hóa đơn đính kèm để sau này tìm được.

## Quy trình công việc
```
Người yêu cầu: tạo đề nghị (tờ trình, thanh toán chi phí và chi tiết, công tác, thanh toán, nghỉ phép) → gửi đề nghị (đang đề nghị)
Người phê duyệt: nhận thông báo → xem nội dung rồi phê duyệt / trả lại
  → nếu bị trả lại, người yêu cầu sửa và gửi lại
Kế toán, hành chính: xem các thanh toán chi phí và yêu cầu thanh toán đã duyệt và xử lý
```

## Thiết lập ban đầu
1. Đưa người gửi đề nghị vào nhóm vai trò "Người yêu cầu", và người phê duyệt vào "Người phê duyệt".
2. Nếu muốn đổi người phê duyệt hoặc các bước cho hợp với công ty, sửa "Yêu cầu và phê duyệt (tiêu chuẩn)" trong "Cài đặt quản trị" → "[Quy trình làm việc](/vi/workflow_setting)".
3. Sửa các lựa chọn của khoản mục chi phí và loại nghỉ phép cho hợp với công ty.

## Màn hình tổng quan và ứng dụng nghiệp vụ
- **Tổng quan chi phí** (của Exment, "Tổng quan chi phí" trong Quản lý tính năng): xem trên một màn hình các thanh toán chi phí tháng này và số tiền, đề nghị chờ duyệt, số tiền tháng này theo phòng ban và theo khoản mục. Người yêu cầu xem phần của mình; người phê duyệt xem tất cả.
- **[Đề nghị và phê duyệt](/vi/plugin_requests)** (plugin chính thức): xem trên một trang chủ trạng thái đề nghị của mình, hộp phê duyệt và tổng hợp chi phí.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Người phê duyệt không nhận được thông báo | Người phê duyệt có trong nhóm vai trò "Người phê duyệt" không. Cài đặt người phê duyệt của quy trình làm việc |
| Không thấy nút gửi đề nghị | Người gửi đề nghị có trong nhóm vai trò "Người yêu cầu" không |

## Mục liên quan
- [Gói](/vi/pack)
- [Đề nghị và phê duyệt (plugin chính thức)](/vi/plugin_requests)
- [Quy trình làm việc](/vi/workflow_setting)
