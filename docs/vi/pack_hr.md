# Gói nhân sự
Gói này quản lý danh sách nhân viên, thủ tục vào làm và nghỉ việc, và các việc cần làm trong thủ tục (thêm từ "Quản lý tính năng" dùng được từ 8.0). Bật "Sử dụng" cho "Nhân sự" trong "Cài đặt quản trị" → "Quản lý tính năng" thì gói được thêm vào. Cách thêm, cập nhật và hoàn tác, vui lòng xem [Gói](/vi/pack).

> **Với Exment 7.3 hiện tại, vui lòng chọn "Gói nhân sự" trên [màn hình mẫu](/vi/template) để thêm gói.** Việc thêm từ "Quản lý tính năng" và màn hình "Tổng quan nhân sự" dùng được từ 8.0. Gói của 7.3 có thể có ít cột hơn bảng trên trang này.

## Những gì được thêm
| Bảng | Nội dung |
| --- | --- |
| Nhân viên (hr_employee) | Mã nhân viên, người dùng, bộ phận, chức vụ, hình thức làm việc, ngày vào làm, số máy lẻ, nơi làm việc, trạng thái, ghi chú, hết hợp đồng, chứng chỉ, hết hạn chứng chỉ |
| Vào làm & nghỉ việc (hr_procedure) | Tiêu đề, loại, người liên quan, nhân viên, ngày dự kiến, trạng thái, người phụ trách, ghi chú |
| Công việc (hr_procedure_task) | Công việc, người được giao, hạn, hoàn tất (con của thủ tục) |

Nhóm vai trò: "Nhân sự & hành chính", "Nhân viên".  
Thông báo: báo trước ngày dự kiến của thủ tục 7 ngày.

> **Quyền trên danh sách nhân viên**: danh sách nhân viên là thông tin cá nhân. Gói nhân sự đến Exment 7.3.3 đã cấp quyền "Xem tất cả dữ liệu" của danh sách nhân viên cho nhóm vai trò "Nhân viên", nên nhân viên có thể xem mọi mục của người khác trên màn hình dữ liệu. Với site đã thêm gói, hãy vào "Cài đặt quản trị" → "Nhóm vai trò" → "Nhân viên" và bỏ quyền "Xem tất cả dữ liệu" của danh sách nhân viên. Nhân viên thì dùng danh bạ (chỉ tên, bộ phận, chức vụ, số máy lẻ, nơi làm việc) của [ứng dụng nhân sự](/vi/plugin_hr).

## Phù hợp với công ty nào
- Công ty đang giữ danh sách nhân viên bằng Excel và muốn bộ phận, chức vụ, số máy lẻ luôn được cập nhật.
- Công ty muốn làm đủ, không sót các thủ tục mỗi lần có người vào làm hay nghỉ việc (chuẩn bị máy tính, tài khoản, bảo hiểm, đồ cần trả lại, v.v.), theo ai làm, làm gì, đến khi nào.
- Công ty không muốn lỡ thời hạn hợp đồng của nhân viên hợp đồng hay thời hạn chứng chỉ.

## Quy trình công việc
```
Nhân sự: đăng ký vào danh sách nhân viên (ngày vào làm, bộ phận, hình thức làm việc, hạn hợp đồng và chứng chỉ)
Khi có người vào làm hoặc nghỉ việc: tạo thủ tục (loại, ngày dự kiến, người phụ trách) → thêm việc cần làm (công việc, người được giao, hạn)
  → báo trước 7 ngày → người được giao đánh dấu hoàn tất → đánh dấu thủ tục hoàn tất
Nhân viên: tìm tên, bộ phận, số máy lẻ trong danh bạ của ứng dụng nhân sự
```

## Thiết lập ban đầu
1. Đưa người làm nhân sự vào nhóm vai trò "Nhân sự & hành chính", và nhân viên vào "Nhân viên".
2. Kiểm tra lưu ý "Quyền trên danh sách nhân viên" ở trên.
3. Sửa các lựa chọn của hình thức làm việc, trạng thái và loại thủ tục cho hợp với công ty.
4. Nếu đã có danh sách, hãy [nhập](/vi/data_import_export) vào danh sách nhân viên.

## Màn hình tổng quan và ứng dụng nghiệp vụ
- **Tổng quan nhân sự** (của Exment, "Tổng quan nhân sự" trong Quản lý tính năng): xem trên một màn hình số người theo trạng thái, hình thức làm việc và bộ phận, người sắp vào làm và nghỉ việc, hợp đồng và chứng chỉ sắp hết hạn. Quyền của người xem quyết định dòng nào được đếm và dòng nào được hiện.
- **[Nhân sự](/vi/plugin_hr)** (plugin chính thức): danh bạ, trang của nhân viên, việc của tôi, số liệu và thủ tục cho nhân sự. Ai được xem gì do quy tắc của ứng dụng quyết định.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Nhân viên xem được mục cá nhân của người khác | Đã bỏ quyền "Xem tất cả dữ liệu" của danh sách nhân viên khỏi nhóm vai trò "Nhân viên" chưa |
| Không nhận được thông báo thủ tục | [Lịch tác vụ](/vi/additional_task_schedule) có đang chạy không. Đã nhập ngày dự kiến chưa |

## Mục liên quan
- [Gói](/vi/pack)
- [Nhân sự (plugin chính thức)](/vi/plugin_hr)
